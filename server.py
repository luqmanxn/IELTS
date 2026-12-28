#!/usr/bin/env python3
"""IELTS — the site, plus the Magazine agent.

    python server.py                # http://127.0.0.1:5173
    python server.py --port 5174
    PORT=8080 python server.py      # a host: answers on 0.0.0.0:8080

How a piece gets written
------------------------
1. Wires.  RSS feeds and news queries are read to find today's stories.
2. Bodies. The top four to six stories per desk are fetched and their main
   prose is extracted with trafilatura (BeautifulSoup as a fallback), keeping
   600–900 clean words each: about 2,500–4,000 words of context per desk.
3. Numbers. On the finance desk a Yahoo Finance snapshot adds exact index,
   currency and commodity moves.
4. Writing. The model gets that dossier, not a list of headlines, and must
   return one relevant essay per desk: headline and body together 270 to 300
   words, never below 270 and never above 300, in the style of The Economist.
   The server counts every word and trims or revises until the piece fits; a
   quality pass then checks relevance to the desk, concrete particulars from
   the material, banned generic phrases, and that every figure appears in the
   sources.

Desks are of two kinds. Geopolitics, Tech, Cyber and Finance are live: their wires
are gated to items dated in the last 72 hours, and the rules forbid reporting
anything older as news. Philosophy, Psychology and Stoicism may read research that
is years old, and the brief asks them to date it.

Keys live in .env next to this file, in any of these shapes:

    OPENROUTER_KEY_1=sk-or-v1-...      # three separate accounts
    OPENROUTER_KEY_2=sk-or-v1-...
    OPENROUTER_KEY_3=sk-or-v1-...

    OPENROUTER_API_KEY=sk-or-v1-...    # the older naming, still read
    OPENROUTER_API_KEY_2=sk-or-v1-...

Each distinct key is used in turn. A key whose account has spent its free daily
allowance is parked until 00:00 UTC and skipped, never retried. Keys never
reach the browser.
"""

from __future__ import annotations

import html
import json
import os
import re
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from http.server import BaseHTTPRequestHandler, SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent

# A serverless host (Vercel) mounts the project read-only and gives the function
# a writable /tmp that dies with the instance. The cache is best effort there, so
# a desk may be written again after the instance is replaced.
CACHE_DIR = Path(os.environ.get("MAGAZINE_CACHE") or (
    Path(tempfile.gettempdir()) / "ielts-magazine-cache"
    if os.environ.get("VERCEL")
    else ROOT / "cache"
))
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36 IELTS-Magazine/2.0")
OPENROUTER = "https://openrouter.ai/api/v1"

PRIMARY_MODEL = "nvidia/nemotron-3-ultra:free"
FALLBACK_MODEL = "openrouter/free"
REQUEST_TIMEOUT = 75          # seconds per model call
MAX_TOKENS = 1400             # a 270–300 word essay fits, with room to think
RETRY_TOKENS = 4096           # only if reasoning swallowed the whole budget

PIECE_VERSION = 6             # bump to retire editions written by older rules
MAX_WORDS = 300               # whole piece: headline + body, hard cap
MIN_WORDS = 270               # whole piece: never below 270, never over 300
TARGET_MIN = 284
TARGET_MAX = 297

SOURCE_COUNT = 6              # top stories read in full per desk
SOURCE_WORDS = 900            # keep up to this much prose per source
SOURCE_FLOOR = 600            # aim for at least this much
DOSSIER_WORDS = 4000          # hard cap on the raw material sent to the model
MAX_REVISIONS = 3

# --------------------------------------------------------------------------
# hosting
# --------------------------------------------------------------------------

# A public host serves the site from its own origin, and the GitHub Pages copy
# calls it from another, so replies allow that origin. "*" is fine for public
# material; set ALLOWED_ORIGIN on the host to narrow it to one origin.
ALLOWED_ORIGIN = os.environ.get("ALLOWED_ORIGIN", "").strip() or "*"

# One writer per desk: two clicks at once must not spend two model calls.
WRITE_LOCKS = {}
WRITE_LOCKS_GUARD = threading.Lock()

try:
    import trafilatura
except Exception:  # noqa: BLE001 - the BeautifulSoup path still works
    trafilatura = None

try:
    from bs4 import BeautifulSoup
except Exception:  # noqa: BLE001
    BeautifulSoup = None


# --------------------------------------------------------------------------
# desks
# --------------------------------------------------------------------------

TOPICS = {
    "philosophy": {
        "name": "Philosophy",
        "live": False,
        "news_window": "30d",
        "feeds": [
            ("https://aeon.co/feed.rss", "Aeon"),
            ("https://psyche.co/feed.rss", "Psyche"),
            ("https://philosophynow.org/rss", "Philosophy Now"),
            ("https://plato.stanford.edu/rss/sep.xml", "Stanford Encyclopedia of Philosophy"),
            ("https://daily.jstor.org/feed/", "JSTOR Daily"),
        ],
        "queries": ["philosophy", "ethics", "moral philosophy", "philosophy of mind"],
        "must": r"philosoph|ethic|moral|metaphys|epistem|consciousness|existential|nihilism|virtue|kant|aristotle|plato|nietzsche|schopenhauer|sartre|wittgenstein|buddhis|stoic|hume|descartes|locke|spinoza|hegel|mill|rawls|nozick|socrates|epicurus|sceptic|skeptic|cynic|argument|claim|reason|truth|knowledge|justice|freedom|liberty|meaning|mind|self|paradox|logic|value|duty|death|happiness|wisdom",
        "skip": r"football|soccer|nba|nfl|cricket|olympic|head coach|broncos|transfer window",
        "limit": 18,
        "brief": (
            "Write an essay of 270 to 300 words on ONE question or argument from the material and press it to a judgement. Name the thinker or text only if the material does. State the claim, meet its hardest objection, and land on what changes if it is right. Stay close to the material's evidence: no tour of thinkers, no summary of the field, no padded generality."
        ),
    },
    "psychology": {
        "name": "Psychology",
        "live": False,
        "news_window": "30d",
        "feeds": [
            ("https://www.psychologicalscience.org/feed", "Association for Psychological Science"),
            ("https://www.sciencedaily.com/rss/mind_brain.xml", "ScienceDaily"),
            ("https://psyche.co/feed.rss", "Psyche"),
        ],
        "queries": ["psychology research", "human behaviour study", "cognitive science",
                    "cognitive bias research"],
        "must": r"psycholog|behavio|cognitive|brain|memory|emotion|mental|decision|personality|mind|study|participants|bias|attention|stress|anxiety|sleep|habit|learning|think|feel|choice|people",
        "limit": 18,
        "brief": (
            "Write an essay of 270 to 300 words on ONE finding from the material and say what it shows about how people actually decide, remember or deceive themselves. Give what was measured and how large the effect was, if the material gives them, date the research, and end on what follows for ordinary life or policy. No general advice, no list of biases."
        ),
    },
    "stoicism": {
        "name": "Stoicism",
        "live": False,
        "news_window": "30d",
        "feeds": [
            ("https://dailystoic.com/feed/", "The Daily Stoic"),
            ("https://modernstoicism.com/feed/", "Modern Stoicism"),
        ],
        "queries": ["stoicism", "marcus aurelius", "seneca letters", "epictetus"],
        "must": r"stoic|aurelius|seneca|epictetus|virtue|equanimity|marcus|anger|control|fate|accept|endure|character|wisdom|courage|temperance|justice|judgement|judgment|impression|nature|loss|grief|pain",
        "skip": r"entertainment|steam|esports|album|studio launch|game launch",
        "limit": 16,
        "brief": (
            "Write an essay of 270 to 300 words on ONE Stoic principle from the material and show it at work in the situation the material actually describes: who the person is, what happened first, and what the principle changed. Never reverse the order of events to manufacture a limit or failure of the doctrine. If the material is a novel or a named character, say so. Quote only what the material quotes exactly. No preaching, no self-help, no list of habits."
        ),
    },
    "finance": {
        "name": "Finance",
        "live": True,
        "max_age_hours": 72,
        "news_window": "3d",
        "feeds": [
            ("https://www.cnbc.com/id/100003114/device/rss/rss.html", "CNBC"),
            ("https://www.cnbc.com/id/20910258/device/rss/rss.html", "CNBC Economy"),
            ("https://www.theguardian.com/uk/business/rss", "The Guardian"),
            ("https://feeds.content.dowjones.io/public/rss/mw_topstories", "MarketWatch"),
        ],
        "queries": [
            "stock market today", "global markets", "bond yields",
            "oil price", "emerging markets currency", "asia shares",
            "central bank interest rates",
        ],
        "focus": r"market|stock|share|bond|yield|dollar|euro|yen|oil|gold|bank|rate|inflation|"
                 r"econom|trade|tariff|investor|nasdaq|s&p|dow|currency|commodit|bitcoin|"
                 r"crypto|earnings|gdp|fed\b|ecb|boj|job|growth|recession",
        "limit": 30,
        "brief": (
            "Write an essay of 270 to 300 words on the single most important market move in the live snapshot and explain it: the number, the dated cause behind it, what it means across markets, and what it implies next. Every figure comes from the snapshot or the material. No regional sweep, no ticker list, no move without a cause."
        ),
    },
    "geopolitics": {
        "name": "Geopolitics",
        "live": True,
        "max_age_hours": 72,
        "news_window": "3d",
        "feeds": [
            ("https://feeds.bbci.co.uk/news/world/rss.xml", "BBC World"),
            ("https://www.theguardian.com/world/rss", "The Guardian"),
           ("https://aljazeera.com", "Al Jazeera"),
    ("https://foreignpolicy.com", "Foreign Policy"),
    ("https://foreignaffairs.com", "Foreign Affairs"),
    ("https://warontherocks.com", "War on the Rocks"),
    ("https://chathamhouse.org", "Chatham House"),
    ("https://carnegieendowment.org", "Carnegie Endowment"),
        ],
        "queries": [
            "geopolitics", "diplomacy", "sanctions",
            "conflict talks", "trade war", "election foreign policy",
        ],
        "focus": r"war|strike|sanction|treaty|talks|summit|border|military|troops|missile|"
                 r"nuclear|nato|united nations|\bun\b|china|russia|ukraine|israel|gaza|iran|"
                 r"india|pakistan|elect|diplomat|tariff|trade|foreign|minister|"
                 r"president|prime minister|ceasefire|alliance|security|refugee|migrant",
        "limit": 30,
        "brief": (
            "Write an essay of 270 to 300 words on the single most important development dated in the last two days and say who gains, who is exposed and what happens next. Chain it to one consequence in trade, energy, security or alliances. Go deep on one story: no region-by-region overview; older history is one clause at most and never reported as news."
        ),
    },
    "tech": {
        "name": "Tech",
        "live": True,
        "max_age_hours": 72,
        "news_window": "3d",
        "feeds": [
            ("https://feeds.arstechnica.com/arstechnica/index", "Ars Technica"),
            ("https://techcrunch.com/feed/", "TechCrunch"),
            ("https://www.theregister.com/headlines.atom", "The Register"),
            ("https://www.theverge.com/rss/index.xml", "The Verge"),
            ("https://www.wired.com/feed/rss", "Wired"),
            ("https://www.technologyreview.com/feed/", "MIT Technology Review"),
        ],
        "queries": ["technology news", "artificial intelligence", "chips semiconductors", "startups"],
        "must": r"technolog|artificial intelligence|\bai\b|chip|semiconductor|software|computer|internet|robot|data|model|app\b|platform|startup",
        "limit": 24,
        "brief": (
            "Write an essay of 270 to 300 words on the single most important shift in the material and say what actually changed, who pays for it and what it displaces. Be sceptical of the announcement and specific about the consequence. One product launch is not a shift unless the piece shows what it replaces."
        ),
    },
    "cyber": {
        "name": "Cyber",
        "live": True,
        "max_age_hours": 72,
        "news_window": "3d",
        "feeds": [
            ("https://thehackernews.com/feeds/posts/default?alt=rss", "The Hacker News"),
            ("https://www.bleepingcomputer.com/feed/", "BleepingComputer"),
            ("https://krebsonsecurity.com/feed/", "Krebs on Security"),
            ("https://www.theguardian.com/technology/rss", "The Guardian"),
            ("https://therecord.media/feed", "The Record"),
            ("https://www.securityweek.com/feed/", "SecurityWeek"),
            ("https://www.csoonline.com/feed/", "CSO Online"),
        ],
        "queries": ["cyber attack", "data breach", "ransomware", "cybersecurity policy"],
        "must": r"cyber|hack|breach|ransomware|malware|phishing|vulnerabilit|security|password|encryption|attack",
        "limit": 24,
        "brief": (
            "Write an essay of 270 to 300 words on the single most important threat or shift reported in the last two days and say what it exposes, who is really affected and what a defender can actually do. Name the actor, technique and number of victims only if the material gives them. Plain language, no acronym soup, no breathless warnings."
        ),
    },
}


