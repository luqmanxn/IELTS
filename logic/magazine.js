/* IELTS — Magazine. Seven desks. Each one pulls the day's wires and writes itself. */
(function (IELTS) {
  const STORE = "mz-v2";
  const MODEL_KEY = "mz-model";
  const KEY_KEY = "mz-key";
  const TIMEOUT_MS = 240000;
  const DAY_MS = 24 * 60 * 60 * 1000;

  const TOPICS = [
    { id: "philosophy", name: "Philosophy", icon: "🏛", blurb: "One idea from the day, thought all the way through." },
    { id: "psychology", name: "Psychology", icon: "🧠", blurb: "What people did this week, and what it says about how we decide." },
    { id: "stoicism", name: "Stoicism", icon: "🪨", blurb: "An old lens held up to a new week." },
    { id: "finance", name: "Finance", icon: "💹", blurb: "A sweep of the world's markets, region by region." },
    { id: "geopolitics", name: "Geopolitics", icon: "🌍", blurb: "The world this week, and how the pieces fit together." },
    { id: "tech", name: "Tech", icon: "💻", blurb: "What actually changed, and who pays for it." },
    { id: "cyber", name: "Cyber", icon: "🛡", blurb: "Breaches, hacks and the rules being written around them." }
  ];

  const byId = {};
  TOPICS.forEach(function (topic) { byId[topic.id] = topic; });

  const jobs = {};
  TOPICS.forEach(function (topic) {
    jobs[topic.id] = { state: "idle", promise: null, piece: null, error: null };
  });

  const refused = {};
  let config = null;
  let configPromise = null;
  let checkPromise = null;

  /* ---------- small helpers ---------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"]/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[character];
    });
  }

  function pad(value) { return value < 10 ? "0" + value : String(value); }

  function dayKey() {
    const now = new Date();
    return now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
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

  function cacheKey(topic) { return STORE + ":" + topic + ":" + dayKey(); }

  /* Today's edition, kept for 24 hours. Switching tabs or reloading reads this
     and never touches the API. */
  function saved(topic) {
    const piece = read(cacheKey(topic));
    if (!piece || !piece.body || !piece.body.length) return null;
    if (piece.at && Date.now() - piece.at * 1000 > DAY_MS) return null;
    return piece;
  }

  function chosenModel() { return read(MODEL_KEY) || (config && config.default) || ""; }
  function chosenKeyId() { return read(KEY_KEY) || ""; }

  /* ---------- keys ---------- */

  function keyState(id) {
    if (refused[id]) return "refused";
    const keys = (config && config.keys) || [];
    const entry = keys.filter(function (item) { return item.id === id; })[0];
    return entry ? entry.state : "missing";
  }

  function currentKey() {
    const keys = (config && config.keys) || [];
    if (!keys.length) return null;
    const wanted = chosenKeyId();
    return keys.filter(function (item) { return item.id === wanted; })[0] ||
      keys.filter(function (item) { return keyState(item.id) === "ok"; })[0] ||
      keys[0];
  }

  const KEY_LABEL = {
    missing: "empty",
    "wrong-shape": "wrong shape",
    refused: "refused by OpenRouter",
    unreachable: "OpenRouter unreachable",
    ok: "working"
  };

  const KEY_PROBLEM = {
    missing: {
      code: "no-key",
      text: "No key is set. Open .env beside server.py and paste a key after OPENROUTER_API_KEY= — slots 1 to 10 all work — then reload this page."
    },
    "wrong-shape": {
      code: "key-shape",
      text: "That key is the wrong shape. OpenRouter keys start with sk-or-v1- and run about 73 characters; the value saved in .env does not."
    },
    refused: {
      code: "key-refused",
      text: "OpenRouter refused this key (401). The shape is right, so the key itself is invalid: revoked, mistyped, or from a different service."
    },
    unreachable: {
      code: "network",
      text: "Could not reach OpenRouter to check the key. Check the connection and try again."
    }
  };

  /* What is wrong, using only what we know before spending a request. */
  function keyProblem() {
    const keys = (config && config.keys) || [];
    if (!keys.length) return { code: "no-server", text: "The magazine server did not answer." };

    const filled = keys.filter(function (item) { return keyState(item.id) !== "missing"; });
    if (!filled.length) return KEY_PROBLEM.missing;

    const usable = keys.filter(function (item) { return keyState(item.id) === "ok"; });
    if (usable.length) {
      const picked = currentKey();
      if (picked && keyState(picked.id) === "ok") return null;
      return null;
    }
    if (filled.every(function (item) { return keyState(item.id) === "wrong-shape"; })) return KEY_PROBLEM["wrong-shape"];
    if (filled.some(function (item) { return keyState(item.id) === "refused"; })) return KEY_PROBLEM.refused;
    return KEY_PROBLEM.unreachable;
  }

  function keyLine() {
    const entry = currentKey();
    if (!entry) return "";
    return "Key " + entry.id + " · " + (KEY_LABEL[keyState(entry.id)] || "unknown");
  }

  function verifyKey() {
    const entry = currentKey();
    if (!entry || keyState(entry.id) !== "ok") return Promise.resolve();
    if (checkPromise) return checkPromise;
    checkPromise = fetch("/api/keycheck?key=" + encodeURIComponent(entry.id), { headers: { Accept: "application/json" } })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data && data.state === "refused") refused[entry.id] = true;
        return data && data.state;
      })
      .catch(function () { return null; });
    return checkPromise;
  }

  /* ---------- page ---------- */

  function page(topic) {
    return '<h2>' + topic.name + '</h2>' +
      '<p class="lead">' + topic.blurb + '</p>' +
      '<div class="mz" data-topic="' + topic.id + '">' +
        '<button class="mz-gear" type="button" aria-label="Desk settings" aria-expanded="false" title="Desk settings">&#9881;</button>' +
        '<div class="mz-bar">' +
          '<span class="mz-day">' + dayLabel() + ' <em class="mz-key-line"></em></span>' +
          '<span class="mz-tools">' +
            '<select class="mz-key" aria-label="Which key to spend"></select>' +
            '<select class="mz-model" aria-label="Which model writes this desk"></select>' +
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

    const sources = (piece.sources || []).map(function (item) {
      const href = safeUrl(item.url);
      const label = href
        ? '<a href="' + href + '" target="_blank" rel="noopener">' + esc(item.title) + "</a>"
        : esc(item.title);
      const meta = [item.source, item.published].filter(Boolean).map(esc).join(" · ");
      return "<li>" + label + (meta ? '<span class="mz-meta">' + meta + "</span>" : "") + "</li>";
    }).join("");

    return '<p class="mz-kicker">' + esc(byId[piece.topic] ? byId[piece.topic].name : "") +
      " · " + dayLabel() + "</p>" +
      '<h3 class="mz-head">' + esc(piece.headline) + "</h3>" +
      (piece.dek ? '<p class="mz-dek">' + esc(piece.dek) + "</p>" : "") +
      '<div class="mz-text">' + body + "</div>" +
      (sources ? '<div class="mz-src"><h4>Built from today\'s wires</h4><ul>' + sources + "</ul></div>" : "") +
      '<p class="mz-foot">' + Number(piece.words || 0) + " words · " + esc(piece.model || "") +
      (piece.key ? " · key " + esc(piece.key) : "") +
      (piece.cached ? " · saved from earlier today" : "") + "</p>";
  }

  /* ---------- drawing ---------- */

  function dots() {
    const items = document.querySelectorAll("#sideItems .side-item");
    Array.prototype.forEach.call(items, function (button, index) {
      const topic = TOPICS[index];
      if (!topic) return;
      let state = jobs[topic.id].state;
      if (state === "idle" && saved(topic.id)) state = "ready";   // already saved today
      button.setAttribute("data-mz",
        state === "ready" ? "ready" : state === "loading" ? "busy" : state === "error" ? "error" : "waiting");
    });
  }

  function paintRoot(root) {
    const topic = root.getAttribute("data-topic");
    const job = jobs[topic];
    const status = root.querySelector(".mz-status");
    const body = root.querySelector(".mz-body");
    const button = root.querySelector(".mz-new");
    const line = root.querySelector(".mz-key-line");
    if (!job || !status || !body) return;

    if (line) line.textContent = keyLine() ? "· " + keyLine() : "";
    root.classList.toggle("is-busy", job.state === "loading");

    if (button) {
      button.disabled = job.state === "loading";
      button.textContent = job.state === "loading" ? "Writing" : job.state === "ready" ? "Regenerate" : "Write it";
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
        "Reading the wires and writing. A few seconds.";
      return;
    }

    if (job.state === "error" && job.error) {
      status.className = "mz-status is-error";
      status.innerHTML = "<b>It could not write.</b> " + esc(job.error.text) +
        ' <button class="mz-retry" type="button">Try again</button>';
      return;
    }

    status.className = "mz-status is-queue";
    status.innerHTML = "Nothing written yet today. It writes the moment this desk opens.";
  }

  function paintViews(topic) {
    const roots = document.querySelectorAll("#detail .mz");
    Array.prototype.forEach.call(roots, function (root) {
      if (!topic || root.getAttribute("data-topic") === topic) paintRoot(root);
    });
  }

  function paint(topic) {
    dots();
    paintViews(topic || null);
  }

  /* ---------- writing ---------- */

  function ensure(topic, force, keyId) {
    const job = jobs[topic];
    if (job.state === "loading" && job.promise) return job.promise;

    if (!force) {
      const cached = saved(topic);
      if (cached) {
        job.state = "ready";
        job.piece = cached;
        job.error = null;
        paint(topic);
        return Promise.resolve(cached);
      }
    }

    const problem = keyProblem();
    if (problem) {
      job.state = "error";
      job.error = problem;
      job.piece = null;
      paint(topic);
      return Promise.resolve(null);
    }

    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
    job.state = "loading";
    job.error = null;
    job.controller = controller;
    paint(topic);

    const spendKey = keyId || chosenKeyId();

    job.promise = fetch("/api/magazine", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ topic: topic, model: chosenModel(), key: spendKey, force: !!force }),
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
      write(cacheKey(topic), piece);
      job.state = "ready";
      job.piece = piece;
      job.error = null;
      paint(topic);
      return piece;
    }).catch(function (error) {
      if (error && error.name === "AbortError") {
        job.error = { code: "timeout", text: "It took longer than four minutes, so it was stopped." };
      } else {
        job.error = { code: (error && error.code) || "error", text: (error && error.message) || "Something went wrong." };
        if (error && error.code === "key-refused" && spendKey) refused[spendKey] = true;
      }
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

  /* ---------- selects ---------- */

  function fillSelects(root) {
    const keys = (config && config.keys) || [];
    const keySelect = root.querySelector(".mz-key");
    if (keySelect) {
      keySelect.innerHTML = keys.map(function (entry) {
        return '<option value="' + esc(entry.id) + '">Key ' + esc(entry.id) +
          " · " + esc(KEY_LABEL[keyState(entry.id)] || entry.state) + "</option>";
      }).join("");
      const active = currentKey();
      if (active) keySelect.value = active.id;
      const usable = keys.filter(function (entry) { return entry.state === "ok"; }).length;
      keySelect.disabled = usable < 2;
    }

    const modelSelect = root.querySelector(".mz-model");
    const models = (config && config.models) || [];
    if (modelSelect) {
      if (!models.length) {
        modelSelect.innerHTML = '<option value="' + esc((config && config.default) || "") + '">Default</option>';
        modelSelect.disabled = true;
      } else {
        const wanted = chosenModel();
        modelSelect.innerHTML = models.map(function (model) {
          return '<option value="' + esc(model.id) + '">' +
            esc(model.name.replace(/\s*\(free\)$/i, "")) + "</option>";
        }).join("");
        if (models.some(function (model) { return model.id === wanted; })) modelSelect.value = wanted;
      }
    }
  }

  /* ---------- boot ---------- */

  function loadConfig() {
    if (configPromise) return configPromise;
    configPromise = fetch("/api/config", { headers: { Accept: "application/json" } })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data && Array.isArray(data.keys)) config = data;
        return config;
      })
      .catch(function () { return null; });
    return configPromise;
  }

  /* Opening a desk is the only thing that spends a request: one desk, one
     article. A saved edition for today is drawn from cache instead. Nothing
     runs in the background, so a visit costs one request per desk actually
     opened, not seven. */
  function start(root) {
    const topic = root.getAttribute("data-topic");
    const job = jobs[topic];
    if (!job) return;
    // Coming back to a desk redraws whatever it already has and spends nothing.
    if (job.state === "loading" || job.state === "ready" || job.state === "error") {
      paint(topic);
      return;
    }
    ensure(topic, false);
  }

  function wire(root) {
    if (root.getAttribute("data-ready") === "1") return;
    root.setAttribute("data-ready", "1");
    const topic = root.getAttribute("data-topic");

    const gear = root.querySelector(".mz-gear");
    if (gear) {
      gear.addEventListener("click", function () {
        const open = root.classList.toggle("is-settings");
        gear.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) fillSelects(root);
      });
    }

    const button = root.querySelector(".mz-new");
    if (button) {
      button.addEventListener("click", function () {
        if (jobs[topic].state === "loading") return;   // no second run while one is going
        ensure(topic, true);
      });
    }

    root.addEventListener("click", function (event) {
      if (!event.target.closest(".mz-retry")) return;
      if (jobs[topic].state === "loading") return;
      ensure(topic, true);
    });

    const keySelect = root.querySelector(".mz-key");
    if (keySelect) {
      keySelect.addEventListener("change", function () {
        write(KEY_KEY, keySelect.value);
        checkPromise = null;
        if (jobs[topic].state === "loading") return;
        verifyKey().then(function () { ensure(topic, true); });
      });
    }

    const modelSelect = root.querySelector(".mz-model");
    if (modelSelect) {
      modelSelect.addEventListener("change", function () {
        write(MODEL_KEY, modelSelect.value);
        if (jobs[topic].state === "loading") return;
        ensure(topic, true);
      });
    }
  }

  function init() {
    const root = document.querySelector("#detail .mz");
    if (!root) { dots(); return; }
    const topic = root.getAttribute("data-topic");
    wire(root);

    if (config) {
      fillSelects(root);
      start(root);
      return;
    }

    const box = root.querySelector(".mz-status");
    if (box) {
      box.className = "mz-status is-loading";
      box.innerHTML = '<span class="mz-dot" aria-hidden="true"></span>Checking your key.';
    }
    loadConfig().then(function (data) {
      if (!data) {
        jobs[topic].state = "error";
        jobs[topic].error = {
          code: "no-server",
          text: "The magazine server is not running. Start it with python server.py and reload."
        };
        paint();
        return;
      }
      fillSelects(root);
      verifyKey().then(function () {
        paint();
        start(root);
      });
    });
  }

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
