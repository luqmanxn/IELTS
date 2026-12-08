# IELTS

Personal IELTS study notes: pattern guides, Writing Task 1/2/3, Speaking, Vocabulary —
plus a **Magazine** of seven desks (Philosophy, Psychology, Stoicism, Finance,
Geopolitics, Tech, Cyber) that reads the day's wires in full and writes one 500–550 word
edition per desk.

The notes work as plain files. The Magazine needs Python to write an edition, because the
model call must not happen in the browser. That is the only difference: `server.py` serves
the same pages *and* writes editions behind `/api/magazine`.

## The static part

Everything except the Magazine is plain HTML/CSS/JS in `index.html`, `logic/` and `style/`.
Open `index.html` in a browser, or serve the folder with any static server, and it works —
on GitHub Pages too.

## The Magazine — how it works

```sh
python server.py          # http://127.0.0.1:5173
```

It does six things on demand:

1. **Gathers full context.** For the desk you click, it pulls that desk's RSS feeds plus
   Google News searches, then fetches every promising story and extracts the *article body*
   (trafilatura, with BeautifulSoup as a fallback). It keeps 4–6 full stories per desk,
   roughly 3,000–4,000 words of real prose — never RSS titles or UI chrome.
   Geopolitics, Tech, Cyber and Finance are **live** desks: any item dated more than 72 hours
   ago is dropped, and every story keeps its publication date into the dossier. Philosophy,
   Psychology and Stoicism are **research** desks: they may read work that is years old, and
   the brief tells the writer to date it rather than pass it off as news.
2. **Writes once.** It sends that material to OpenRouter (primary
   `nvidia/nemotron-3-ultra:free`, with `openrouter/free` as the fallback), asking for one
   argument at 520–540 words in five or six paragraphs, with a thesis, the strongest
   objection and at least three concrete particulars.
3. **Locks the length.** The server counts words with `len(text.split())`. A draft under 500
   words is revised; an overlong draft is trimmed at a sentence boundary. Nothing is served
   outside 500–550 words.
4. **Checks the quality.** One more pass audits the headline and dek, banned phrases,
   paragraph shape and the pull quote, and compares every percentage, money amount and large
   count against the dossier. Figures the material does not support send the draft back. A
   pull quote that is not a sentence of the piece is replaced with one.
5. **Caches the day.** The finished piece is written to `cache/YYYY-MM-DD_<desk>.json`, so the
   same edition is served instantly for the rest of the day. Only pieces written under the
   current rules are served; an older cache entry is regenerated.
6. **Guards the quota.** One writer per desk: two clicks at once wait for each other, and the
   second one gets the edition the first one wrote. Requests for private files (`.env`,
   `server.py`, `cache/`) answer 404, and folders are never listed.

Opening the Magazine section costs **zero model calls**. An edition is written only when you
click a desk (or the Regenerate button), and a cached edition for today is served from disk in
milliseconds. The Finance desk also embeds a live market snapshot (indices, USD, Brent, gold)
fetched from Yahoo Finance when the edition is generated.

## Deploy the Magazine publicly

The Magazine needs Python and the keys, so it runs on a host that runs code. `render.yaml`
describes the service, so Render asks for the keys once and keeps them as **server secrets**.
Vercel works too, through the two Python functions in `api/` — see **On Vercel instead** at the
end of this section. Nothing shown on the page ever contains a key.

### 1. Push this repository

```sh
git push origin main
```

### 2. Create the service on Render

Dashboard → **New → Blueprint** → choose this repository → **Apply**. Render reads
`render.yaml`: Python runtime, `pip install -r requirements.txt`, `python server.py`, free
plan, health check `/api/config`.

`Procfile` (`web: python server.py`) covers Railway and other Heroku-style hosts. Any host
that runs `python server.py` with `PORT` in the environment works: `server.py` then answers on
`0.0.0.0:$PORT`.

### 3. Supply the keys as secrets

When the blueprint asks, paste your keys into `OPENROUTER_KEY_1`, `OPENROUTER_KEY_2`,
`OPENROUTER_KEY_3`. They are stored as secret environment variables on the host; `render.yaml`
only marks them `sync: false`, so no key is ever in the repository.

`ALLOWED_ORIGIN` is optional. Leave it blank to allow any origin, or set the one origin that
may call the API (for example `https://luqmanxn.github.io`).

Never put a key in `render.yaml`, `index.html`, `logic/`, or a committed `.env`. The host's
dashboard is the only place a key should live in production.

### 4. Open the public address

Open `https://<name>.onrender.com/` — the server serves the whole site, so the Magazine works
there from any device, phone included, with no meta tag needed. Check that
`/api/config` lists your keys with `"state": "ok"`.

Render's free plan sleeps after about 15 minutes idle, so the first request after a nap can
take up to a minute. The cache is on that instance's temporary disk, so a desk may be rewritten
once after a restart.

### 5. Make the GitHub Pages address work too