SYSTEM = """You write one essay for a small magazine, in the style of The Economist's leaders: dry, exact, analytical and impossible to mistake for a press release.

The form
- Headline and body together: 270 to 300 words after trimming. Write four paragraphs of roughly 78 words each, aiming for 300 to 310 words in total; the server removes whole sentences to land inside the window, so slightly over is safe. Never write fewer than 285 words. Count as you go.
- The headline is at most ten words, no puns, no question mark, and it makes a claim, not a label.
- The body is three or four short paragraphs of continuous prose. Open on the concrete fact, with a name, number, place or date from the material. Then give the cause, what it means, the strongest objection in a clause, and close on the judgement or consequence. Vary sentence length.
- British spelling. Plain words, sharp active verbs. No exclamation marks, no bullet points, no subheadings inside the body.

Relevance and meaning
- Write only about this desk's subject, and only about the single most relevant thing in the material. Every paragraph must deepen that one story. If a sentence could run unchanged on another desk, or in any week of the year, it is generic: delete it.
- Every essay must contain concrete particulars from the material: a named person, firm, place, study, figure or date. An opinion with nothing behind it is worthless.
- Argue, do not summarise. By the end the reader knows what you think and why it matters. Meet the strongest objection in a clause.
- No throat-clearing, no scene-setting, no summary ending. The last words land on a consequence or an image.

Banned words and phrases: delve, tapestry, testament, landscape (figurative), "in today's world", "in an era of", "it is important to note", moreover, furthermore, "in conclusion", navigate (figurative), realm, journey (figurative), "not only ... but also", "at the end of the day", game-changer, "in today's fast-paced world", "raises questions", "highlights the importance", "plays a crucial role", "it remains to be seen", "only time will tell", stakeholders, ecosystem (figurative), leverage (verb), robust, seamless, cutting-edge, revolutionary, unprecedented (unless the material proves it). No vague actors: not "experts say", "leaders warn" or "people are concerned" without a name.

Facts
- The source material is the only record of what happened. Never invent figures, quotes, names, dates or events. Any number you use must appear in the material or the market snapshot.
- Never add a person, company, country, party or organisation from memory, even when the fact is true. If the material does not name it, leave it out.
- Name a thinker, a study or a named concept only when the material names it. A wrong attribution ruins the essay.
- Identify people exactly as the material identifies them. A fictional character, an inmate, a namesake or a person in a novel, film or memoir is not the famous person who shares the name: write "inmate Zeno" or "Traylor's Zeno", never a bare "Zeno" that reads as the philosopher. If the material is fiction, the essay says it is fiction.
- Preserve chronology and cause. What happened before a principle was adopted cannot be presented as that principle's limit or failure, and a consequence must not be rewritten as a cause. The judgement may argue with the material; it may not reverse it.
- Never mention sources, an AI, a model, a summary, or that this was written to a word count.
- Never present an old event or study as this week's news. Date what you use.
- When two sources disagree, that is the story: say so in the space you have.

Return JSON only, in this shape, with no text outside the object:
{"headline": "...", "body": ["paragraph one", "paragraph two", "paragraph three"]}"""



class MagazineError(Exception):
    def __init__(self, message, status=502, code="upstream"):
        super().__init__(message)
        self.message = message
        self.status = status
        self.code = code


def daily_limit_message():
    now = datetime.now(timezone.utc)
    hours = max(1, 24 - now.hour)
    return (
        "Every key in .env has spent its account's free daily allowance. OpenRouter gives 50 free "
        "requests a day per account and the meter resets at 00:00 UTC, in about %d hour%s. Adding "
        "$10 of credit once raises it to 1000 a day." % (hours, "" if hours == 1 else "s")
    )


def privacy_message():
    return (
        "OpenRouter is refusing every free NVIDIA endpoint for these accounts: “No endpoints found "
        "matching your data policy (Free model training)”. This is an account setting, not a code "
        "fault. Open https://openrouter.ai/settings/privacy on each account, turn on “Free model "
        "training” (allow free endpoints that may train on prompts), then try again."
    )


# --------------------------------------------------------------------------
# keys
# --------------------------------------------------------------------------

KEY_NAME = re.compile(r"^OPENROUTER_(?:API_)?KEY(?:_(\d+))?$")


def load_env():
    values = {}
    path = ROOT / ".env"
    if not path.exists():
        return values
    try:
        lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    except OSError:
        return values
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, _, value = line.partition("=")
        name = name.strip()
        if name.startswith("export "):
            name = name[7:].strip()
        values[name] = value.strip().strip("'\"")
    return values


def key_entries():
    """Every distinct OpenRouter key, whatever it is called, in slot order."""
    merged = dict(load_env())
    for name, value in os.environ.items():
        merged.setdefault(name, value)

    found = []
    for name, value in merged.items():
        match = KEY_NAME.match(name.strip())
        if not match:
            continue
        value = (value or "").strip()
        if not value:
            continue
        slot = int(match.group(1) or 1)
        found.append((slot, name, value))

    found.sort(key=lambda row: (row[0], row[1]))
    entries, seen = [], set()
    for slot, name, value in found:
        if value in seen:
            continue          # the same key under two names is still one account
        seen.add(value)
        entries.append({"id": str(len(entries) + 1), "name": name, "value": value})
    return entries


def key_shape(value):
    if not value:
        return "missing"
    if not re.match(r"^sk-or-[A-Za-z0-9_\-]{8,}$", value):
        return "wrong-shape"
    return "ok"


def public_keys():
    return [{"id": entry["id"], "state": key_shape(entry["value"])}
            for entry in key_entries()]


def no_key_error():
    states = [entry["state"] for entry in public_keys()]
    if not states or all(state == "missing" for state in states):
        return MagazineError(
            "No key is set. Put OPENROUTER_KEY_1=..., OPENROUTER_KEY_2=..., OPENROUTER_KEY_3=... "
            "in .env beside server.py, then restart it.", 503, "no-key")
    return MagazineError(
        "The key in .env is the wrong shape. OpenRouter keys start with sk-or-v1- and run about "
        "73 characters; what is saved there does not.", 503, "key-shape")


QUOTA = {}            # key value -> UTC date (YYYY-MM-DD) whose free allowance is spent
COOLDOWN = {}         # key value -> epoch until which the key is rate-limited
ROTATION = {"next": 0}
STATE_LOCK = threading.Lock()


def utc_day():
    return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def park_key(value):
    """Spent for the rest of this UTC day: skip it, never retry it."""
    with STATE_LOCK:
        QUOTA[value] = utc_day()


def parked(value):
    with STATE_LOCK:
        return QUOTA.get(value) == utc_day()


def cool_key(value, seconds=45):
    with STATE_LOCK:
        COOLDOWN[value] = time.time() + seconds


def ready_keys():
    keys = [entry for entry in key_entries() if key_shape(entry["value"]) == "ok"]
    now = time.time()
    live = [entry for entry in keys
            if not parked(entry["value"]) and COOLDOWN.get(entry["value"], 0) <= now]
    if not live and keys:
        if all(parked(entry["value"]) for entry in keys):
            raise MagazineError(daily_limit_message(), 429, "daily-limit")
        if all(COOLDOWN.get(entry["value"], 0) > now for entry in keys):
            raise MagazineError(
                "Every key is rate limited for a few more seconds. Try again shortly.",
                429, "rate-limit")
    return live


def rotated(entries):
    """Start at a different key each request so the accounts share the load."""
    if not entries:
        return entries
    with STATE_LOCK:
        start = ROTATION["next"] % len(entries)
        ROTATION["next"] = (ROTATION["next"] + 1) % max(1, len(entries))
    return entries[start:] + entries[:start]


# --------------------------------------------------------------------------
# small helpers
# --------------------------------------------------------------------------

def clean_text(value):
    text = str(value or "")
    text = re.sub(r"<[^>]+>", " ", text)
    text = (text.replace("&amp;", "&").replace("&quot;", '"').replace("&#39;", "'")
                .replace("&apos;", "'").replace("&nbsp;", " ").replace("&lt;", "<")
                .replace("&gt;", ">").replace("&rsquo;", "’").replace("&lsquo;", "‘")
                .replace("&ldquo;", "“").replace("&rdquo;", "”")
                .replace("&mdash;", "—").replace("&ndash;", "–"))
    text = text.replace("\u2019", "’").replace("\xa0", " ")
    return re.sub(r"\s+", " ", text).strip()


def words(text):
    return len([word for word in str(text or "").split() if word.strip()])


def http_get(url, timeout=15, accept="*/*"):
    request = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept": accept,
        "Accept-Language": "en-GB,en;q=0.9",
    })
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return response.read()


def decode(raw):
    for encoding in ("utf-8", "latin-1"):
        try:
            return raw.decode(encoding)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", "replace")


# --------------------------------------------------------------------------
# lead images — the source article's own picture, never a generated image
# --------------------------------------------------------------------------

IMAGE_BAD_RE = re.compile(
    r"logo|icon|favicon|avatar|sprite|placeholder|spacer|pixel|tracking|"
    r"advert|banner|promo|social|share|facebook|twitter|instagram|"
    r"youtube|play\.png|blank\.gif|1x1|noscript", re.I)

IMAGE_STOP = set("""
    the and for that this with from have has had their they them there these those
    which were was are not but you your our its his her about into over after before
    more most some such than then also just like will would can could may might should
    must says said news one two three first last new now how what when where why who
    all any each every both few other only own same too very again further once
""".split())


def image_keywords(text, cap=400):
    low = str(text or "").lower()
    found = set(re.findall(r"[a-z]{4,}", low))
    found |= set(re.findall(r"\d{1,4}", low))
    found -= IMAGE_STOP
    return set(list(found)[:cap])


def clean_img_url(url, base=""):
    """A usable absolute image address, or empty for logos and trackers."""
    value = html.unescape(str(url or "")).strip().strip("\"' ")
    if not value or value.startswith(("data:", "javascript:", "blob:")):
        return ""
    if base:
        value = urllib.parse.urljoin(base, value)
    parts = urllib.parse.urlparse(value)
    if parts.scheme not in ("http", "https") or not parts.netloc:
        return ""
    path = parts.path or ""
    low = (path + " " + (parts.query or "")).lower()
    if IMAGE_BAD_RE.search(low):
        return ""
    if re.search(r"\.(?:html?|php|aspx?|jsp|asp)$", path.lower()):
        return ""
    query = urllib.parse.parse_qs(parts.query or "")
    for key in ("w", "width", "wid"):
        try:
            if query.get(key) and int(query[key][0]) < 300:
                return ""
        except ValueError:
            pass
    if not re.search(r"\.(?:jpe?g|png|webp|gif|avif)(?:$|[?#])", path.lower()):
        # Some sites serve images without a file ending; a page address is
        # still not an image.
        if re.search(r"/(?:article|story|news|post|blog)(?:/|$)", path.lower()):
            return ""
    return value


def image_dict(url, source="", alt=""):
    if not url:
        return None
    return {"url": url, "source": clean_text(source), "alt": clean_text(alt)[:220]}


def page_image_ok(page):
    image = page.get("image") or {}
    return bool(image.get("from_page"))


def rss_image(node, base=""):
    """The lead picture of a feed item: media:content, enclosure, or an <img>."""
    candidates = []
    for element in node.iter():
        tag = element.tag.rsplit("}", 1)[-1].lower()
        if tag in ("content", "thumbnail") and element.get("url"):
            medium = (element.get("medium") or "").lower()
            if medium in ("", "image"):
                candidates.append(element.get("url"))
        elif tag == "enclosure" and element.get("url"):
            if (element.get("type") or "").startswith("image"):
                candidates.append(element.get("url"))
        elif tag == "image" and element.get("href"):
            candidates.append(element.get("href"))
    for field in ("{*}encoded", "description"):
        blob = node.findtext(field) or ""
        for match in re.finditer(r"<img[^>]+src=[\"']([^\"']+)[\"']", blob, re.I):
            candidates.append(match.group(1))
    for candidate in candidates:
        cleaned = clean_img_url(candidate, base)
        if cleaned:
            return cleaned
    return ""


