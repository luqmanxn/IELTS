#!/usr/bin/env python3
"""IELTS — the site, plus the Magazine agent.

    python server.py                # http://127.0.0.1:5173
    python server.py --port 5174

Keys live in .env next to this file, in up to ten slots:

    OPENROUTER_API_KEY=sk-or-v1-...
    OPENROUTER_API_KEY_2=sk-or-v1-...
    ...
    OPENROUTER_API_KEY_10=sk-or-v1-...

The page picks a slot; the server tries it first and falls back through the
others when one is refused or rate-limited. Keys never reach the browser.
"""

from __future__ import annotations

import json
import os
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) IELTS-Magazine/1.0"
OPENROUTER = "https://openrouter.ai/api/v1"
# Ultra writes a whole column in about half a minute. Lightning was slower than
# that here: it spends thousands of tokens reasoning before the first word.
DEFAULT_MODEL = "nvidia/nemotron-3-ultra-550b-a55b:free"
FALLBACK_MODELS = [
    "particle-ai/particle-1:free",
    "baidu/ernie-5.5-flash-preview:free",
    "nvidia/nemotron-3.5-super-vl:free",
]
MAX_WORDS = 550
KEY_SLOTS = ["OPENROUTER_API_KEY"] + ["OPENROUTER_API_KEY_%d" % n for n in range(2, 11)]


# --------------------------------------------------------------------------
# desks
# --------------------------------------------------------------------------

TOPICS = {
    "philosophy": {
        "name": "Philosophy",
        "feeds": [("https://aeon.co/feed.rss", "Aeon"), ("https://psyche.co/feed.rss", "Psyche")],
        "queries": ["philosophy", "ethics debate", "moral philosophy"],
        "must": r"philosoph|ethic|moral|metaphys|epistem|consciousness|existential|nihilism|virtue|kant|aristotle|plato|nietzsche|schopenhauer|sartre|wittgenstein|buddhis|stoic",
        "skip": r"football|soccer|nba|nfl|cricket|olympic|head coach|broncos|transfer window",
        "limit": 16,
        "brief": (
            "Pick the single most interesting idea in these headlines and think it through. "
            "One idea, not a survey. Open with something concrete, test the idea against a "
            "counter-argument, and end somewhere the reader did not expect to arrive."
        ),
    },
    "psychology": {
        "name": "Psychology",
        "feeds": [
            ("https://digest.bps.org.uk/feed/", "BPS Research Digest"),
            ("https://www.psychologicalscience.org/feed", "Association for Psychological Science"),
        ],
        "queries": ["psychology research", "human behaviour study", "cognitive science"],
        "must": r"psycholog|behavio|cognitive|brain|memory|emotion|mental|decision|personality|mind",
        "limit": 16,
        "brief": (
            "Choose one finding or one piece of human behaviour in these headlines and explain "
            "what it shows about how people actually decide, remember or deceive themselves. "
            "Use one small example early, then widen out."
        ),
    },
    "stoicism": {
        "name": "Stoicism",
        "feeds": [("https://dailystoic.com/feed/", "The Daily Stoic")],
        "queries": ["stoicism", "marcus aurelius", "practical philosophy"],
        "must": r"stoic|aurelius|seneca|epictetus|virtue",
        "skip": r"entertainment|steam|esports|album|studio launch|game launch",
        "limit": 16,
        "brief": (
            "Take one situation from these headlines and read it through a Stoic lens: what is "
            "in our control, what is not, and how a clear-eyed person would meet it. No "
            "preaching, no self-help tone, no list of habits. Stay sceptical of the doctrine "
            "too, and say where it runs out."
        ),
    },
    "finance": {
        "name": "Finance",
        "queries": [
            "stock market today",
            "global markets",
            "bond yields",
            "oil price",
            "emerging markets currency",
            "asia shares",
        ],
        "limit": 28,
        "brief": (
            "Write a sweep of the world's markets, region by region: America, Europe, China, "
            "India, Japan and the emerging economies, then currencies, government bonds, oil "
            "and gold. Say what moved, what it is telling you, and where the money looks like "
            "it is going next. Group the regions; do not write a ticker list."
        ),
    },
    "geopolitics": {
        "name": "Geopolitics",
        "queries": [
            "geopolitics",
            "diplomacy",
            "sanctions",
            "conflict talks",
            "trade war",
            "election foreign policy",
        ],
        "limit": 28,
        "brief": (
            "Write one connected overview of what is happening in the world and how the pieces "
            "fit together. Chain at least three of these stories into cause and effect: who is "
            "gaining, who is exposed, what the next flashpoint is. Connections matter more than "
            "coverage."
        ),
    },
    "tech": {
        "name": "Tech",
        "feeds": [
            ("https://feeds.arstechnica.com/arstechnica/index", "Ars Technica"),
            ("https://techcrunch.com/feed/", "TechCrunch"),
        ],
        "queries": ["technology news", "artificial intelligence", "chips semiconductors", "startups"],
        "limit": 20,
        "brief": (
            "Say what actually changed this week, why it matters beyond the press release, and "
            "who pays for it. Be sceptical of the announcement and specific about the "
            "consequence."
        ),
    },
    "cyber": {
        "name": "Cyber",
        "feeds": [
            ("https://thehackernews.com/feeds/posts/default?alt=rss", "The Hacker News"),
            ("https://www.bleepingcomputer.com/feed/", "BleepingComputer"),
        ],
        "queries": ["cyber attack", "data breach", "ransomware", "cybersecurity policy"],
        "limit": 20,
        "brief": (
            "Take the incident or policy that matters most here, explain what it exposes, who "
            "is really affected, and what an ordinary person or a small firm should take from "
            "it. Plain language: no acronym soup."
        ),
    },
}


