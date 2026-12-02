# IELTS

Personal IELTS study notes: pattern guides, Writing Task 1/2/3, Speaking, Vocabulary —
plus a **Magazine** of seven desks (Philosophy, Psychology, Stoicism, Finance,
Geopolitics, Tech, Cyber) that reads the day's wires in full and writes one 500–550 word
edition per desk.

## The static part

Everything except the Magazine is plain HTML/CSS/JS in `index.html`, `logic/` and `style/`.
Open `index.html` in a browser, or serve the folder with any static server, and it works.

## The Magazine — how it works

The Magazine is **not** a static page. Each edition is written by a model, and the model call
must not happen in the browser (that would expose the API key), so a small Python server sits
in front of it:

```
python server.py          # http://127.0.0.1:5173
```

It does four things on demand:

1. **Gathers full context.** For the desk you click, it pulls that desk's RSS feeds plus
   Google News searches, then fetches every promising story and extracts the *article body*
   (trafilatura, with BeautifulSoup as a fallback). It keeps 4–6 full stories per desk,
   roughly 3,000–4,000 words of real prose — never RSS titles or UI chrome.
2. **Writes once.** It sends that material to OpenRouter (primary
   `nvidia/nemotron-3-ultra:free`, with `openrouter/free` as the fallback), asking for one
   argument at 520–540 words in five or six paragraphs.
3. **Locks the length.** The server counts words with `len(text.split())`. A draft under 500
   or over 550 is revised once or twice; an overlong draft is trimmed at a sentence boundary
   first. Nothing is served outside 500–550 words.
4. **Caches the day.** The finished piece is written to `cache/YYYY-MM-DD_<desk>.json`, so the
   same edition is served instantly for the rest of the day.

Opening the Magazine section costs **zero model calls**. An edition is written only when you
click a desk (or the Regenerate button), and a cached edition for today is served from disk in
milliseconds. The Finance desk also embeds a live market snapshot (indices, USD, Brent, gold)
fetched from Yahoo Finance when the edition is generated.

### Keys

Put one OpenRouter key per line in `.env` beside `server.py` (copy `.env.example`). Any of
these names work, and more keys simply mean more daily free allowance is pooled:

```
OPENROUTER_KEY_1=sk-or-v1-...
OPENROUTER_KEY_2=sk-or-v1-...
OPENROUTER_KEY_3=sk-or-v1-...
```

Keys are read only by `server.py`. `.env` is git-ignored and must never be committed.
Free accounts need "Free model training" enabled at <https://openrouter.ai/settings/privacy>
for the free NVIDIA endpoint; accounts without it still work through `openrouter/free`.

## Why the Magazine cannot run on GitHub itself

GitHub Pages serves static files only — no Python, no server-side code, no secret keys. A
pushed copy of this repository therefore hosts the source and the practice notes, but the
Magazine needs `python server.py` running on your machine. Opened from a static host, the
Magazine tab says so plainly instead of failing silently: *"The magazine server is not
running. Start it with python server.py and reload."*

To get a public Magazine you would need a host that runs Python and keeps the keys as server
secrets (a small VPS, Render, Railway, Fly.io). Serving pre-written editions statically is
possible, but only as a read-only archive of past days — it cannot write today's edition.

## Requirements

- Python 3.9+ (developed on 3.13)
- `pip install -r requirements.txt` (`trafilatura`, `beautifulsoup4`)
- Internet access for the feeds and OpenRouter

Timings on a free account: a new edition takes roughly 20–75 seconds; cached editions load in
under a second. Typical failure messages and what they mean are in the server's responses
(daily limit, privacy setting, rate limit).