def image_caption(page_html, image_url, base_url=""):
    """The source's own description of the picture: og:image:alt, then figure."""
    text = page_html or ""
    for name in ("og:image:alt", "twitter:image:alt"):
        for pattern in (
            r"<meta[^>]+(?:property|name)=[\"']" + name + r"[\"'][^>]*content=[\"']([^\"']+)[\"']",
            r"<meta[^>]+content=[\"']([^\"']+)[\"'][^>]*(?:property|name)=[\"']" + name + r"[\"']",
        ):
            match = re.search(pattern, text, re.I)
            if match:
                caption = clean_text(html.unescape(match.group(1)))
                if caption:
                    return caption[:220]

    stem = urllib.parse.urlparse(image_url or "").path.rsplit("/", 1)[-1]
    stem = re.sub(r"\.[a-z0-9]+$", "", stem, flags=re.I)
    if stem and len(stem) > 6:
        for figure in re.finditer(r"<figure[\s\S]*?</figure>", text, re.I):
            block = figure.group(0)
            if stem.lower() not in block.lower():
                continue
            caption = re.search(r"<figcaption[^>]*>([\s\S]*?)</figcaption>", block, re.I)
            if caption:
                words_only = clean_text(re.sub(r"<[^>]+>", " ", caption.group(1)))
                if words_only:
                    return words_only[:220]
    return ""


def page_image(page_html, base_url):
    """The lead picture of an article page: og:image first, then the first big image."""
    text = page_html or ""
    patterns = (
        r"<meta[^>]+(?:property|name)=[\"'](?:og:image(?::secure_url)?|twitter:image)[\"'][^>]*content=[\"']([^\"']+)[\"']",
        r"<meta[^>]+content=[\"']([^\"']+)[\"'][^>]*(?:property|name)=[\"'](?:og:image(?::secure_url)?|twitter:image)[\"']",
        r"<link[^>]+rel=[\"']image_src[\"'][^>]*href=[\"']([^\"']+)[\"']",
        r"<link[^>]+href=[\"']([^\"']+)[\"'][^>]*rel=[\"']image_src[\"']",
    )
    for pattern in patterns:
        match = re.search(pattern, text, re.I)
        if match:
            cleaned = clean_img_url(match.group(1), base_url)
            if cleaned:
                return cleaned, image_caption(text, cleaned, base_url)
    for scope in (r"<figure[\s\S]*?</figure>", r"<article[\s\S]*?</article>", r"<main[\s\S]*?</main>"):
        block = re.search(scope, text, re.I)
        scope_text = block.group(0) if block else ""
        for match in re.finditer(r"<img[^>]+>", scope_text, re.I):
            tag = match.group(0)
            src_match = re.search(r"(?:src|data-src)=[\"']([^\"']+)[\"']", tag, re.I)
            if not src_match:
                continue
            cleaned = clean_img_url(src_match.group(1), base_url)
            if not cleaned:
                continue
            size = re.search(r"(?:width|height)=[\"']?(\d+)", tag, re.I)
            if size and int(size.group(1)) < 300:
                continue
            alt_match = re.search(r"alt=[\"']([^\"']*)[\"']", tag, re.I)
            alt_text = html.unescape(alt_match.group(1)) if alt_match else ""
            return cleaned, alt_text or image_caption(text, cleaned, base_url)
    return "", ""


def used_images_today(exclude_topic):
    """The other desks' pictures from today, so two desks rarely share one."""
    used = set()
    try:
        paths = list(CACHE_DIR.glob("*.json"))
    except Exception:  # noqa: BLE001
        return used
    for path in paths:
        if path.stem == exclude_topic:
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            continue
        url = ((data or {}).get("image") or {}).get("url")
        if url:
            used.add(url)
    return used


def pick_piece_image(piece, sources, used=None):
    """The picture of the source the piece really speaks about."""
    used = used or set()
    want = image_keywords(" ".join([piece.get("headline", ""), piece.get("dek", "")] +
                                  list((piece.get("body") or [])[:2])))
    best, best_score = None, 0
    for page in sources or []:
        image = page.get("image") or {}
        url = image.get("url")
        if not url or url in used:
            continue
        have = image_keywords("%s %s" % (page.get("title", ""),
                                        (page.get("text") or "")[:4000]))
        score = len(want & have) + (2 if page_image_ok(page) else 0)
        if score > best_score:
            best, best_score = image, score
    if best:
        return best
    return next((page.get("image") for page in sources or []
                 if page.get("image") and page["image"].get("url") not in used), None)


# --------------------------------------------------------------------------
# stage 1 — wires
# --------------------------------------------------------------------------

STRONG = (
    "reuters", "bbc", "financial times", "ft.com", "economist", "guardian",
    "associated press", "ap news", "bloomberg", "wall street journal", "wsj",
    "new york times", "al jazeera", "nikkei", "cnbc", "marketwatch", "verge",
    "ars technica", "wired", "mit technology review", "nature", "science",
    "foreign affairs", "council on foreign relations", "aeon", "psyche", "bps",
    "psychological science", "sciencedaily", "daily stoic", "modern stoicism",
    "hacker news", "bleepingcomputer", "krebs", "techcrunch", "register",
    "politico", "foreign policy", "asahi", "straits times",
    "stanford encyclopedia", "jstor", "marketwatch", "the record", "securityweek",
    "cso online", "cisa", "technology review", "verge", "nautilus",
)

JUNK = re.compile(
    r"obituar|funeral|death notice|horoscope|coupon|giveaway|celebrat\w* .{0,40}book",
    re.I,
)


def looks_like_outlet(text):
    value = text.strip()
    if not value or len(value.split()) > 5:
        return False
    low = value.lower()
    if any(name in low for name in STRONG):
        return True
    return bool(re.search(r"\.(com|org|net|co\.uk|co\.in|com\.au|ca)$", low))