The Pages copy is static and lives on another origin, so it cannot find the server by itself.
Put the host's address in `index.html`:

```html
<meta name="magazine-api" content="https://<name>.onrender.com">
```

Push, and Pages redeploys in about a minute. The Magazine on
`https://luqmanxn.github.io/IELTS/` then calls the host (the server allows that origin), and
the note pages keep working as before. Leave the tag empty when `server.py` serves the page
itself. Keys never go in the page — only the host reads them.

### On Vercel instead

Vercel cannot run `python server.py` as a long-lived process. Instead the JSON routes live
in `api/` and Vercel runs each file as a function: `api/config.py` answers `/api/config`,
`api/magazine.py` answers `/api/magazine` and `api/review.py` answers `/api/review`. They
call the same functions in `server.py`, and the rest of the site is served as static files
from the same deployment.

1. Vercel → **Add New → Project** → import this repository. Framework preset **Other**, no
   build command, no output directory.
2. **Environment Variables** → add `OPENROUTER_KEY_1`, `OPENROUTER_KEY_2`, `OPENROUTER_KEY_3`
   (more are read too; any `OPENROUTER_KEY*` name works). Leave `ALLOWED_ORIGIN` unset.
3. **Deploy**. `https://<project>.vercel.app/` then serves the whole site, and the Magazine
   works there from any device with no meta tag, because page and API share an origin.

4. **Storage** (recommended) → create a free **Upstash Redis** database, or paste an
   existing one's REST credentials. Vercel injects `KV_REST_API_URL` and
   `KV_REST_API_TOKEN`; `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are read
   too. With them, one edition is shared by every device for 24 hours: a desk is written once,
   and every other device reads the same piece with no model call until it expires.

`vercel.json` raises the functions to Vercel's 300-second Hobby limit: a fresh edition takes
20–75 seconds, so the shorter default would cut it off. A function's temporary disk is its own,
so without the shared store after a cold start a desk may be written again. With it,
`/api/config` reports `"shared": true` and the edition outlives the instance.

The GitHub Pages copy is still static, so it needs the meta tag described in step 5 with the
Vercel address instead of the Render one.

## The examiner (writing desk)

Under the writing box there is **Ask the examiner**. It is offered only while the answer is
over 150 words and under 340. Pressing it sends the answer to `/api/review`, where one model
call marks it against the four criteria (bands and comments quoting the answer), gives a
verdict, and returns the same answer rewritten as a model answer of 150–339 words. The
server enforces the same word window, so nothing else can spend that call.

## Fresh clone check

A fresh clone has no `.env` and no cache. This is the whole check, and it is what I ran:

```sh
git clone https://github.com/luqmanxn/IELTS.git ielts-check
cd ielts-check

python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt   # Windows
# .venv/bin/python -m pip install -r requirements.txt     # macOS, Linux

cp .env.example .env        # then add at least one key per line
.venv/Scripts/python server.py                            # Windows
# .venv/bin/python server.py                              # macOS, Linux
```

Open <http://127.0.0.1:5173>, go to **Magazine**, click a desk. The first edition takes
roughly 20–75 seconds; today's cached editions open in under a second. Then check:

- `http://127.0.0.1:5173/api/config` lists the keys it found.
- `http://127.0.0.1:5173/.env` answers **404** — the keys are not downloadable.

Opening the Magazine section alone writes nothing; an edition appears only after a desk click.

## Why GitHub Pages alone cannot run the Magazine

GitHub Pages serves static files only — no Python, no server-side code, no secret keys. A
pushed copy therefore always hosts the source and the practice notes, and the Magazine as soon
as a Python host is deployed and named in the `magazine-api` meta tag. Without that tag, the
Magazine says so plainly instead of failing silently, and it never asks a browser for a key.

## Keys

Put one OpenRouter key per line in `.env` beside `server.py` (copy `.env.example`). Any of
these names work, and more keys simply mean more daily free allowance is pooled:

```
OPENROUTER_KEY_1=sk-or-v1-...
OPENROUTER_KEY_2=sk-or-v1-...
OPENROUTER_KEY_3=sk-or-v1-...
```

Older names (`OPENROUTER_API_KEY`, `OPENROUTER_API_KEY_2`, …) are still read. Keys are read
only by `server.py`, or come from the host's environment. `.env` is git-ignored and must never
be committed. Free accounts need “Free model training” enabled at
<https://openrouter.ai/settings/privacy> for the free NVIDIA endpoint; accounts without it still
work through `openrouter/free`.

## Requirements

- Python 3.9+ (developed on 3.13)
- `pip install -r requirements.txt` (`trafilatura`, `beautifulsoup4`)
- Internet access for the feeds and OpenRouter

Timings on a free account: a new edition takes roughly 20–75 seconds; cached editions load in
under a second. Typical failure messages and what they mean are in the server's responses
(daily limit, privacy setting, rate limit).
