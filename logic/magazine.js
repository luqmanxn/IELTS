/* IELTS — Magazine. Seven desks. Each one reads today's wires in full, then writes itself. */
(function (IELTS) {
  const STORE = "mz-v6";
  const TIMEOUT_MS = 300000;
  const LIFE_MS = 24 * 60 * 60 * 1000;   /* one edition lives for 24 hours */

  /* A GitHub Pages copy cannot run Python, so index.html names the Magazine's
     server in <meta name="magazine-api"> and that address is used from there.
     Anywhere the page is served with its own /api — a local run of server.py, the
     Vercel deployment — the requests stay same-origin, so the committed address
     never sends localhost or a preview deploy to production. */
  const STATIC_HOST = /(^|\.)github\.io$/i.test(location.hostname);

  const API = (function () {
    if (!STATIC_HOST) return "";
    const meta = document.querySelector('meta[name="magazine-api"]');
    const base = meta ? String(meta.getAttribute("content") || "").trim() : "";
    if (!base) return "";
    return (/^https?:\/\//i.test(base) ? base : "https://" + base).replace(/\/+$/, "");
  })();

  /* Live desks read dated wires: nothing older than 72 hours reaches the writer.
     The three research desks may draw on work that is years old, and are asked
     to date it. The badge in the kicker tells the reader which one they are in. */
  const TOPICS = [
    { id: "philosophy", name: "Philosophy", icon: "🏛", kind: "Research", blurb: "One idea, argued to the end, from the oldest questions we have." },
    { id: "psychology", name: "Psychology", icon: "🧠", kind: "Research", blurb: "One finding, and what it says about how we decide." },
    { id: "stoicism", name: "Stoicism", icon: "🪨", kind: "Research", blurb: "One old principle, held up to a new week." },
    { id: "finance", name: "Finance", icon: "💹", kind: "Live", blurb: "The market move that matters, with the numbers." },
    { id: "geopolitics", name: "Geopolitics", icon: "🌍", kind: "Live", blurb: "Today's world, and how the pieces fit together." },
    { id: "tech", name: "Tech", icon: "💻", kind: "Live", blurb: "The shift that matters this week, and who pays for it." },
    { id: "cyber", name: "Cyber", icon: "🛡", kind: "Live", blurb: "The live threat, and who is really exposed." }
  ];

  const byId = {};
  TOPICS.forEach(function (topic) { byId[topic.id] = topic; });

  const jobs = {};
  TOPICS.forEach(function (topic) {
    jobs[topic.id] = { state: "idle", promise: null, piece: null, error: null };
  });

  let config = null;
  let configPromise = null;
  let wanted = null;      /* a desk the reader just clicked in the sidebar */

  /* ---------- small helpers ---------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>\"]/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[character];
    });
  }

  function dayLabel() {
    try {
      return new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
    } catch (error) {
      return new Date().toDateString();
    }
  }

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (error) { return null; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) {}
  }

  /* The copy kept in this browser is only a head start. It is not keyed by the
     calendar day, because that would expire it at midnight instead of 24 hours
     after it was written, and it never decides whether the server is asked. */
  function mirrorKey(topic) {
    return STORE + ":" + topic;
  }

  function stillFresh(piece) {
    const at = Number(piece && piece.at);
    if (!at) return false;
    const age = Date.now() - at * 1000;
    return age > -600000 && age < LIFE_MS;
  }

  function localPiece(topic) {
    const piece = read(mirrorKey(topic));
    if (!piece || !piece.body || !piece.body.length) return null;
    /* Only the current form: the whole piece, headline and body, 270–300 words. */
    const words = (String(piece.headline || "").trim() + " " + piece.body.join(" "))
      .split(/\s+/).filter(Boolean).length;
    if (piece.v !== 6 || words < 270 || words > 300) {
      try { localStorage.removeItem(mirrorKey(topic)); } catch (error) {}
      return null;
    }
    if (!stillFresh(piece)) {
      try { localStorage.removeItem(mirrorKey(topic)); } catch (error) {}
      return null;
    }
    return piece;
  }

  /* ---------- page ---------- */

  function page(topic) {
    return '<h2 class="mz-title">' + topic.name + '</h2>' +
      '<p class="lead mz-lead">' + topic.blurb + '</p>' +
      '<div class="mz" data-topic="' + topic.id + '">' +
        '<div class="mz-bar">' +
          '<span class="mz-day">' + dayLabel() + '</span>' +
          '<span class="mz-tools">' +
            '<button class="mz-new" type="button">Write it</button>' +
          '</span>' +
        '</div>' +
        '<div class="mz-status" role="status" aria-live="polite"></div>' +
        '<div class="mz-body"></div>' +
      '</div>';
  }

  /* ---------- article ---------- */

  function safeUrl(url) {
    return /^https?:\/\//i.test(String(url || "")) ? esc(url) : "";
  }

  function articleHtml(piece) {
    const pull = piece.pull ? '<p class="mz-pull">' + esc(piece.pull) + '</p>' : "";
    const body = (piece.body || []).map(function (paragraph, index) {
      const out = '<p class="mz-para">' + esc(paragraph) + '</p>';
      return index === 1 ? out + pull : out;
    }).join("");

    /* A short list of what was read, and nothing else: no word count, no model
       name, no key number, no "saved" line. Those belong in the server log. */
    const sources = (piece.sources || []).map(function (item) {
      const href = safeUrl(item.url);
      const label = href
        ? '<a href="' + href + '" target="_blank" rel="noopener">' + esc(item.title) + "</a>"
        : esc(item.title);
      const meta = [item.source, item.published].filter(Boolean).map(esc).join(" · ");
      return "<li>" + label + (meta ? '<span class="mz-meta">' + meta + "</span>" : "") + "</li>";
    }).join("");

    /* The five or six pieces the writer read, not all of which it used. The
       heading says so, rather than promising citations it cannot stand behind. */
    const head = sources
      ? '<div class="mz-src"><h4>Read for this piece</h4><ul>' + sources + "</ul></div>"
      : "";

    const note = piece.note ? '<p class="mz-note">' + esc(piece.note) + "</p>" : "";

    /* The real lead picture of the main source, under the standfirst. It is
       never a generated image: each edition shows its own source's picture,
       with the source named below it. */
    const altText = piece.image && (piece.image.alt || "").trim()
      ? piece.image.alt.trim()
      : "Lead image" + (piece.image && piece.image.source
          ? " from " + piece.image.source : "");
    const credit = piece.image && piece.image.source
      ? "Photo: " + piece.image.source
      : "";
    const imageUrl = piece.image && safeUrl(piece.image.url);
    const image = imageUrl
      ? '<figure class="mz-art">' +
          '<img src="' + imageUrl + '" alt="' + esc(altText) +
          '" loading="lazy" referrerpolicy="no-referrer"' +
          ' onerror="this.closest(\'figure\').remove()">' +
          (credit ? '<figcaption><span class="mz-art-src">' +
            esc(credit) + "</span></figcaption>" : "") +
          "</figure>"
      : "";

    /* Word count, caching, model and key stay in the markup for checks, never
       on the page. */
    const data = '<div class="mz-data" hidden' +
      ' data-words="' + Number(piece.words || 0) + '"' +
      ' data-cached="' + (piece.cached ? "1" : "0") + '"' +
      (piece.model ? ' data-model="' + esc(piece.model) + '"' : "") +
      (piece.key ? ' data-key="' + esc(piece.key) + '"' : "") +
      (piece.source_words ? ' data-source-words="' + Number(piece.source_words) + '"' : "") +
      "></div>";

    const desk = byId[piece.topic];
    return '<article class="mz-article" lang="en">' +
      '<p class="mz-kicker">' + esc(desk ? desk.name : "") +
      (desk ? " · " + esc(desk.kind) : "") +
      " · " + dayLabel() + "</p>" +
      '<h3 class="mz-head">' + esc(piece.headline) + "</h3>" +
      (piece.dek ? '<p class="mz-dek">' + esc(piece.dek) + "</p>" : "") +
      image +
      '<div class="mz-text">' + body + "</div>" +
      note + head + data + "</article>";
  }

  /* ---------- drawing ---------- */

  function onMagazine() {
    const pill = document.querySelector("#pills .pill.active");
    return !!pill && pill.getAttribute("data-section") === "magazine";
  }

  function dots() {
    const items = document.querySelectorAll("#sideItems .side-item");
    if (!onMagazine()) {
      Array.prototype.forEach.call(items, function (button) { button.removeAttribute("data-mz"); });
      return;
    }
    Array.prototype.forEach.call(items, function (button, index) {
      const topic = TOPICS[index];
      if (!topic) return;
      const job = jobs[topic.id];
      const state = job.state === "ready" ? "ready" : job.state === "loading" ? "busy" :
        job.state === "error" ? "error" : "waiting";
      button.setAttribute("data-mz", state);
    });
  }

  function paintRoot(root) {
    const topic = root.getAttribute("data-topic");
    const job = jobs[topic];
    const status = root.querySelector(".mz-status");
    const body = root.querySelector(".mz-body");
    const button = root.querySelector(".mz-new");
    if (!job || !status || !body) return;

    root.classList.toggle("is-busy", job.state === "loading");

    if (button) {
      button.disabled = job.state === "loading";
      button.textContent = job.state === "loading" ? "Writing" :
        job.state === "ready" ? "Regenerate" : "Write it";
    }

    if (job.state === "ready" && job.piece) {
      status.className = "mz-status";
      status.innerHTML = "";
      body.innerHTML = articleHtml(job.piece);
      return;
    }

    if (job.state === "loading") {
      status.className = "mz-status is-loading";
      status.innerHTML = '<span class="mz-dot" aria-hidden="true"></span>' +
        "Reading six full articles, then writing. A minute, maybe two.";
      return;
    }

    if (job.state === "error" && job.error) {
      status.className = "mz-status is-error";
      status.innerHTML = "<b>It could not write.</b> " + esc(job.error.text) +
        ' <button class="mz-retry" type="button">Try again</button>';
      return;
    }

    status.className = "mz-status is-queue";
    status.innerHTML = "Nothing written for today yet. Press <b>Write it</b>: it reads the day's wires in full first.";
  }

  function paint(topic) {
    dots();
    Array.prototype.forEach.call(document.querySelectorAll("#detail .mz"), function (root) {
      if (!topic || root.getAttribute("data-topic") === topic) paintRoot(root);
    });
  }

  /* ---------- asking the server ---------- */

  function loadConfig() {
    if (configPromise) return configPromise;
    configPromise = fetch(API + "/api/config", { headers: { Accept: "application/json" } })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data && Array.isArray(data.keys)) config = data;
        return config;
      })
      .catch(function () { return null; });
    return configPromise;
  }

  /* Today's saved edition, if there is one. This is a disk read on our own
     server: it never calls a model. */
  function peek(topic) {
    return fetch(API + "/api/magazine?topic=" + encodeURIComponent(topic), { headers: { Accept: "application/json" } })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (!data || !data.piece) return null;
        write(mirrorKey(topic), data.piece);
        return data.piece;
      })
      .catch(function () { return null; });
  }

  /* Writing always goes through the server, so the piece lands in the shared
     store every device reads. force=false gets the stored edition back without a
     model call; force=true (the Regenerate button) writes a new one over it. */
  function ensure(topic, force) {
    const job = jobs[topic];
    if (job.state === "loading" && job.promise) return job.promise;

    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
    job.state = "loading";
    job.error = null;
    job.controller = controller;
    paint(topic);

    job.promise = fetch(API + "/api/magazine", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ topic: topic, force: !!force }),
      signal: controller.signal
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        if (!response.ok) {
          const failure = new Error(data.error || ("The server returned " + response.status + "."));
          failure.code = data.code || "error";
          throw failure;
        }
        return data;
      });
    }).then(function (piece) {
      write(mirrorKey(topic), piece);
      job.state = "ready";
      job.piece = piece;
      job.error = null;
      paint(topic);
      return piece;
    }).catch(function (error) {
      job.error = (error && error.name === "AbortError")
        ? { code: "timeout", text: "It took longer than five minutes, so it was stopped." }
        : { code: (error && error.code) || "error", text: (error && error.message) || "Something went wrong." };
      job.state = "error";
      paint(topic);
      return null;
    }).then(function (value) {
      clearTimeout(timer);
      job.promise = null;
      return value;
    });

    return job.promise;
  }

  /* ---------- boot ---------- */

  function render(root) {
    const topic = root.getAttribute("data-topic");
    const job = jobs[topic];
    if (!job) return;
    wire(root);

    // Already in memory: draw it and spend nothing.
    if (job.state === "ready" || job.state === "loading" || job.state === "error") {
      paintRoot(root);
      return;
    }

    // This browser's copy is drawn immediately, if it is under 24 hours old...
    const local = localPiece(topic);
    if (local) {
      job.state = "ready";
      job.piece = local;
      paint(topic);
    }

    const autoRun = wanted && wanted.id === topic && Date.now() - wanted.at < 2000;
    wanted = null;

    // ...and the server is asked anyway: it holds the edition every device sees.
    // Opening the magazine itself still costs zero model calls.
    peek(topic).then(function (piece) {
      if (piece) {
        job.state = "ready";
        job.piece = piece;
        paint(topic);
        return;                          // the shared 24-hour edition: no model call
      }
      if (job.state === "ready") return;  // server has nothing newer; keep the local copy
      if (autoRun) {
        ensure(topic, false);
        return;
      }
      paint(topic);
    });
  }

  function wire(root) {
    if (root.getAttribute("data-ready") === "1") return;
    root.setAttribute("data-ready", "1");
    const topic = root.getAttribute("data-topic");

    const button = root.querySelector(".mz-new");
    if (button) {
      button.addEventListener("click", function () {
        const job = jobs[topic];
        if (job.state === "loading") return;
        ensure(topic, !!job.piece);      // a finished piece means "Regenerate"
      });
    }

    root.addEventListener("click", function (event) {
      if (!event.target.closest(".mz-retry")) return;
      if (jobs[topic].state === "loading") return;
      ensure(topic, true);
    });
  }

  function init() {
    const root = document.querySelector("#detail .mz");
    if (!root) { dots(); return; }
    const topic = root.getAttribute("data-topic");

    if (!config) {
      const box = root.querySelector(".mz-status");
      if (box) {
        box.className = "mz-status is-loading";
        box.innerHTML = '<span class="mz-dot" aria-hidden="true"></span>Checking the desk.';
      }
      loadConfig().then(function (data) {
        if (!data) {
          jobs[topic].state = "error";
          let text = "The magazine server is not running. Start it with python server.py and reload.";
          if (API) {
            text = "The magazine server at " + API + " did not answer. It may be waking up; reload in a minute.";
          } else if (STATIC_HOST) {
            text = "This address is a static host with no magazine server named for it. Put the server's address in <meta name=\"magazine-api\"> in index.html, as the README's deploy steps say.";
          }
          jobs[topic].error = { code: "no-server", text: text };
          paint();
          return;
        }
        render(root);
      });
      return;
    }

    render(root);
  }

  /* A click on a desk in the sidebar is the one thing that starts a piece.
     Opening the Magazine section, or reloading the page, does not. */
  document.addEventListener("click", function (event) {
    const button = event.target.closest("#sideItems .side-item");
    if (!button || !onMagazine()) return;
    const topic = TOPICS[Number(button.getAttribute("data-index"))];
    if (topic) wanted = { id: topic.id, at: Date.now() };
  }, true);

  document.addEventListener("click", function (event) {
    if (!event.target.closest("#pills .pill")) return;
    wanted = null;
    setTimeout(dots, 0);
  }, true);

  const detail = document.getElementById("detail");
  const side = document.getElementById("sideItems");
  if (detail) new MutationObserver(function () { init(); }).observe(detail, { childList: true });
  if (side) new MutationObserver(function () { dots(); }).observe(side, { childList: true });

  IELTS.register({
    id: "magazine",
    name: "Magazine",
    label: "Magazine",
    levels: null,
    groups: {
      all: TOPICS.map(function (topic) {
        return { icon: topic.icon, title: topic.name, view: function () { return page(topic); } };
      })
    }
  });
})(window.IELTS);