def parse_rss(raw, limit):
    items = []
    try:
        root = ET.fromstring(raw)
    except ET.ParseError:
        return items

    atom = "{http://www.w3.org/2005/Atom}"
    for node in list(root.iter("item")) + list(root.iter(atom + "entry")):
        title = clean_text(node.findtext("title") or node.findtext(atom + "title"))
        if not title:
            continue
        raw_source = (node.findtext("{*}source") or node.findtext("source")
                      or node.findtext(atom + "author") or "")
        source = clean_text(raw_source)
        if " - " in title:
            head, _, tail = title.rpartition(" - ")
            if source and tail.strip().lower() == source.lower():
                title = head.strip()
            elif not source and looks_like_outlet(tail):
                title, source = head.strip(), tail.strip()

        link = (node.findtext("link") or "").strip()
        if not link:
            for candidate in node.findall(atom + "link"):
                if candidate.get("rel") in (None, "alternate") and candidate.get("href"):
                    link = candidate.get("href").strip()
                    break

        summary = clean_text(
            node.findtext("description")
            or node.findtext("{http://purl.org/rss/1.0/modules/content/}encoded")
            or node.findtext(atom + "summary")
            or node.findtext("{*}description")
            or "")

        stamp = None
        for tag in ("pubDate", "published", "updated", atom + "updated", atom + "published"):
            value = node.findtext(tag)
            if not value:
                continue
            try:
                stamp = parsedate_to_datetime(value.strip())
            except (TypeError, ValueError):
                try:
                    stamp = datetime.fromisoformat(value.strip().replace("Z", "+00:00"))
                except ValueError:
                    stamp = None
            if stamp is not None:
                if stamp.tzinfo is None:
                    stamp = stamp.replace(tzinfo=timezone.utc)
                break

        published, published_at = "", ""
        if stamp:
            hours = max(0, int((datetime.now(timezone.utc) - stamp).total_seconds() // 3600))
            if hours < 1:
                published = "just now"
            elif hours < 24:
                published = "%d hours ago" % hours
            elif hours < 24 * 14:
                published = "%d days ago" % (hours // 24)
            else:
                published = stamp.strftime("%d %b %Y")
            published_at = stamp.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

        items.append({
            "title": title,
            "source": source or "wire",
            "url": link,
            "summary": summary,
            "published": published,
            "published_at": published_at,
            "stamp": stamp.timestamp() if stamp else 0,
            "image": rss_image(node, link),
        })
        if len(items) >= limit:
            break
    return items


def google_news(query, limit=8, window="3d"):
    params = urllib.parse.urlencode({
        "q": query + " when:" + window, "hl": "en-GB", "gl": "GB", "ceid": "GB:en",
    })
    return parse_rss(http_get("https://news.google.com/rss/search?" + params,
                              accept="application/rss+xml"), limit)


def bing_news(query, limit=8):
    params = urllib.parse.urlencode({"q": query, "format": "RSS"})
    return parse_rss(http_get("https://www.bing.com/news/search?" + params,
                              accept="application/rss+xml"), limit)


def fetch_job(kind, value, window="3d"):
    if kind == "feed":
        url, label = value
        items = parse_rss(http_get(url, timeout=15, accept="application/rss+xml, */*"), 10)
        for item in items:
            if item["source"] in ("", "wire"):
                item["source"] = label
        return items
    for source in (google_news, bing_news):
        try:
            items = source(value, 8) if source is bing_news else source(value, 8, window)
        except Exception:  # noqa: BLE001
            items = []
        if items:
            return items
    return []


def collect(topic_key):
    """Stage 1: today's stories from feeds and queries.

    A live desk (geopolitics, tech, cyber, finance) keeps only items whose own
    feed date is inside its max_age_hours window. An undated item is kept but
    ranks below anything with a date. The research desks have no window: an old
    essay is allowed, and the prompt asks them to date it.
    """
    topic = TOPICS[topic_key]
    window = topic.get("news_window", "3d")
    jobs = [("feed", feed) for feed in topic.get("feeds", [])]
    jobs += [("query", query) for query in topic.get("queries", [])]
    must = re.compile(topic["must"], re.I) if topic.get("must") else None
    skip = re.compile(topic["skip"], re.I) if topic.get("skip") else None

    found, seen = [], set()
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = {pool.submit(fetch_job, kind, value, window): kind for kind, value in jobs}
        iterator = as_completed(futures, timeout=45)
        try:
            for future in iterator:
                kind = futures[future]
                try:
                    items = future.result()
                except Exception:  # noqa: BLE001
                    continue
                for item in items:
                    if JUNK.search(item["title"]):
                        continue
                    if skip and skip.search(item["title"]):
                        continue
                    if kind == "query" and must and not must.search(item["title"]):
                        continue
                    mark = re.sub(r"[^a-z0-9]+", " ", item["title"].lower()).strip()
                    if not mark or mark in seen:
                        continue
                    seen.add(mark)
                    found.append(item)
        except TimeoutError:
            pass

    max_age = topic.get("max_age_hours") or 0
    if max_age:
        cutoff = time.time() - max_age * 3600
        found = [item for item in found
                 if not item["stamp"] or item["stamp"] >= cutoff]

    focus = re.compile(topic["focus"], re.I) if topic.get("focus") else None
    if focus:
        # A broad wire carries crime and sport alongside the desk's subject. When
        # enough stories genuinely fit, the rest are dropped rather than ranked.
        matched = [item for item in found if focus.search(item["title"])]
        if len(matched) >= 8:
            found = matched

    def rank(item):
        source = item["source"].lower()
        return (1 if focus and focus.search(item["title"]) else 0,
                1 if any(name in source for name in STRONG) else 0,
                item["stamp"])

    found.sort(key=rank, reverse=True)
    return found[: topic["limit"]]


# --------------------------------------------------------------------------
# stage 2 — full article bodies
# --------------------------------------------------------------------------

JUNK_TAGS = ("script", "style", "noscript", "nav", "header", "footer", "aside",
             "form", "iframe", "svg", "button", "select", "input")
JUNK_ATTR = re.compile(
    r"cookie|consent|gdpr|banner|advert|\bads?\b|sidebar|promo|subscribe|newsletter|"
    r"related|share|social|comment|menu|navbar|nav-|paywall|signup|sign-up|popup|modal|"
    r"breadcrumb|masthead|toolbar|widget|footer|recommend|most-read|trending",
    re.I)
BOILERPLATE = re.compile(
    r"^(sign up|subscribe|advertisement|read more|follow us|share (this|on)|"
    r"click here|all rights reserved|photo(graph)?[: ]|image[: ]|getty|"
    r"listen to this article|download the app|support our journalism|"
    r"this article (was|is) (first )?(published|appeared)|©)",
    re.I)


def paragraph_filter(text):
    if len(text.split()) < 8:
        return False
    if BOILERPLATE.search(text):
        return False
    # Chrome arrives as short fragments full of dividers. Real prose can carry a
    # slash or two, so the test only applies to fragments.
    if len(text.split()) < 60 and (text.count("|") > 2 or text.count("/") > 4):
        return False
    if len(re.findall(r"[.!?]", text)) == 0 and len(text.split()) < 30:
        return False
    return True


def split_paragraphs(text):
    """trafilatura separates paragraphs with a single newline; feeds with two."""
    chunks = [clean_text(piece) for piece in re.split(r"\n+", str(text or ""))]
    merged, current = [], ""
    for chunk in chunks:
        if not chunk:
            continue
        if words(chunk) < 12 and current:
            current = (current + " " + chunk).strip()   # a line break inside a paragraph
            continue
        if current:
            merged.append(current)
        current = chunk
    if current:
        merged.append(current)
    return merged


def soup_extract(html):
    if BeautifulSoup is None:
        return ""
    soup = BeautifulSoup(html, "html.parser")
    for tag in soup(JUNK_TAGS):
        tag.decompose()
    for node in soup.find_all(["div", "section", "span", "ul", "table", "figure"]):
        if getattr(node, "decomposed", False):
            continue
        classes = node.get("class") or []
        marker = " ".join(classes) + " " + (node.get("id") or "")
        if marker.strip() and JUNK_ATTR.search(marker):
            node.decompose()

    paragraphs = []
    for node in soup.find_all(["p", "h2", "blockquote"]):
        if getattr(node, "decomposed", False) or node.find_parent(["nav", "footer", "aside"]):
            continue
        text = clean_text(node.get_text(" "))
        if paragraph_filter(text):
            paragraphs.append(text)
    return "\n\n".join(paragraphs)


def trim_prose(text, limit=SOURCE_WORDS):
    """Keep full paragraphs up to `limit` words, so the cut never lands mid-thought."""
    kept, count = [], 0
    for paragraph in split_paragraphs(text):
        if not paragraph_filter(paragraph):
            continue
        size = words(paragraph)
        if count + size > limit + 60:
            break
        kept.append(paragraph)
        count += size
        if count >= limit:
            break
    return "\n\n".join(kept), count


def read_article(item):
    """Fetch one story and return its clean body prose, or None."""
    url = item.get("url") or ""
    if not url.lower().startswith("http"):
        return None
    try:
        raw = http_get(url, timeout=20, accept="text/html,application/xhtml+xml")
    except Exception:  # noqa: BLE001
        return None
    html = decode(raw)
    if len(html) < 800:
        return None

    body = ""
    if trafilatura is not None:
        for recall in (False, True):
            try:
                attempt = trafilatura.extract(
                    html, url=url, include_comments=False, include_tables=False,
                    include_images=False, favor_recall=recall,
                    favor_precision=not recall, deduplicate=True) or ""
            except Exception:  # noqa: BLE001
                attempt = ""
            if words(attempt) > words(body):
                body = attempt

    if words(body) < 140:
        fallback = soup_extract(html)
        if words(fallback) > words(body):
            body = fallback

    body, count = trim_prose(body, SOURCE_WORDS)
    if count < 120:
        return None
    page_img, page_alt = page_image(html, url)
    lead_image = image_dict(page_img or item.get("image") or "", item.get("source", ""),
                            page_alt)
    if lead_image:
        lead_image["from_page"] = bool(page_img)
    return {
        "title": item["title"],
        "source": item["source"],
        "url": url,
        "published": item.get("published", ""),
        "published_at": item.get("published_at", ""),
        "text": body,
        "words": count,
        "image": lead_image,
        "image_alt": page_alt,
    }


def gather_sources(items):
    """Stage 2: read the top stories in full, in parallel."""
    picked, total = [], 0
    # Google News links are javascript shells, never the article itself.
    readable = [item for item in items
                if "news.google.com" not in (item.get("url") or "")]
    with ThreadPoolExecutor(max_workers=6) as pool:
        futures = {pool.submit(read_article, item): item
                   for item in readable[: SOURCE_COUNT * 3]}
        try:
            for future in as_completed(futures, timeout=80):
                try:
                    page = future.result()
                except Exception:  # noqa: BLE001
                    continue
                if not page:
                    continue
                if page["words"] < SOURCE_FLOOR // 2:
                    continue
                if total + page["words"] > DOSSIER_WORDS:
                    page["text"], page["words"] = trim_prose(
                        page["text"], max(120, DOSSIER_WORDS - total))
                    if page["words"] < 120:
                        continue
                picked.append(page)
                total += page["words"]
                if len(picked) >= SOURCE_COUNT or total >= DOSSIER_WORDS:
                    break
        except TimeoutError:
            pass
    picked.sort(key=lambda page: page["words"], reverse=True)
    return picked


# --------------------------------------------------------------------------
# stage 3 — live markets
# --------------------------------------------------------------------------

MARKETS = [
    ("S&P 500", "^GSPC", "United States"),
    ("Nasdaq Composite", "^IXIC", "United States"),
    ("Dow Jones Industrial Average", "^DJI", "United States"),
    ("FTSE 100", "^FTSE", "Britain"),
    ("DAX", "^GDAXI", "Germany"),
    ("CAC 40", "^FCHI", "France"),
    ("Euro Stoxx 50", "^STOXX50E", "Europe"),
    ("Nikkei 225", "^N225", "Japan"),
    ("Hang Seng", "^HSI", "Hong Kong"),
    ("Shanghai Composite", "000001.SS", "China"),
    ("BSE Sensex", "^BSESN", "India"),
    ("Dollar index (DXY)", "DX-Y.NYB", "Currencies"),
    ("EUR/USD", "EURUSD=X", "Currencies"),
    ("USD/JPY", "USDJPY=X", "Currencies"),
    ("US 10-year Treasury yield", "^TNX", "Rates"),
    ("Brent crude", "BZ=F", "Commodities"),
    ("Gold", "GC=F", "Commodities"),
]


def quote(symbol):
    url = ("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=5d&interval=1d"
           % urllib.parse.quote(symbol))
    raw = http_get(url, timeout=12, accept="application/json")
    data = json.loads(decode(raw))
    result = (data.get("chart") or {}).get("result") or []
    if not result:
        return None
    block = result[0]
    meta = block.get("meta") or {}
    closes = [value for value in
              (((block.get("indicators") or {}).get("quote") or [{}])[0].get("close") or [])
              if value]
    last = meta.get("regularMarketPrice")
    if last is None and closes:
        last = closes[-1]
    previous = meta.get("chartPreviousClose")
    if previous is None and len(closes) >= 2:
        previous = closes[-2]
    if last is None or previous in (None, 0):
        return None
    open_five = closes[0] if closes else previous
    return {
        "last": float(last),
        "day_pct": (float(last) - float(previous)) / float(previous) * 100,
        "week_pct": ((float(last) - float(open_five)) / float(open_five) * 100
                     if open_five else 0.0),
    }


def market_snapshot():
    """Stage 3: the numbers behind the finance desk."""
    lines, missing = [], []
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = {pool.submit(quote, symbol): (name, region, symbol)
                   for name, symbol, region in MARKETS}
        results = {}
        try:
            for future in as_completed(futures, timeout=45):
                name, region, symbol = futures[future]
                try:
                    results[symbol] = future.result()
                except Exception:  # noqa: BLE001
                    results[symbol] = None
        except TimeoutError:
            pass

    for name, symbol, region in MARKETS:
        data = results.get(symbol)
        if not data:
            missing.append(name)
            continue
        if symbol == "^TNX":
            level = "%.2f%%" % data["last"]
        elif data["last"] >= 100:
            level = "{:,.2f}".format(data["last"])
        else:
            level = "%.4f" % data["last"]
        lines.append("%s (%s): %s, %s %.2f%% today, %s %.2f%% over five sessions" % (
            name, region, level,
            "up" if data["day_pct"] >= 0 else "down", abs(data["day_pct"]),
            "up" if data["week_pct"] >= 0 else "down", abs(data["week_pct"])))

    if not lines:
        return ""
    stamp = datetime.now(timezone.utc).strftime("%d %B %Y, %H:%M UTC")
    block = ("Yahoo Finance close, %s:\n%s" % (stamp, "\n".join(lines)))
    if missing:
        block += "\n(No quote came back for: %s. Do not guess their levels.)" % ", ".join(missing)
    return block


# --------------------------------------------------------------------------
# context
# --------------------------------------------------------------------------

def build_context(topic_key):
    items = collect(topic_key)
    if not items:
        raise MagazineError(
            "None of this desk's wires answered just now. Try again in a minute.",
            504, "no-headlines")

    sources = gather_sources(items)
    total = sum(page["words"] for page in sources)
    if len(sources) < 2 or total < 700:
        # Last resort: the feed summaries, so a slow network is not a dead magazine.
        summaries = [item for item in items if words(item.get("summary")) >= 25][:8]
        if not summaries:
            raise MagazineError(
                "The source articles could not be read: the pages did not load. Check the "
                "connection and try again.", 504, "no-sources")
        sources = [{
            "title": item["title"], "source": item["source"], "url": item["url"],
            "published": item["published"], "text": item["summary"],
            "words": words(item["summary"]), "summary_only": True,
            "image": image_dict(item.get("image") or "", item["source"], ""),
        } for item in summaries]
        total = sum(page["words"] for page in sources)

    return {
        "topic": topic_key,
        "sources": sources,
        "words": total,
        "markets": market_snapshot() if topic_key == "finance" else "",
        "headlines": items[:8],
    }


def dossier(context):
    blocks = []
    for index, page in enumerate(context["sources"], 1):
        when = page.get("published_at") or ""
        stamp = ("Published: %s (%s)" % (when[:10], page.get("published", ""))
                 if when else "Published: date not given")
        blocks.append("[%d] %s — %s\n%s\n%s\n%s" % (
            index, page["source"], page["title"], stamp, page.get("url", ""), page["text"]))
    return "\n\n".join(blocks)


def build_messages(context):
    topic = TOPICS[context["topic"]]
    now = datetime.now()
    stamp = "%s, %d %s %d" % (now.strftime("%A"), now.day, now.strftime("%B"), now.year)

    market = ""
    if context["markets"]:
        market = "\nLive market snapshot\n%s\n" % context["markets"]

    headlines = "\n".join(
        "- [%s, %s] %s" % (item["source"], (item.get("published_at") or "")[:10], item["title"])
        for item in context["headlines"])

    if topic.get("live"):
        freshness = (
            "Freshness: this is a live desk. Today is %s. Report only what the material dates within "
            "the last two days; anything older is one clause of context and never news. Date the "
            "development if the date is part of its meaning, and if the material is thin, choose "
            "the one solid fact rather than reaching back." % stamp)
    else:
        freshness = (
            "Freshness: this desk may use research that is years old, and often should. Date it when "
            "you use it (\"a 2019 study\", \"Hume, in 1748\"), keep what was established then separate "
            "from what you argue now, and never present an old finding as this week's news.")

    prompt = """Today is %s.

Desk: %s

What to write
%s
%s
%sStories the wires carried
%s

Source material: %d articles, %d words of prose, quoted from the publications themselves.
This is your evidence. Work from its facts and its numbers, not from memory. Use only the names, places, organisations and figures it contains; add nothing from memory.

%s

Length: the final piece must be 270 to 300 words, headline and body together, counting every word. Write four paragraphs of roughly 78 words each and aim for 300 to 310 words in total: the server trims whole sentences to fit, so slightly over is safe, but never write fewer than 285 words. Count the words before you answer. Write on ONE relevant development, with concrete particulars from the material and a clear judgement. The server checks every word and sends back anything generic or any figure the material does not support.

Return JSON only, in this shape:
{
  "headline": "at most ten words, a claim, no puns, no question mark",
  "body": ["paragraph one", "paragraph two", "paragraph three"]
}""" % (
        stamp,
        topic["name"],
        topic["brief"],
        freshness,
        market,
        headlines,
        len(context["sources"]),
        context["words"],
        dossier(context),
    )

    return [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": prompt},
    ]


# --------------------------------------------------------------------------
# openrouter
# --------------------------------------------------------------------------

def strip_reasoning(text):
    text = str(text or "")
    text = re.sub(r"<\s*(think|thinking|reasoning)\s*>.*?<\s*/\s*\1\s*>", " ",
                  text, flags=re.S | re.I)
    text = re.sub(r"^\s*(thinking|reasoning)\s*:.*?(?=\n\n)", "", text,
                  flags=re.S | re.I)
    return re.sub(r"```[a-z]*", "", text).strip()


def openrouter_chat(messages, key, model, max_tokens=MAX_TOKENS, timeout=REQUEST_TIMEOUT,
                    deadline=None, allow_reasoning=False):
    if deadline is not None:
        # Never let one call overrun the whole budget.
        timeout = max(30, min(timeout, int(deadline - time.time())))

    body = {
        "model": model,
        "messages": messages,
        "temperature": 0.72,
        "top_p": 0.9,
        "max_tokens": max_tokens,
    }
    if not allow_reasoning:
        # Free endpoints are reasoning models: left alone they spend the whole
        # 1,400-token budget thinking and return content: null. Switching
        # reasoning off leaves the budget for the article itself.
        body["reasoning"] = {"enabled": False}
    payload = json.dumps(body).encode("utf-8")
    request = urllib.request.Request(OPENROUTER + "/chat/completions", data=payload, headers={
        "Authorization": "Bearer " + key,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://127.0.0.1:5173",
        "X-Title": "Einungen Magazine",
        "User-Agent": UA,
    })
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            data = json.loads(response.read().decode("utf-8", "replace"))
    except urllib.error.HTTPError as error:
        detail = ""
        try:
            detail = error.read().decode("utf-8", "replace")
        except Exception:  # noqa: BLE001
            pass
        low = detail.lower()
        if error.code == 400 and "reasoning" in low and not allow_reasoning:
            return openrouter_chat(messages, key, model, max_tokens, timeout,
                                   deadline, allow_reasoning=True)
        if error.code in (401, 403):
            raise MagazineError(
                "OpenRouter refused this key. It is the right shape, so it has been revoked, "
                "mistyped, or is not an OpenRouter key.", 401, "key-refused")
        if error.code == 402:
            raise MagazineError("This key's account has no credit left.", 402, "no-credit")
        if error.code == 404 and ("data policy" in low or "guardrail" in low or "privacy" in low):
            raise MagazineError(privacy_message(), 403, "privacy-block")
        if error.code == 404 and "not a valid model" in low:
            raise MagazineError("OpenRouter has no model called %s." % model, 502, "model-missing")
        if error.code == 404:
            raise MagazineError("The model %s has no available endpoint." % model,
                                502, "model-blocked")
        if error.code == 429:
            if "free-models-per-day" in low or "per-day" in low or "daily" in low:
                raise MagazineError(daily_limit_message(), 429, "daily-limit")
            raise MagazineError(
                "Rate limited for a moment: free models allow about 20 requests a minute.",
                429, "rate-limit")
        if error.code in (500, 502, 503, 504, 520, 529):
            raise MagazineError("OpenRouter is having trouble. Try again.", 502, "upstream")
        if error.code == 400:
            raise MagazineError("OpenRouter rejected the request: %s" % detail[:200],
                                502, "upstream")
        raise MagazineError("OpenRouter returned %s. %s" % (error.code, detail[:200]),
                            502, "upstream")
    except urllib.error.URLError as error:
        raise MagazineError("Could not reach OpenRouter: %s" % error.reason, 502, "network")
    except TimeoutError:
        raise MagazineError("OpenRouter took longer than %ds to answer." % timeout,
                            504, "timeout")
    except json.JSONDecodeError:
        raise MagazineError("OpenRouter sent something that was not JSON.", 502, "upstream")

    choices = data.get("choices") or []
    if not choices:
        raise MagazineError("OpenRouter sent no text back. Try again.", 502, "upstream")
    choice = choices[0]
    content = (choice.get("message") or {}).get("content") or ""
    if isinstance(content, list):
        content = " ".join(part.get("text", "") for part in content
                           if isinstance(part, dict))
    content = strip_reasoning(content)

    # Belt and braces: a model that cannot switch reasoning off may still spend
    # the budget thinking, so give it a bigger one rather than shipping nothing.
    if not content.strip() and choice.get("finish_reason") == "length" \
            and max_tokens < RETRY_TOKENS:
        return openrouter_chat(messages, key, model, RETRY_TOKENS, REQUEST_TIMEOUT,
                               deadline, allow_reasoning=True)
    return content


# --------------------------------------------------------------------------
# the piece
# --------------------------------------------------------------------------

def merge_stubs(paragraphs, floor=5):
    """A one- or two-line paragraph is usually the mark a trim left behind, so
    fold it into the paragraph before it. Word-neutral: only the breaks move.
    Left alone if folding would take the piece below `floor` paragraphs."""
    merged = []
    for part in paragraphs:
        if merged and words(part) < 35:
            merged[-1] = (merged[-1] + " " + part).strip()
        else:
            merged.append(part)
    if floor and len(merged) < floor:
        return list(paragraphs)
    return merged


def first_sentence(text, limit=260):
    """The pull quote has to be one whole sentence: a cut at 220 characters
    left the page printing '...claims to admini'."""
    value = clean_text(text)
    for sentence in re.split(r"(?<=[.!?])\s+", value):
        sentence = sentence.strip()
        if sentence and len(sentence) <= limit:
            return sentence
    return ""


def piece_words(piece):
    """Headline + body, the whole piece the reader sees. The 270–300 window covers both."""
    return words(piece.get("headline") or "") + words(" ".join(piece.get("body") or []))


def parse_piece(text):
    blob = None
    match = re.search(r"\{.*\}", text or "", re.S)
    if match:
        candidate = match.group(0)
        for attempt in (candidate, candidate.replace("\u201c", '"').replace("\u201d", '"')):
            try:
                blob = json.loads(attempt)
                break
            except ValueError:
                blob = None

    if isinstance(blob, dict):
        headline = clean_text(blob.get("headline"))
        raw_body = blob.get("body")
        if isinstance(raw_body, list):
            paragraphs = [clean_text(part) for part in raw_body]
        else:
            paragraphs = [clean_text(part) for part in re.split(r"\n\s*\n", str(raw_body or ""))]
    else:
        blocks = [clean_text(block) for block in re.split(r"\n\s*\n", text or "")
                  if clean_text(block)]
        if not blocks:
            return None
        headline = re.sub(r"^[#*\s]+|[#*\s]+$", "", blocks[0])
        paragraphs = blocks[1:]

    paragraphs = [part for part in paragraphs if words(part) > 3]
    if not paragraphs or words(" ".join(paragraphs)) <= 10:
        return None

    # A body returned as one block is broken into paragraphs of about 70 words.
    if len(paragraphs) == 1 and words(paragraphs[0]) > 110:
        chunks, current = [], []
        for sentence in re.split(r"(?<=[.!?])\s+", paragraphs[0]):
            sentence = sentence.strip()
            if not sentence:
                continue
            current.append(sentence)
            if words(" ".join(current)) >= 60:
                chunks.append(" ".join(current))
                current = []
        if current:
            if chunks and words(" ".join(current)) < 30:
                chunks[-1] = chunks[-1] + " " + " ".join(current)
            else:
                chunks.append(" ".join(current))
        if len(chunks) >= 2:
            paragraphs = chunks

    piece = {
        "headline": headline or "Today's edition",
        "dek": "",
        "pull": "",
        "body": paragraphs,
        "words": 0,
    }
    piece["words"] = piece_words(piece)
    return piece


def trim_to_window(piece):
    """Cut whole sentences from the end until headline + body fits 300 words.

    Returns (paragraphs, words) or None when no sentence cut can save it, so the
    caller asks for a rewrite instead of publishing outside the window.
    """
    headline = (piece.get("headline") or "").strip()
    body = [part.strip() for part in (piece.get("body") or []) if part.strip()]

    def total():
        return words(headline) + words(" ".join(body))

    while body and total() > MAX_WORDS:
        sentences = [part.strip() for part in re.split(r"(?<=[.!?])\s+", body[-1])
                     if part.strip()]
        if len(sentences) > 1:
            body[-1] = " ".join(sentences[:-1])
        else:
            body.pop()
        if not body or total() < MIN_WORDS:
            return None
    if not body or not MIN_WORDS <= total() <= MAX_WORDS:
        return None
    return body, total()


CONTRACTIONS = [
    (r"\bcan't\b", "can not"), (r"\bwon't\b", "will not"), (r"\bshan't\b", "shall not"),
    (r"\bdon't\b", "do not"), (r"\bdoesn't\b", "does not"), (r"\bdidn't\b", "did not"),
    (r"\bisn't\b", "is not"), (r"\baren't\b", "are not"), (r"\bwasn't\b", "was not"),
    (r"\bweren't\b", "were not"), (r"\bhasn't\b", "has not"), (r"\bhaven't\b", "have not"),
    (r"\bhadn't\b", "had not"), (r"\bwouldn't\b", "would not"), (r"\bcouldn't\b", "could not"),
    (r"\bshouldn't\b", "should not"), (r"\bmustn't\b", "must not"),
    (r"\bit's\b", "it is"), (r"\bthat's\b", "that is"), (r"\bthere's\b", "there is"),
    (r"\bthey're\b", "they are"), (r"\bwe're\b", "we are"), (r"\byou're\b", "you are"),
    (r"\blet's\b", "let us"), (r"\bwho's\b", "who is"),
]


def expand_short(piece):
    """Add a few words without a model: 'can't' to 'can not', '5%' to '5 per cent'.

    This rescues a draft that lands one to five words under the 270 floor while
    keeping the writer's facts and wording intact.
    """
    if piece_words(piece) >= MIN_WORDS:
        return piece

    def expand(text):
        for pattern, replacement in CONTRACTIONS:
            def swap(match, repl=replacement):
                out = repl
                if match.group(0)[0].isupper():
                    out = out[0].upper() + out[1:]
                return out
            text = re.sub(pattern, swap, text, flags=re.I)
        text = re.sub(r"(?<=\d)%", " per cent", text)
        return text

    piece["body"] = [expand(part) for part in piece["body"]]
    piece["words"] = piece_words(piece)
    return piece


def revision_messages(context, piece, direction):
    topic = TOPICS[context["topic"]]
    body = "\n\n".join(piece["body"])
    if direction == "extend":
        instruction = (
            "This essay is %d words including its headline and is too short; the final piece "
            "must be 270 to 300 words. Add one full paragraph of about 70 words — one or two "
            "new sentences with a concrete particular from the source below (a name, a number, "
            "a date) and a sharper judgement or consequence — so the total reaches at least "
            "285 words. Keep every fact you already used and do not pad with generalities."
            % piece["words"])
    else:
        instruction = (
            "This essay is %d words including its headline and must not exceed %d. Tighten "
            "it to %d–%d words: cut adjectives, clauses and any repeated point, keep the "
            "concrete particulars and the judgement, and keep three or four paragraphs."
            % (piece["words"], MAX_WORDS, TARGET_MIN, TARGET_MAX))

    prompt = """Desk: %s

%s

Here is the draft:

Headline: %s
Body:
%s

Source material for any detail you add (do not invent anything not supported here):

%s

Return JSON only, in this shape:
{"headline": "...", "body": ["paragraph one", "paragraph two", "paragraph three"]}""" % (
        topic["name"], instruction, piece["headline"], body, dossier(context)[:12000])

    return [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": prompt},
    ]


def fit_length(piece, context, key, model, spend, deadline):
    """Enforce MIN_WORDS <= headline + body <= MAX_WORDS, revising at most twice."""
    if not piece:
        return None

    print("[length] draft %d words" % piece["words"], file=sys.stderr, flush=True)

    if piece["words"] > MAX_WORDS:
        trimmed = trim_to_window(piece)
        if trimmed:
            piece["body"], piece["words"] = trimmed
        if MIN_WORDS <= piece["words"] <= MAX_WORDS:
            return piece
    if piece["words"] < MIN_WORDS:
        piece = expand_short(piece)
        if piece["words"] > MAX_WORDS:
            trimmed = trim_to_window(piece)
            if trimmed:
                piece["body"], piece["words"] = trimmed
        if MIN_WORDS <= piece["words"] <= MAX_WORDS:
            return piece

    for _ in range(MAX_REVISIONS):
        if MIN_WORDS <= piece["words"] <= MAX_WORDS:
            return piece
        if not spend():
            break
        direction = "extend" if piece["words"] < MIN_WORDS else "compress"
        try:
            text = openrouter_chat(revision_messages(context, piece, direction), key, model,
                                   deadline=deadline)
        except MagazineError:
            return piece if MIN_WORDS <= piece["words"] <= MAX_WORDS else None
        revised = parse_piece(text)
        if not revised:
            continue
        before = piece["words"]
        if revised["words"] > MAX_WORDS:
            trimmed = trim_to_window(revised)
            if trimmed:
                revised["body"], revised["words"] = trimmed
        if revised["words"] < MIN_WORDS:
            revised = expand_short(revised)
        if MIN_WORDS <= revised["words"] <= MAX_WORDS:
            return revised
        print("[length] revision -> %d words" % revised["words"],
              file=sys.stderr, flush=True)
        if (direction == "extend" and revised["words"] <= before) or \
                (direction == "compress" and revised["words"] >= before):
            break          # the model did not move the length; do not spend more calls
        piece = revised

    if piece and piece["words"] > MAX_WORDS:
        trimmed = trim_to_window(piece)
        if trimmed:
            piece["body"], piece["words"] = trimmed
    return piece if MIN_WORDS <= piece["words"] <= MAX_WORDS else None


# --------------------------------------------------------------------------
# the quality pass: an argument, dated facts, figures the sources support
# --------------------------------------------------------------------------

BANNED_PHRASES = re.compile(
    r"\bdelv(?:e|es|ed|ing)\b|\btapestry\b|\btestament\b|\bmoreover\b|\bfurthermore\b|"
    r"\brealm\b|in today's world|in an era of|it is important to note|in conclusion|"
    r"at the end of the day|game[- ]changer|not only\b[^.]{0,80}\bbut also\b|"
    r"raises questions|highlights the importance|plays a crucial role|"
    r"it remains to be seen|only time will tell|\bstakeholders\b|\bleverage\b|"
    r"\brobust\b|\bseamless\b|cutting[- ]edge|\brevolutionary\b|"
    r"experts say|leaders warn|people are concerned",
    re.I)
META_TALK = re.compile(
    r"\bas an ai\b|language model|\bword count\b|this (?:piece|article) is \d+ words", re.I)
FIGURE = re.compile(
    r"(?P<pre>[$\u00a3\u20ac\u00a5])?\s?(?P<num>\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)\s?"
    r"(?P<post>%|bn\b|billion|million|trillion)?", re.I)
SCALE = {"bn": 1e9, "billion": 1e9, "million": 1e6, "trillion": 1e12}


def figures(text):
    out = []
    for match in FIGURE.finditer(text or ""):
        try:
            value = float(match.group("num").replace(",", ""))
        except ValueError:
            continue
        post = (match.group("post") or "").lower()
        value *= SCALE.get(post, 1.0)
        out.append({
            "text": match.group(0).strip(),
            "value": value,
            "money": bool(match.group("pre")) or post in SCALE,
            "percent": post == "%",
        })
    return out


def supported(value, pool):
    for other in pool:
        if value == other:
            return True
        if other and abs(value - other) / abs(other) <= 0.015:
            return True
    return False


def unsupported_numbers(text, context):
    """Money amounts, percentages and large counts the material never gives.

    Rounded restatements (3.5% for 3.52%) pass. Years, days and small counts are
    not claims and are skipped.
    """
    material = dossier(context) + "\n" + (context.get("markets") or "")
    pool = [item["value"] for item in figures(material)]
    odd = []
    for item in figures(text):
        value = item["value"]
        if 1900 <= value <= 2100 and not (item["money"] or item["percent"]):
            continue
        if not (item["money"] or item["percent"] or value >= 10000):
            continue
        if supported(value, pool):
            continue
        if item["text"] not in odd:
            odd.append(item["text"])
    return odd


def normalise(text):
    return re.sub(r"\s+", " ", str(text or "")).strip().lower()



# Words that are capitalised by position or convention, not names to verify.
NAME_STOP = {
    "the", "a", "an", "in", "on", "at", "by", "for", "yet", "but", "and", "if",
    "when", "after", "before", "this", "that", "it", "its", "he", "she", "they",
    "we", "you", "i", "monday", "tuesday", "wednesday", "thursday", "friday",
    "saturday", "sunday", "january", "february", "march", "april", "may",
    "june", "july", "august", "september", "october", "november", "december",
    "british", "english", "american", "european",
}


def piece_names(piece):
    """Capitalised names the brief uses, headline included.

    Sentence-opening words are skipped in the body (position capitalises
    them); in the headline every capitalised word after the first counts,
    and the first counts too unless it is an ordinary word.
    """
    names = []
    text = " ".join(piece["body"])
    body_caps = {word.lower() for word in re.findall(r"\b[A-Z][a-z]{2,}\b", text)}
    headline = piece["headline"].split()
    for index, token in enumerate(headline):
        if index == 0:
            continue                      # the first word is capitalised by position
        word = re.sub(r"['\u2019]s$", "", token.strip(".,;:!?()\u201c\u201d\"'"))
        # Title-case headlines capitalise ordinary words; only a name the body
        # also capitalises can be a real name to verify here.
        if (word[:1].isupper() and word.lower() in body_caps
                and word.lower() not in NAME_STOP and len(word) > 2):
            names.append(word)
    for match in re.finditer(r"[A-Z][a-z]{2,}(?:['\u2019]s)?", text):
        before = text[:match.start()].rstrip()
        if not before or before[-1] in ".!?":
            continue                      # capitalised by position only
        word = re.sub(r"['\u2019]s$", "", match.group(0))
        if word.lower() not in NAME_STOP:
            names.append(word)
    return names


def grounding_problems(piece, context):
    """Names must come from the material, identified as the material does.

    This is the check whose absence published a brief in which Zeno, an
    inmate in Jeff Traylor's novel, read as Zeno the philosopher beating a
    man to death, with the doctrine blamed for violence that preceded it.
    """
    problems = []
    material = dossier(context) + "\n" + (context.get("markets") or "")
    material_low = material.lower()
    whole = (piece["headline"] + " " + " ".join(piece["body"])).strip()

    invented = [name for name in piece_names(piece)
                if name.lower() not in material_low]
    if invented:
        problems.append("names: %s do not appear in the material; use only the "
                        "people and places the sources name"
                        % ", ".join(sorted(set(invented))[:4]))

    # A person the material labels a character, inmate or namesake must be
    # qualified in the brief, and fiction must be called fiction.
    for name in sorted(set(piece_names(piece))):
        # Case matters for the name: "Death" or "Google" must not match the
        # common lowercase word in a sentence about a novel or a character.
        labelled = re.search(
            r"(?:[Ii]nmate|[Pp]risoner|[Ff]ictional(?: character)?|[Cc]haracter)\s+"
            + re.escape(name) + r"\b"
            r"|\b" + re.escape(name) + r"\b[^.]{0,60}"
            r"(?:main character|fictional character|inmate|prisoner|named for)",
            material)
        if not labelled:
            continue
        qualified = re.search(
            r"(?:[Ii]nmate|[Pp]risoner|[Ff]ictional|[Cc]haracter|[Nn]ovel|[Mm]emoir|[Bb]ook)"
            r"[^.]{0,40}\b" + re.escape(name) + r"\b"
            r"|\b" + re.escape(name) + r"\b[^.]{0,30}"
            r"(?:inmate|prisoner|character)",
            whole)
        if not qualified:
            problems.append(
                "identity: the material's %s is a character or inmate, not the "
                "famous namesake; identify them as the material does "
                "(for example 'inmate %s') and call fiction fiction"
                % (name, name))
    return problems


def audit_piece(piece, context):
    """Everything a brief needs before publishing, written as instructions."""
    text = " ".join(piece["body"])
    whole = (piece["headline"] + " " + text).strip()
    problems = []
    if piece_words(piece) > MAX_WORDS:
        problems.append("length: headline and body together are %d words; "
                        "the maximum is %d" % (piece_words(piece), MAX_WORDS))
    if piece_words(piece) < MIN_WORDS:
        problems.append("length: %d words is too thin for this desk; "
                        "develop it to %d–%d words" % (piece_words(piece), TARGET_MIN, TARGET_MAX))
    if words(piece["headline"]) > 10 or piece["headline"].strip().endswith("?"):
        problems.append("headline: keep it to ten words or fewer, with no question mark")
    paragraphs = piece.get("body") or []
    if not 2 <= len(paragraphs) <= 5:
        problems.append("shape: three or four short paragraphs, not %d" % len(paragraphs))
    for part in paragraphs:
        if words(part) < 12:
            problems.append("shape: a paragraph is too short to carry an idea; merge or develop it")
            break
    hit = BANNED_PHRASES.search(whole)
    if hit:
        problems.append("generic phrase \u201c%s\u201d: say it in plain, specific words"
                        % hit.group(0))
    if META_TALK.search(whole):
        problems.append("meta: never mention a model, the word count or the writing process")
    if re.search(r"the author|the essay|this piece|the writer", whole, re.I):
        problems.append("voice: never write 'the author' or 'the essay'; name the source's reporter "
                        "or leave them out")
    # Relevance: the brief must actually be about its desk.
    topic = TOPICS[context["topic"]]
    pattern = topic.get("must") or topic.get("focus")
    if pattern and not re.search(pattern, whole, re.I):
        problems.append("relevance: nothing here is specifically about %s; write about the "
                        "desk's subject, from the material" % topic["name"])
    # Meaning, not generic: at least one concrete particular from the material.
    particular = (re.search(r"\d", text)
                  or re.search(r"(?<![.!?]\s)(?<!^)\b[A-Z][a-z]{2,}\b", text)
                  or re.search(r"\b(?:January|February|March|April|May|June|July|August|"
                               r"September|October|November|December)\b", text))
    if not particular:
        problems.append("generic: no name, number, place or date from the material; "
                        "anchor the brief in one concrete particular")
    problems.extend(grounding_problems(piece, context))
    odd = unsupported_numbers(whole, context)
    if odd:
        problems.append("figures: %s do not appear in the material; use only the sources' numbers"
                        % ", ".join(odd[:4]))
    return problems


BANNED_SWAPS = [
    (r'\bcutting[- ]edge\b', 'leading'),
    (r'\bdelv(?:e|es|ed|ing)\b', 'dig'),
    (r'\btapestry\b', 'mix'),
    (r'\btestament\b', 'sign'),
    (r'\bmoreover\b', 'also'),
    (r'\bfurthermore\b', 'also'),
    (r'\brealm\b', 'area'),
    (r'\brobust\b', 'strong'),
    (r'\bseamless(?:ly)?\b', 'smooth'),
    (r'\bleverage\b', 'use'),
    (r'\bstakeholders\b', 'those involved'),
    (r'\bgame[- ]changer\b', 'breakthrough'),
    (r'\brevolutionary\b', 'radical'),
    (r"in today's world", 'today'),
    (r'\bin an era of\b', 'in'),
    (r'\bit is important to note\b', 'note'),
    (r'\bin conclusion\b', 'in short'),
    (r'\bat the end of the day\b', 'in the end'),
    (r'\braises questions\b', 'raises doubts'),
    (r'\bhighlights the importance\b', 'shows the value'),
    (r'\bplays a crucial role\b', 'matters'),
    (r'\bit remains to be seen\b', 'it is unclear'),
    (r'\bonly time will tell\b', 'the answer is open'),
]


def soften_phrases(text):
    """Swap a banned cliche for plain words instead of throwing the draft away."""
    def swap(match, replacement):
        out = replacement
        if match.group(0)[0].isupper():
            out = out[0].upper() + out[1:]
        return out
    for pattern, replacement in BANNED_SWAPS:
        text = re.sub(pattern, lambda m, r=replacement: swap(m, r), text, flags=re.I)
    return text


def repair_piece(piece):
    """Mechanical fixes that need no model: tidy paragraphs, no dek or pull."""
    paragraphs = [clean_text(part) for part in (piece.get("body") or []) if words(part) > 3]
    merged = []
    for part in paragraphs:
        if merged and words(part) < 25:
            merged[-1] = (merged[-1] + " " + part).strip()
        else:
            merged.append(part)
    paragraphs = [soften_phrases(part) for part in merged]
    piece["body"] = paragraphs
    piece["dek"] = ""
    piece["pull"] = ""
    piece["headline"] = soften_phrases(piece["headline"].strip().rstrip("?").strip())
    piece["words"] = piece_words(piece)
    return piece


def quality_messages(context, piece, problems):
    body = "\n\n".join(piece["body"])
    prompt = """Desk: %s

This draft failed the magazine audit. Fix exactly these faults and nothing else.
Keep only facts, figures, names and dates the source material below supports,
identify people as the material identifies them, preserve the order of events,
and keep the whole piece — headline and body together — within 284–297 words,
never below 270 and never above 300, in three or four short paragraphs:

%s

The draft:

Headline: %s
Body:
%s

Source material, for checking or replacing any figure:

%s

Return JSON only, in this shape:
{"headline": "...", "body": ["paragraph one", "paragraph two", "paragraph three"]}""" % (
        TOPICS[context["topic"]]["name"],
        "\n".join("- " + note for note in problems),
        piece["headline"],
        body,
        dossier(context)[:12000],
    )
    return [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": prompt},
    ]


def polish_piece(piece, context, key, model, spend, deadline):
    """One rewrite aimed at the audit's complaints, then the mechanical repairs."""
    problems = audit_piece(piece, context)
    if not problems:
        return piece, []
    print("[quality] %s" % "; ".join(problems), file=sys.stderr, flush=True)

    text = ""
    if spend():
        try:
            text = openrouter_chat(quality_messages(context, piece, problems), key, model,
                                   deadline=deadline)
        except MagazineError:
            text = ""
    revised = parse_piece(text) if text else None
    if revised:
        if revised["words"] > MAX_WORDS:
            trimmed = trim_to_window(revised)
            if trimmed:
                revised["body"], revised["words"] = trimmed
        if MIN_WORDS <= revised["words"] <= MAX_WORDS:
            piece = revised

    piece = repair_piece(piece)
    remaining = audit_piece(piece, context)
    for note in remaining:
        print("[quality] unresolved: %s" % note, file=sys.stderr, flush=True)
    return piece, remaining


# --------------------------------------------------------------------------
# model resolution
# --------------------------------------------------------------------------

MODEL_CACHE = {"at": 0.0, "ids": []}


def model_ids():
    if MODEL_CACHE["ids"] and time.time() - MODEL_CACHE["at"] < 3600:
        return MODEL_CACHE["ids"]
    try:
        raw = http_get(OPENROUTER + "/models", timeout=15, accept="application/json")
        catalogue = json.loads(decode(raw)).get("data") or []
        ids = [model.get("id") or "" for model in catalogue]
    except Exception:  # noqa: BLE001
        return MODEL_CACHE["ids"]
    if ids:
        MODEL_CACHE.update({"at": time.time(), "ids": ids})
    return ids


def resolve_model(preferred=PRIMARY_MODEL):
    """`nvidia/nemotron-3-ultra:free` is not a slug OpenRouter publishes. If the
    alias is unknown, find the free Ultra endpoint that does exist."""
    ids = model_ids()
    if not ids or preferred in ids:
        return preferred
    base = preferred.split(":")[0]
    candidates = [slug for slug in ids
                  if slug.endswith(":free") and slug.split(":")[0].startswith(base)]
    if candidates:
        candidates.sort(key=len)
        return candidates[0]
    return preferred


# --------------------------------------------------------------------------
# writing an edition
# --------------------------------------------------------------------------

WRITE_BUDGET = 240          # seconds of model work, under the browser's 300s abort


def write_edition(topic_key):
    started = time.time()
    context = build_context(topic_key)
    keys = ready_keys()
    if not keys:
        raise no_key_error()

    def time_left():
        return WRITE_BUDGET - (time.time() - started)

    primary = resolve_model(PRIMARY_MODEL)
    models = [primary] + ([FALLBACK_MODEL] if FALLBACK_MODEL != primary else [])

    # One key pass per model is the hard bound; a 404 about the model or the
    # account's data policy costs no tokens. Revision passes are the only extra
    # calls, and only a draft that came back in one piece earns one.
    revisions = {"left": MAX_REVISIONS}
    polish = {"left": 6}

    def spend_revision():
        if revisions["left"] <= 0 or time_left() < 45:
            return False
        revisions["left"] -= 1
        return True

    def spend_polish():
        if polish["left"] <= 0 or time_left() < 40:
            return False
        polish["left"] -= 1
        return True

    failures = []
    for model in models:
        dead_model = False
        drafts_failed = 0          # per model: two bad drafts must not bar the fallback
        for entry in rotated(keys):
            if dead_model or drafts_failed >= 2 or time_left() < 25:
                break
            value = entry["value"]
            try:
                text = openrouter_chat(build_messages(context), value, model,
                                       deadline=started + WRITE_BUDGET)
                print("[write] %s key %s" % (model, entry["id"]),
                      file=sys.stderr, flush=True)
            except MagazineError as error:
                failures.append(error)
                if error.code == "daily-limit":
                    park_key(value)
                elif error.code == "rate-limit":
                    cool_key(value)
                elif error.code in ("model-missing", "model-blocked"):
                    dead_model = True
                continue

            piece = parse_piece(text)
            if not piece:
                failures.append(MagazineError(
                    "The model returned something unusable.", 502, "unusable"))
                drafts_failed += 1
                continue
            piece = fit_length(piece, context, value, model, spend_revision,
                               started + WRITE_BUDGET)
            if not piece:
                failures.append(MagazineError(
                    "The draft would not settle within 270 to 300 words.", 502, "length"))
                drafts_failed += 1
                continue

            piece, remaining = polish_piece(piece, context, value, model, spend_polish,
                                            started + WRITE_BUDGET)
            # Shape and headline notes are minor: the piece is in range, grounded,
            # and on its desk, so publish it rather than burn another key on it.
            hard = [note for note in remaining
                    if not note.startswith(("shape:", "headline:"))]
            if hard:
                failures.append(MagazineError(
                    "The draft failed the magazine audit: %s" % "; ".join(hard),
                    502, "unsupported"))
                drafts_failed += 1
                continue

            piece.update({
                "v": PIECE_VERSION,
                "topic": topic_key,
                "model": model,
                "key": entry["id"],
                "keys": len(keys),
                "at": int(time.time()),
                "date": utc_day(),
                "sources": [{
                    "title": page["title"],
                    "source": page["source"],
                    "url": page["url"],
                    "published": page.get("published", ""),
                    "words": page["words"],
                } for page in context["sources"]],
                "image": pick_piece_image(piece, context["sources"],
                                          used_images_today(topic_key)),
                "source_words": context["words"],
                "markets": bool(context["markets"]),
            })
            if model == FALLBACK_MODEL and primary != FALLBACK_MODEL:
                piece["note"] = (
                    "Free Nemotron endpoints are switched off for these accounts, so this ran "
                    "on free routing. Turn on “Free model training” at "
                    "openrouter.ai/settings/privacy to use Ultra.")
            return piece

    # Only blame the accounts when every attempt was a data-policy refusal; a
    # mixed run means some keys can write and the real fault is elsewhere.
    if failures and all(error.code == "privacy-block" for error in failures):
        raise MagazineError(privacy_message(), 403, "privacy-block")
    if failures and all(error.code == "timeout" for error in failures):
        raise MagazineError(
            "The free models did not answer in time. Try again, or switch on “Free model "
            "training” at openrouter.ai/settings/privacy so Ultra can write.", 504, "timeout")
    if not failures:
        raise MagazineError("Could not write the piece right now.", 502, "upstream")

    priority = ["no-key", "key-shape", "key-refused", "no-credit",
                "daily-limit", "rate-limit", "length", "unusable", "privacy-block",
                "upstream", "network", "timeout", "model-blocked"]
    failures.sort(key=lambda item: priority.index(item.code)
                  if item.code in priority else 99)
    raise failures[0]


# --------------------------------------------------------------------------
# cache
# --------------------------------------------------------------------------

MEMORY = {}
CACHE_LOCK = threading.Lock()

# Two instances of a serverless host share nothing on disk, so one edition has to
# live somewhere both can reach: a Redis spoken to over HTTP (Upstash, the store
# behind Vercel's KV marketplace). Set both variables and every device reads the
# same edition; leave them unset and the disk cache is used on its own.
SHARED_URL = (os.environ.get("UPSTASH_REDIS_REST_URL")
              or os.environ.get("KV_REST_API_URL") or "").strip().rstrip("/")
SHARED_TOKEN = (os.environ.get("UPSTASH_REDIS_REST_TOKEN")
                or os.environ.get("KV_REST_API_TOKEN") or "").strip()

# An edition lives for 24 hours from when it was written — not until midnight.
FRESH_SECONDS = 24 * 60 * 60
SHARED_TTL = FRESH_SECONDS


def shared_ready():
    return bool(SHARED_URL and SHARED_TOKEN)


def shared_key(topic_key):
    return "ielts:magazine:v6:%s" % topic_key


def shared_call(command):
    """One Upstash REST command, e.g. ["GET", key] or ["SET", key, value, "EX", 86400]."""
    body = json.dumps(command, ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(
        SHARED_URL, data=body, method="POST",
        headers={"Authorization": "Bearer " + SHARED_TOKEN,
                 "Content-Type": "application/json"})
    with urllib.request.urlopen(request, timeout=10) as response:
        payload = json.loads(response.read().decode("utf-8"))
    if isinstance(payload, dict) and payload.get("error"):
        raise RuntimeError(str(payload["error"]))
    return payload.get("result") if isinstance(payload, dict) else None


def shared_read(topic_key):
    """The shared edition, or None. A store that is unreachable reads as empty."""
    if not shared_ready():
        return None
    try:
        raw = shared_call(["GET", shared_key(topic_key)])
    except Exception as error:  # noqa: BLE001 - the disk cache still answers
        sys.stderr.write("shared read failed: %s\n" % error)
        return None
    if not raw:
        return None
    try:
        data = json.loads(raw) if isinstance(raw, str) else raw
    except ValueError:
        return None
    return data if isinstance(data, dict) else None


def shared_write(topic_key, piece):
    """Store the edition for 24 hours, replacing whatever was there."""
    if not shared_ready():
        return False
    try:
        shared_call(["SET", shared_key(topic_key),
                     json.dumps(piece, ensure_ascii=False), "EX", SHARED_TTL])
        return True
    except Exception as error:  # noqa: BLE001 - a lost store must not lose the piece
        sys.stderr.write("shared write failed: %s\n" % error)
        return False


def cache_path(topic_key):
    return CACHE_DIR / ("%s.json" % topic_key)


def still_fresh(data):
    """Written less than 24 hours ago? The clock, not the calendar date, decides."""
    try:
        at = int(data.get("at") or 0)
    except (TypeError, ValueError):
        return False
    if not at:
        return False
    age = time.time() - at
    return -600 < age < FRESH_SECONDS      # a minute of clock skew is tolerated


def usable_piece(data):
    """A complete, still-fresh essay, within the 270–300 word window."""
    if not isinstance(data, dict) or not data.get("body"):
        return False
    if not still_fresh(data):
        return False
    try:
        version = int(data.get("v") or 0)
    except (TypeError, ValueError):
        return False
    if version != PIECE_VERSION:
        return False
    total = piece_words(data)
    return MIN_WORDS <= total <= MAX_WORDS


def read_cache(topic_key):
    """The stored edition for a desk, shared by every device. Costs no model call."""
    with CACHE_LOCK:
        ready = MEMORY.get(topic_key)
    if usable_piece(ready):
        return dict(ready, cached=True)

    shared = shared_read(topic_key)
    if usable_piece(shared):
        with CACHE_LOCK:
            MEMORY[topic_key] = shared
        return dict(shared, cached=True)

    try:
        data = json.loads(cache_path(topic_key).read_text(encoding="utf-8"))
    except Exception:  # noqa: BLE001 - no file on a cold instance is normal
        return None
    if not usable_piece(data):
        return None          # an earlier build wrote it; regenerate rather than trust it
    with CACHE_LOCK:
        MEMORY[topic_key] = data
    return dict(data, cached=True)


def write_cache(topic_key, piece):
    with CACHE_LOCK:
        MEMORY[topic_key] = piece
    shared_write(topic_key, piece)
    try:
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        target = cache_path(topic_key)
        temp = target.with_suffix(".tmp")
        temp.write_text(json.dumps(piece, ensure_ascii=False, indent=2), encoding="utf-8")
        temp.replace(target)
    except OSError:
        pass


def ensure_piece_image(topic_key, piece):
    """Give an edition written before images existed its source's lead picture."""
    if not isinstance(piece, dict) or piece.get("image"):
        return piece
    sources = [page for page in (piece.get("sources") or [])
               if str(page.get("url") or "").startswith("http")][:4]
    if not sources:
        return piece

    def fetch(page):
        try:
            raw = http_get(page["url"], timeout=8, accept="text/html,application/xhtml+xml")
            return page_image(decode(raw), page["url"])
        except Exception:  # noqa: BLE001
            return "", ""

    with ThreadPoolExecutor(max_workers=len(sources)) as pool:
        found = list(pool.map(fetch, sources))
    want = image_keywords(" ".join([piece.get("headline", ""), piece.get("dek", "")] +
                                  list((piece.get("body") or [])[:2])))
    best, best_score = None, 0
    for page, (url, alt) in zip(sources, found):
        if not url:
            continue
        score = len(want & image_keywords(page.get("title", ""))) + 2
        if score > best_score:
            candidate = image_dict(url, page.get("source", ""), alt)
            candidate["from_page"] = True
            best, best_score = candidate, score
    if not best:
        return piece
    piece = dict(piece)
    piece["image"] = best
    piece.pop("cached", None)
    write_cache(topic_key, piece)
    return piece


def prune_cache(days=7):
    try:
        cutoff = time.time() - days * 86400
        for path in CACHE_DIR.glob("*.json"):
            if path.stat().st_mtime < cutoff:
                path.unlink()
    except OSError:
        pass


# --------------------------------------------------------------------------
# the two JSON routes, shared by the local server and the hosted functions
# --------------------------------------------------------------------------

def config_payload():
    """Which keys this deployment can see, without ever showing one."""
    states = public_keys()
    return {
        "keys": states,
        "usable": sum(1 for entry in states if entry["state"] == "ok"),
        "model": PRIMARY_MODEL,
        "fallback": FALLBACK_MODEL,
        "min": MIN_WORDS,
        "max": MAX_WORDS,
        "unit": "words",
        "shared": shared_ready(),
        "ttl": FRESH_SECONDS,
    }, 200


def read_payload(topic_key):
    """Today's edition for a desk, or piece: null. Costs no model call."""
    if topic_key not in TOPICS:
        return {"error": "Unknown desk.", "code": "bad-request"}, 400
    piece = read_cache(topic_key)
    if piece:
        piece = ensure_piece_image(topic_key, piece)
    return {"topic": topic_key, "date": utc_day(), "piece": piece}, 200


def write_payload(topic_key, force=False):
    """Write today's edition for a desk. The only route that spends a model call."""
    if topic_key not in TOPICS:
        return {"error": "Unknown desk.", "code": "bad-request"}, 400

    # Two devices clicking the same desk wait for each other instead of both
    # writing: the second one gets the edition the first one wrote.
    with WRITE_LOCKS_GUARD:
        lock = WRITE_LOCKS.setdefault(topic_key, threading.Lock())

    with lock:
        if not force:
            ready = read_cache(topic_key)
            if ready:
                return ensure_piece_image(topic_key, ready), 200

        started = time.time()
        try:
            piece = write_edition(topic_key)
        except MagazineError as error:
            return {"error": error.message, "code": error.code}, error.status
        except Exception as error:  # noqa: BLE001 - keep the page alive
            return {"error": "Unexpected error: %s" % error, "code": "server"}, 500

        piece["seconds"] = round(time.time() - started, 1)
        write_cache(topic_key, piece)

    return piece, 200


# --------------------------------------------------------------------------
# the examiner: one full answer, marked, then written again better
# --------------------------------------------------------------------------

# The button is offered only above 150 words and below 340, and the server
# enforces the same window so a hand-written request cannot spend a model call
# on something this desk does not read.
REVIEW_MIN = 150          # exclusive
REVIEW_MAX = 340          # exclusive
REVIEW_BUDGET = 200       # seconds of model work, under the host's 300s limit
REVIEW_TOKENS = 4000      # four criteria, a verdict and the rewritten answer

REVIEW_SYSTEM = (
    "You are an IELTS examiner and writing teacher. You mark honestly against the "
    "public band descriptors, you point at the candidate's own words as evidence, and "
    "you rewrite a weak answer without inventing anything it did not contain. Every "
    "reply is JSON only, with no text outside the object."
)


def review_messages(answer):
    prompt = """A candidate wrote this answer under exam timing. It is either a Task 1
report on a visual or a Task 2 essay; judge it as the task it actually is.

The answer, %d words:

%s

Mark it as an IELTS examiner would. For each criterion give a band and one or two
sentences of evidence, quoting the answer itself where that helps. Then give a verdict
that says what to fix first, and rewrite the answer as a model answer: the same task
and the same ideas, with every weakness fixed — a clear overview or position, logical
paragraphs, precise vocabulary and controlled grammar. Do not invent facts, figures,
examples or opinions the writer did not use.

The rewritten answer must be 150 to 339 words, counted by whitespace, and must stay
the same kind of answer: a report stays a report, an essay stays an essay.

Return JSON only, in this shape:
{
  "band": 6.5,
  "criteria": [
    {"name": "Task Achievement / Response", "band": 6, "comment": "one or two sentences, quoting the answer"},
    {"name": "Coherence and Cohesion", "band": 7, "comment": "one or two sentences"},
    {"name": "Lexical Resource", "band": 6, "comment": "one or two sentences"},
    {"name": "Grammatical Range and Accuracy", "band": 6, "comment": "one or two sentences"}
  ],
  "verdict": "two or three sentences on what to fix first",
  "improved": ["paragraph one", "paragraph two"],
  "changes": ["one change, at most eight words", "another change"]
}""" % (words(answer), answer)
    return [
        {"role": "system", "content": REVIEW_SYSTEM},
        {"role": "user", "content": prompt},
    ]


def parse_review(text):
    """The examiner's JSON, or None if it did not come back in one piece."""
    match = re.search(r"\{.*\}", text or "", re.S)
    if not match:
        return None
    try:
        blob = json.loads(match.group(0))
    except ValueError:
        return None
    if not isinstance(blob, dict):
        return None

    try:
        band = round(float(blob.get("band")), 1)
    except (TypeError, ValueError):
        return None
    if not 0 <= band <= 9:
        return None

    criteria = []
    for entry in blob.get("criteria") or []:
        if not isinstance(entry, dict):
            continue
        name = clean_text(entry.get("name"))
        comment = clean_text(entry.get("comment"))
        try:
            mark = round(float(entry.get("band")), 1)
        except (TypeError, ValueError):
            continue
        if not name or not comment or not 0 <= mark <= 9:
            continue
        criteria.append({"name": name, "band": mark, "comment": comment})
    if len(criteria) < 3:
        return None

    raw = blob.get("improved")
    if isinstance(raw, list):
        paragraphs = [clean_text(part) for part in raw]
    else:
        paragraphs = [clean_text(part) for part in str(raw or "").split("\n\n")]
    paragraphs = [part for part in paragraphs if words(part) > 3]
    if not paragraphs:
        return None
    improved = " ".join(paragraphs)
    total = words(improved)
    if not REVIEW_MIN < total < REVIEW_MAX:
        return None

    raw_changes = blob.get("changes")
    if isinstance(raw_changes, list):
        changes = [clean_text(item) for item in raw_changes]
    else:
        changes = [clean_text(item) for item in str(raw_changes or "").split("\n")]

    return {
        "band": band,
        "criteria": criteria,
        "verdict": clean_text(blob.get("verdict")),
        "improved": paragraphs,
        "improved_words": total,
        "changes": [change for change in changes if change][:4],
    }


def review_payload(answer):
    """Mark one full answer and return it written better. Spends a model call.

    This is the only route that reads text the browser sends.
    """
    answer = str(answer or "").strip()
    count = words(answer)
    if not REVIEW_MIN < count < REVIEW_MAX:
        return {
            "error": "The examiner reads answers of 151 to 339 words; this one has %d."
                     % count,
            "code": "length",
            "min": REVIEW_MIN,
            "max": REVIEW_MAX,
        }, 400
    if len(answer) > 12000:
        return {"error": "That answer is too long to send.", "code": "length"}, 400

    keys = ready_keys()
    if not keys:
        error = no_key_error()
        return {"error": error.message, "code": error.code}, error.status

    started = time.time()
    deadline = started + REVIEW_BUDGET
    primary = resolve_model(PRIMARY_MODEL)
    models = [primary] + ([FALLBACK_MODEL] if FALLBACK_MODEL != primary else [])
    failures = []

    for model in models:
        dead_model = False
        for entry in rotated(keys):
            if dead_model or time.time() >= deadline:
                break
            try:
                text = openrouter_chat(review_messages(answer), entry["value"], model,
                                       max_tokens=REVIEW_TOKENS, deadline=deadline)
            except MagazineError as error:
                failures.append(error)
                if error.code == "daily-limit":
                    park_key(entry["value"])
                elif error.code == "rate-limit":
                    cool_key(entry["value"])
                elif error.code in ("model-missing", "model-blocked"):
                    dead_model = True
                continue

            review = parse_review(text)
            if review:
                review.update({
                    "words": count,
                    "model": model,
                    "key": entry["id"],
                    "seconds": round(time.time() - started, 1),
                })
                return review, 200
            failures.append(MagazineError(
                "The examiner's reply did not come back in one piece.", 502, "unusable"))

    if failures:
        priority = ["daily-limit", "rate-limit", "unusable", "privacy-block",
                    "upstream", "network", "timeout"]
        failures.sort(key=lambda error: priority.index(error.code)
                      if error.code in priority else 99)
        error = failures[0]
        return {"error": error.message, "code": error.code}, error.status
    return {"error": "The examiner's desk is quiet. Try again.", "code": "upstream"}, 502


# --------------------------------------------------------------------------
# http
# --------------------------------------------------------------------------

class ApiHandler(BaseHTTPRequestHandler):
    """The JSON half alone, for a host that turns a file into a function."""

    def log_message(self, fmt, *args):
        sys.stderr.write("%s %s\n" % (self.log_date_time_string(), fmt % args))

    def send_json(self, payload, status=200):
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", ALLOWED_ORIGIN)
        self.end_headers()
        try:
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def send_index(self):
        body = (ROOT / "index.html").read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        try:
            self.wfile.write(body)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_OPTIONS(self):
        """A browser asks before it will POST across origins."""
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", ALLOWED_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Max-Age", "86400")
        self.end_headers()


class Handler(ApiHandler, SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def list_directory(self, path):
        """Never show a folder's contents: cache/ and the rest are not a shop window."""
        self.send_json({"error": "Not found."}, 404)
        return None

    # .env holds the keys and never a page to download; server.py and the cache
    # folder are the same kind of private. Dotfiles cover .git and the rest.
    PRIVATE = ("server.py", "cache", "__pycache__")

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path

        if any(part.startswith(".") or part in self.PRIVATE
               for part in path.split("/") if part):
            self.send_json({"error": "Not found."}, 404)
            return

        if path == "/api/config":
            self.send_json(*config_payload())
            return

        if path == "/api/magazine":
            topic_key = (urllib.parse.parse_qs(parsed.query).get("topic") or [""])[0]
            self.send_json(*read_payload(topic_key))
            return

        if path.startswith("/api/"):
            self.send_json({"error": "Unknown endpoint."}, 404)
            return

        if path in ("/", "/index.html"):
            self.send_index()
            return

        return super().do_GET()

    def do_POST(self):
        path = urllib.parse.urlsplit(self.path).path
        if path not in ("/api/magazine", "/api/review"):
            self.send_json({"error": "Unknown endpoint."}, 404)
            return
        try:
            length = int(self.headers.get("Content-Length") or 0)
            body = json.loads(self.rfile.read(length).decode("utf-8", "replace") or "{}")
        except Exception:  # noqa: BLE001
            self.send_json({"error": "Bad request.", "code": "bad-request"}, 400)
            return

        if path == "/api/review":
            self.send_json(*review_payload(body.get("text")))
            return

        topic_key = str(body.get("topic") or "")
        self.send_json(*write_payload(topic_key, bool(body.get("force"))))


def main():
    port = 5173
    args = sys.argv[1:]
    if "--port" in args:
        try:
            port = int(args[args.index("--port") + 1])
        except (IndexError, ValueError):
            port = 5173

    # A host sets PORT and expects the process to answer on every interface;
    # locally only the loopback address is bound, so nothing leaves this machine.
    port_env = os.environ.get("PORT", "").strip()
    public = False
    if port_env:
        try:
            chosen = int(port_env)
        except ValueError:
            chosen = 0
        if 0 < chosen < 65536:      # "0" and junk keep the local default
            port = chosen
            public = True
    host = os.environ.get("HOST", "").strip() or ("0.0.0.0" if public else "127.0.0.1")

    server = ThreadingHTTPServer((host, port), Handler)
    server.daemon_threads = True
    prune_cache()
    if host in ("127.0.0.1", "localhost", "::1"):
        print("Einungen + Magazine  ->  http://127.0.0.1:%d" % port)
    else:
        print("Einungen + Magazine  ->  listening on %s:%d" % (host, port))
    entries = key_entries()
    shaped = sum(1 for entry in entries if key_shape(entry["value"]) == "ok")
    print("Keys: %d distinct, %d shaped like sk-or-v1-" % (len(entries), shaped))
    print("Model: %s (fallback %s), headline + body %d–%d words" % (
        PRIMARY_MODEL, FALLBACK_MODEL, MIN_WORDS, MAX_WORDS))
    print("Reader: %s" % ("trafilatura" if trafilatura else "bs4 only"))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")


if __name__ == "__main__":
    main()