SYSTEM = """You write a one-page column for a small weekly magazine.

Voice: the plain, dry, confident register of The Economist's leaders.
- Short sentences. Concrete nouns. Ordinary words. If a shorter word exists, use it.
- Make one argument and carry it. No fact-dumping, no bullet points, no headings.
- Dry understatement instead of hype. No exclamation marks.
- Banned openings and phrases: "in today's fast-paced world", "in an era of", "it is
  important to note", "delve", "landscape", "tapestry", "game-changer", "in conclusion".
- No rhetorical questions unless one is doing real work.
- British spelling. Never mention being an AI, a model or a summary of headlines.

Facts:
- The supplied headlines are your only source for what happened. Never invent figures,
  quotes, names, dates or events. If a headline gives a number, you may use it; if it does
  not, describe direction rather than making up a level.
- General background knowledge is fine for context.

Length: 430 to 540 words of body. The hard ceiling is 550 words."""


class MagazineError(Exception):
    def __init__(self, message, status=502, code="upstream"):
        super().__init__(message)
        self.message = message
        self.status = status
        self.code = code


def daily_limit_message():
    now = datetime.now(timezone.utc)
    reset = now.replace(hour=0, minute=0, second=0, microsecond=0) + timedelta(days=1)
    hours = max(1, int((reset - now).total_seconds() // 3600))
    return (
        "OpenRouter's free-model daily quota for this account is used up: 50 free "
        "requests a day, shared by every key on the account, so spare keys do not "
        "add any. It resets at 00:00 UTC, in about %d hour%s. Adding $10 of credit "
        "once raises the allowance to 1000 free requests a day, and paid models "
        "work straight away." % (hours, "" if hours == 1 else "s")
    )


# --------------------------------------------------------------------------
# keys
# --------------------------------------------------------------------------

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
    env = load_env()
    entries = []
    for index, name in enumerate(KEY_SLOTS, 1):
        value = (os.environ.get(name) or env.get(name) or "").strip()
        entries.append({"id": str(index), "value": value})
    return entries


def key_shape(value):
    if not value:
        return "missing"
    # OpenRouter keys look like sk-or-v1-<64 hex>. Accept the loose shape only.
    if not re.match(r"^sk-or-[A-Za-z0-9_\-]{8,}$", value):
        return "wrong-shape"
    return "ok"


def public_keys():
    return [{"id": entry["id"], "state": key_shape(entry["value"])} for entry in key_entries()]


def key_candidates(preferred=None):
    entries = [entry for entry in key_entries() if entry["value"]]
    if preferred:
        entries.sort(key=lambda entry: 0 if entry["id"] == str(preferred) else 1)
    return entries


def no_key_error():
    states = [entry["state"] for entry in public_keys()]
    if all(state == "missing" for state in states):
        return MagazineError(
            "No key is set. Open .env beside server.py and paste one after "
            "OPENROUTER_API_KEY= (slots 1 to 10 are supported), then reload.",
            503, "no-key",
        )
    return MagazineError(
        "The key in .env is the wrong shape. OpenRouter keys start with sk-or-v1- "
        "and run about 73 characters; what is saved there does not.",
        503, "key-shape",
    )


KEY_CHECKS = {}
KEY_LOCK = threading.Lock()
KEY_QUOTA = {}          # key value -> epoch when its account's quota resets


def quota_reset_at():
    """Epoch seconds of the next 00:00 UTC, when free requests come back."""
    now = datetime.now(timezone.utc)
    return (now + timedelta(days=1)).replace(
        hour=0, minute=0, second=0, microsecond=0).timestamp()


def check_key(entry):
    """Ask OpenRouter whether this key is valid. Never returns the key itself."""
    state = key_shape(entry["value"])
    if state != "ok":
        return state
    with KEY_LOCK:
        cached = KEY_CHECKS.get(entry["value"])
    if cached and time.time() - cached[0] < 120:
        return cached[1]

    request = urllib.request.Request(OPENROUTER + "/key", headers={
        "Authorization": "Bearer " + entry["value"],
        "User-Agent": UA,
    })
    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            json.loads(response.read().decode("utf-8", "replace"))
        result = "ok"
    except urllib.error.HTTPError as error:
        result = "refused" if error.code in (401, 403) else "unreachable"
    except Exception:
        result = "unreachable"
    with KEY_LOCK:
        KEY_CHECKS[entry["value"]] = (time.time(), result)
    return result


# --------------------------------------------------------------------------
# small helpers
# --------------------------------------------------------------------------

def clean_text(value):
    text = str(value or "")
    text = re.sub(r"<[^>]+>", " ", text)
    text = (text.replace("&amp;", "&").replace("&quot;", '"').replace("&#39;", "'")
                .replace("&nbsp;", " ").replace("&lt;", "<").replace("&gt;", ">"))
    return re.sub(r"\s+", " ", text).strip()


def words(text):
    return len([word for word in str(text or "").split() if word.strip()])


def http_get(url, timeout=15):
    request = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept": "application/rss+xml, application/xml, text/xml, */*",
    })
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return response.read()


# --------------------------------------------------------------------------
# headlines
# --------------------------------------------------------------------------

STRONG = (
    "reuters", "bbc", "financial times", "ft.com", "economist", "guardian",
    "associated press", "ap news", "bloomberg", "wall street journal", "wsj",
    "new york times", "al jazeera", "nikkei", "cnbc", "verge", "ars technica",
    "wired", "mit technology review", "nature", "science", "foreign affairs",
    "council on foreign relations", "aeon", "psyche", "bps", "psychological science",
    "daily stoic", "hacker news", "bleepingcomputer", "techcrunch", "politico",
    "foreign policy", "asahi", "straits times",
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

    for node in root.iter("item"):
        title = clean_text(node.findtext("title"))
        if not title:
            continue
        source = clean_text(node.findtext("{*}source")) if node.find("{*}source") is not None else ""
        if " - " in title:
            head, _, tail = title.rpartition(" - ")
            if source and tail.strip().lower() == source.lower():
                title = head.strip()
            elif not source and looks_like_outlet(tail):
                title, source = head.strip(), tail.strip()
        link = (node.findtext("link") or "").strip()
        published = ""
        stamp = None
        for tag in ("pubDate", "published", "updated"):
            value = node.findtext(tag)
            if value:
                try:
                    stamp = parsedate_to_datetime(value.strip())
                    if stamp.tzinfo is None:
                        stamp = stamp.replace(tzinfo=timezone.utc)
                except (TypeError, ValueError):
                    stamp = None
                break
        if stamp:
            hours = max(0, int((datetime.now(timezone.utc) - stamp).total_seconds() // 3600))
            published = ("just now" if hours < 1
                         else "%d hours ago" % hours if hours < 24
                         else "%d days ago" % (hours // 24))
        items.append({
            "title": title,
            "source": source or "wire",
            "url": link,
            "published": published,
            "stamp": stamp.timestamp() if stamp else 0,
        })
        if len(items) >= limit:
            break
    return items


def google_news(query, limit=8):
    params = urllib.parse.urlencode({
        "q": query + " when:3d",
        "hl": "en-US",
        "gl": "US",
        "ceid": "US:en",
    })
    return parse_rss(http_get("https://news.google.com/rss/search?" + params), limit)


def bing_news(query, limit=8):
    params = urllib.parse.urlencode({"q": query, "format": "RSS"})
    return parse_rss(http_get("https://www.bing.com/news/search?" + params), limit)


def fetch_job(kind, value):
    if kind == "feed":
        url, label = value
        items = parse_rss(http_get(url, timeout=12), 8)
        for item in items:
            if item["source"] in ("", "wire"):
                item["source"] = label
        return items
    try:
        items = google_news(value, 8)
    except Exception:
        items = []
    if not items:
        try:
            items = bing_news(value, 8)
        except Exception:
            items = []
    return items


def collect(topic_key):
    topic = TOPICS[topic_key]
    jobs = [("feed", feed) for feed in topic.get("feeds", [])]
    jobs += [("query", query) for query in topic.get("queries", [])]
    must = re.compile(topic["must"], re.I) if topic.get("must") else None
    skip = re.compile(topic["skip"], re.I) if topic.get("skip") else None

    found = []
    seen = set()
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = [(kind, pool.submit(fetch_job, kind, value)) for kind, value in jobs]
        for kind, future in futures:
            try:
                items = future.result(timeout=25)
            except Exception:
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

    def rank(item):
        source = item["source"].lower()
        return (1 if any(name in source for name in STRONG) else 0, item["stamp"])

    found.sort(key=rank, reverse=True)
    return found[: topic["limit"]]


# --------------------------------------------------------------------------
# writing
# --------------------------------------------------------------------------

def openrouter_chat(model, messages, key, timeout=170, budget=8192):
    # Free models think before they answer; a small budget leaves content empty.
    payload = json.dumps({
        "model": model,
        "messages": messages,
        "temperature": 0.75,
        "top_p": 0.9,
        "max_tokens": budget,
    }).encode("utf-8")
    request = urllib.request.Request(OPENROUTER + "/chat/completions", data=payload, headers={
        "Authorization": "Bearer " + key,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://127.0.0.1:5173",
        "X-Title": "IELTS Magazine",
        "User-Agent": UA,
    })
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            data = json.loads(response.read().decode("utf-8", "replace"))
    except urllib.error.HTTPError as error:
        if error.code in (401, 403):
            raise MagazineError(
                "OpenRouter refused this key (401). The shape is right, but the key is "
                "revoked, mistyped or not an OpenRouter key.", 401, "key-refused")
        if error.code == 402:
            raise MagazineError("OpenRouter says this key has no credit left.", 402, "no-credit")
        if error.code == 404:
            raise MagazineError(
                "This model is blocked for your account. OpenRouter's privacy settings are "
                "refusing its free endpoint; pick another model, or allow free endpoints in "
                "OpenRouter, Settings, Privacy.", 404, "blocked")
        if error.code == 429:
            detail = ""
            try:
                detail = error.read().decode("utf-8", "replace")
            except Exception:
                pass
            if "free-models-per-day" in detail:
                raise MagazineError(daily_limit_message(), 429, "daily-limit")
            raise MagazineError(
                "Rate limited for a moment: free models allow 20 requests a minute. "
                "It clears by itself, so try again in a minute.",
                429, "rate-limit")
        if error.code in (502, 503):
            raise MagazineError("OpenRouter is having trouble. Try again.", 502, "upstream")
        detail = ""
        try:
            detail = error.read().decode("utf-8", "replace")[:200]
        except Exception:
            pass
        raise MagazineError("OpenRouter returned %s. %s" % (error.code, detail), 502, "upstream")
    except urllib.error.URLError as error:
        raise MagazineError("Could not reach OpenRouter: %s" % error.reason, 502, "network")
    except TimeoutError:
        raise MagazineError("OpenRouter took too long to answer.", 504, "timeout")

    choices = data.get("choices") or []
    if not choices:
        raise MagazineError("OpenRouter sent no text back. Try again.", 502, "upstream")
    content = (choices[0].get("message") or {}).get("content") or ""
    if isinstance(content, list):
        content = " ".join(part.get("text", "") for part in content if isinstance(part, dict))
    if not str(content).strip() and choices[0].get("finish_reason") == "length" and budget < 16384:
        return openrouter_chat(model, messages, key, timeout, budget * 2)
    return strip_reasoning(content)


def strip_reasoning(text):
    text = str(text or "")
    text = re.sub(r"<\s*(think|thinking|reasoning)\s*>.*?<\s*/\s*\1\s*>", " ", text, flags=re.S | re.I)
    return re.sub(r"```[a-z]*", "", text).strip()


def clamp(paragraphs, limit):
    kept, count = [], 0
    for paragraph in paragraphs:
        piece, used = [], 0
        for sentence in re.split(r"(?<=[.!?])\s+", paragraph):
            size = words(sentence)
            if count + used + size > limit:
                break
            piece.append(sentence)
            used += size
        if piece:
            kept.append(" ".join(piece).strip())
            count += used
        if count >= limit:
            break
    return kept, count


def parse_piece(text):
    blob = None
    match = re.search(r"\{.*\}", text, re.S)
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
        dek = clean_text(blob.get("dek"))
        pull = clean_text(blob.get("pull"))
        raw_body = blob.get("body")
        if isinstance(raw_body, list):
            paragraphs = [clean_text(part) for part in raw_body]
        else:
            paragraphs = [clean_text(part) for part in str(raw_body or "").split("\n\n")]
    else:
        blocks = [clean_text(block) for block in re.split(r"\n\s*\n", text) if clean_text(block)]
        headline = re.sub(r"^[#*\s]+|[#*\s]+$", "", blocks[0]) if blocks else ""
        paragraphs = blocks[1:]

    paragraphs = [part for part in paragraphs if part]
    if not paragraphs:
        return None

    if len(paragraphs) == 1 and words(paragraphs[0]) > 120:
        sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", paragraphs[0])]
        chunks, current = [], ""
        for sentence in sentences:
            if words(current + " " + sentence) > 65:
                chunks.append(current.strip())
                current = sentence
            else:
                current = (current + " " + sentence).strip()
        if current:
            chunks.append(current)
        paragraphs = chunks

    paragraphs, total = clamp(paragraphs, MAX_WORDS)
    return {
        "headline": headline[:120] or "Today's edition",
        "dek": dek[:220],
        "pull": pull[:200],
        "body": paragraphs,
        "words": total,
    }


def build_messages(topic_key, items):
    topic = TOPICS[topic_key]
    now = datetime.now()
    stamp = "%s, %d %s %d" % (now.strftime("%A"), now.day, now.strftime("%B"), now.year)
    lines = []
    for index, item in enumerate(items, 1):
        when = " (%s)" % item["published"] if item["published"] else ""
        lines.append("%d. [%s%s] %s" % (index, item["source"], when, item["title"]))

    prompt = """Today is %s.

Topic: %s

What to write:
%s

Headlines from the past three days. These are your only source for what happened:
%s

Return JSON only, in this shape:
{
  "headline": "at most nine words, no puns, no question mark",
  "dek": "one sentence of at most 22 words that earns the next paragraph",
  "pull": "one short sentence from the piece that could stand alone",
  "body": ["paragraph", "paragraph", "paragraph"]
}

The body must be five or six paragraphs of 80 to 100 words each, and between 470 and 540 words in total. Count the words as you write: a piece that stops at 380 words is too short for this desk. Never exceed %d words.""" % (
        stamp, topic["name"], topic["brief"], "\n".join(lines), MAX_WORDS)

    return [
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": prompt},
    ]


def write_edition(topic_key, model, preferred_key=None):
    items = collect(topic_key)
    if not items:
        raise MagazineError(
            "No headlines came back for this desk just now. Try again in a minute.",
            504, "no-headlines")

    keys = [entry for entry in key_candidates(preferred_key) if key_shape(entry["value"]) == "ok"]
    if not keys:
        raise no_key_error()

    # An account whose daily free requests are gone stays out of the way until
    # the quota resets, so a later desk does not spend a minute on dead keys.
    now = time.time()
    fresh = [entry for entry in keys if KEY_QUOTA.get(entry["value"], 0) <= now]
    if not fresh:
        raise MagazineError(daily_limit_message(), 429, "daily-limit")
    keys = fresh

    failures = []
    for candidate_model in [model] + [m for m in FALLBACK_MODELS if m != model]:
        day_blocked = 0
        for entry in keys:
            try:
                text = openrouter_chat(candidate_model, build_messages(topic_key, items), entry["value"])
            except MagazineError as error:
                failures.append(error)
                if error.code == "daily-limit":
                    # The quota is per account, not per key. Keys from other
                    # accounts still have theirs, so try the next key, and keep
                    # this one out of the way until the quota resets.
                    day_blocked += 1
                    KEY_QUOTA[entry["value"]] = quota_reset_at()
                    continue
                if error.code in ("key-refused", "rate-limit", "no-credit", "blocked"):
                    continue          # next key, then next model
                break                 # network or upstream trouble: next model
            piece = parse_piece(text)
            if piece and words(" ".join(piece["body"])) >= 120:
                piece["sources"] = [{
                    "title": item["title"],
                    "source": item["source"],
                    "url": item["url"],
                    "published": item["published"],
                } for item in items[:8]]
                piece["model"] = candidate_model
                piece["key"] = entry["id"]
                piece["topic"] = topic_key
                piece["at"] = int(time.time())
                return piece
            failures.append(MagazineError(
                "The model sent back something unusable. Try again.", 502, "unusable"))

        if day_blocked == len(keys):
            break                     # every account is out of free requests

    if not failures:
        raise MagazineError("Could not write the piece right now.", 502)
    priority = ["no-key", "key-shape", "key-refused", "no-credit", "daily-limit",
                "rate-limit", "unusable", "upstream", "network", "timeout", "blocked"]
    failures.sort(key=lambda item: priority.index(item.code) if item.code in priority else 99)
    raise failures[0]


# --------------------------------------------------------------------------
# cache
# --------------------------------------------------------------------------

CACHE = {}
CACHE_LOCK = threading.Lock()
CACHE_DIR = ROOT / ".cache"


def cache_key(topic_key, model):
    return (topic_key, model, datetime.now().strftime("%Y-%m-%d"))


def cache_file():
    return CACHE_DIR / ("magazine-%s.json" % datetime.now().strftime("%Y-%m-%d"))


def cache_file_read():
    try:
        data = json.loads(cache_file().read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def cached_edition(topic_key, model):
    """Today's edition, priced at zero requests. Kept on disk so a restart or a
    fresh browser still gets it in 0ms."""
    stamp = "|".join(cache_key(topic_key, model))
    with CACHE_LOCK:
        ready = CACHE.get(stamp)
    if ready:
        return ready
    piece = cache_file_read().get(stamp)
    if piece and piece.get("body"):
        with CACHE_LOCK:
            CACHE[stamp] = piece
        return piece
    return None


def store_edition(topic_key, model, piece):
    stamp = "|".join(cache_key(topic_key, model))
    with CACHE_LOCK:
        CACHE[stamp] = piece
    try:
        CACHE_DIR.mkdir(exist_ok=True)
        today = datetime.now().strftime("%Y-%m-%d")
        data = {name: value for name, value in cache_file_read().items() if name.endswith(today)}
        data[stamp] = piece
        temp = cache_file().with_suffix(".tmp")
        temp.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
        temp.replace(cache_file())
    except OSError:
        pass  # the in-memory copy still serves this session


# --------------------------------------------------------------------------
# models
# --------------------------------------------------------------------------

MODELS = {"at": 0.0, "items": []}


def free_models():
    if MODELS["items"] and time.time() - MODELS["at"] < 3600:
        return MODELS["items"]
    try:
        data = json.loads(http_get(OPENROUTER + "/models", timeout=20).decode("utf-8", "replace"))
        catalogue = data.get("data") or []
    except Exception:
        return MODELS["items"] or [{"id": DEFAULT_MODEL, "name": "Nemotron 3 Ultra (free)"}]

    items = []
    for model in catalogue:
        slug = model.get("id") or ""
        if not slug.endswith(":free"):
            continue
        output = (model.get("architecture") or {}).get("output_modalities") or ["text"]
        if "text" not in output:
            continue
        items.append({
            "id": slug,
            "name": model.get("name") or slug,
            "context": model.get("context_length") or 0,
        })
    items.sort(key=lambda item: (0 if item["id"] == DEFAULT_MODEL else 1, -item["context"]))
    if items:
        MODELS.update({"at": time.time(), "items": items})
    return items


# --------------------------------------------------------------------------
# http
# --------------------------------------------------------------------------

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt, *args):
        sys.stderr.write("%s %s\n" % (self.log_date_time_string(), fmt % args))

    def send_json(self, payload, status=200):
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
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

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path

        if path == "/api/config":
            self.send_json({
                "keys": public_keys(),
                "default": DEFAULT_MODEL,
                "models": free_models(),
            })
            return

        if path == "/api/keycheck":
            wanted = (urllib.parse.parse_qs(parsed.query).get("key") or [""])[0]
            entry = next(
                (item for item in key_entries() if item["id"] == wanted),
                key_entries()[0],
            )
            self.send_json({"id": entry["id"], "state": check_key(entry)})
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
        if path != "/api/magazine":
            self.send_json({"error": "Unknown endpoint."}, 404)
            return
        try:
            length = int(self.headers.get("Content-Length") or 0)
            body = json.loads(self.rfile.read(length).decode("utf-8", "replace") or "{}")
        except Exception:
            self.send_json({"error": "Bad request.", "code": "bad-request"}, 400)
            return

        topic_key = str(body.get("topic") or "")
        if topic_key not in TOPICS:
            self.send_json({"error": "Unknown desk.", "code": "bad-request"}, 400)
            return

        model = str(body.get("model") or DEFAULT_MODEL)
        if not model.endswith(":free"):
            model = DEFAULT_MODEL
        selected_key = str(body.get("key") or "")

        if not body.get("force"):
            ready = cached_edition(topic_key, model)
            if ready:
                self.send_json(dict(ready, cached=True))
                return

        try:
            piece = write_edition(topic_key, model, selected_key)
        except MagazineError as error:
            self.send_json({"error": error.message, "code": error.code}, error.status)
            return
        except Exception as error:  # noqa: BLE001 - keep the page alive
            self.send_json({"error": "Unexpected error: %s" % error, "code": "server"}, 500)
            return

        store_edition(topic_key, model, piece)
        self.send_json(piece)


def main():
    port = 5173
    args = sys.argv[1:]
    if "--port" in args:
        try:
            port = int(args[args.index("--port") + 1])
        except (IndexError, ValueError):
            port = 5173

    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    server.daemon_threads = True
    print("IELTS + Magazine  ->  http://127.0.0.1:%d" % port)
    states = [entry["state"] for entry in public_keys()]
    print("Keys: %d slot(s) with a value, %d shaped like sk-or-v1-"
          % (sum(1 for state in states if state != "missing"), sum(1 for state in states if state == "ok")))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")


if __name__ == "__main__":
    main()
