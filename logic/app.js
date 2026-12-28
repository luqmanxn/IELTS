/* IELTS — application shell: state, sidebar, routing and theme. */
(function () {
  const IELTS = window.IELTS;
  const sections = IELTS.sections;
  const byId = {};
  sections.forEach(function (section) { byId[section.id] = section; });

  const first = sections[0];
  const state = {
    section: first.id,
    level: first.levels ? first.levels[0].id : null,
    index: 0,
    firstPaint: true
  };

  const el = {
    detail: document.getElementById("detail"),
    items: document.getElementById("sideItems"),
    levels: document.getElementById("sideLevels"),
    label: document.getElementById("sideLabel"),
    pills: document.getElementById("pills"),
    theme: document.getElementById("themeToggle")
  };

  function section() { return byId[state.section]; }
  function items() { return section().groups[state.level || "all"] || []; }
  function guide() {
    const current = section();
    return state.index < 0 && current.guides ? current.guides[state.level] : null;
  }

  function renderPills() {
    el.pills.innerHTML = sections.map(function (s) {
      const active = s.id === state.section;
      return '<button class="pill' + (active ? " active" : "") + '" type="button" data-section="' +
        s.id + '" aria-pressed="' + active + '">' + s.name + "</button>";
    }).join("");
  }

  function renderLevels() {
    const current = section();
    if (!current.levels) {
      el.levels.innerHTML = "";
      el.levels.hidden = true;
      return;
    }
    el.levels.hidden = false;
    el.levels.innerHTML = current.levels.map(function (level) {
      const active = level.id === state.level;
      return '<button class="side-level' + (active ? " active" : "") + '" type="button" data-level="' +
        level.id + '" aria-pressed="' + active + '">' + level.name + "</button>";
    }).join("");
  }

  function renderSidebar() {
    const current = section();
    const level = current.levels
      ? current.levels.filter(function (l) { return l.id === state.level; })[0]
      : null;
    el.label.textContent = level ? current.label + " · " + level.name : current.label;
    el.items.innerHTML = items().map(function (item, i) {
      const active = i === state.index;
      return '<button class="side-item' + (active ? " active" : "") + '" type="button" data-index="' +
        i + '" aria-pressed="' + active + '">' +
        '<span class="ico" aria-hidden="true">' + item.icon + "</span>" + item.title +
        "</button>";
    }).join("");
  }

  function renderDetail(scroll) {
    const g = guide();
    const item = g ? null : items()[state.index];
    el.detail.innerHTML = g ? g.view() : item ? item.view() : "";
    if (scroll && !state.firstPaint) {
      const top = el.detail.getBoundingClientRect().top + window.scrollY - 118;
      window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    }
    state.firstPaint = false;
  }

  function render(scroll) {
    renderPills();
    renderLevels();
    renderSidebar();
    renderDetail(scroll);
  }

  function selectSection(id) {
    if (!byId[id] || id === state.section) return;
    state.section = id;
    state.level = byId[id].levels ? byId[id].levels[0].id : null;
    state.index = byId[id].guides && state.level ? -1 : 0;
    render(false);
    const bar = document.querySelector(".top-area");
    window.scrollTo({ top: Math.max(bar.offsetTop - 56, 0), behavior: "smooth" });
  }

  el.pills.addEventListener("click", function (event) {
    const button = event.target.closest(".pill");
    if (button) selectSection(button.dataset.section);
  });

  el.levels.addEventListener("click", function (event) {
    const button = event.target.closest(".side-level");
    if (!button) return;
    const next = button.dataset.level;
    const hasGuide = !!(section().guides && section().guides[next]);
    if (next === state.level) {
      if (hasGuide && state.index !== -1) {
        state.index = -1;
        renderSidebar();
        renderDetail(true);
      }
      return;
    }
    state.level = next;
    state.index = hasGuide ? -1 : 0;
    renderLevels();
    renderSidebar();
    renderDetail(true);
  });

  el.items.addEventListener("click", function (event) {
    const button = event.target.closest(".side-item");
    if (!button) return;
    const index = Number(button.dataset.index);
    if (index === state.index) return;
    state.index = index;
    renderSidebar();
    renderDetail(true);
  });

  el.detail.addEventListener("input", function (event) {
    const area = event.target;
    if (!area.classList || !area.classList.contains("write-area")) return;
    const out = document.getElementById("writeCount");
    if (!out) return;
    const trimmed = area.value.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
    out.textContent = words === 1 ? "1 word" : words + " words";
  });

  /* ---------- interactive reading ---------- */

  function qNorm(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[^a-z0-9' ]+/g, " ")
      .replace(/\b(?:the|a|an)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function qAnswers(q) {
    try { return JSON.parse(q.getAttribute("data-acc") || "[]"); }
    catch (error) { return []; }
  }

  function qRight(given, answers) {
    const value = qNorm(given);
    if (!value) return false;
    return answers.some(function (answer) { return qNorm(answer) === value; });
  }

  function qWhy(q) {
    return q.getAttribute("data-why") || "";
  }

  function qFeedback(q, right, answers) {
    const fb = q.querySelector(".q-fb");
    q.classList.toggle("is-right", right);
    q.classList.toggle("is-wrong", !right);
    q.setAttribute("data-state", right ? "right" : (q.getAttribute("data-state") === "right" ? "right" : "wrong"));
    if (!fb) return;
    fb.innerHTML = right
      ? '<b>Correct.</b> ' + (qWhy(q) || "Well read.")
      : '<b>Not quite.</b> Try again, or open “Show answer”.';
  }

  function qRefreshScore(scope) {
    const root = scope || el.detail;
    const total = root.querySelectorAll(".q").length;
    const right = root.querySelectorAll('.q[data-state="right"]').length;
    root.querySelectorAll(".quiz").forEach(function (bar) {
      const out = bar.querySelector(".quiz-score");
      const fill = bar.querySelector(".quiz-fill");
      if (out) out.textContent = right + " / " + total;
      if (fill) fill.style.width = total ? Math.round(right / total * 100) + "%" : "0%";
      bar.classList.toggle("is-done", total > 0 && right === total);
    });
  }

  el.detail.addEventListener("click", function (event) {
    const page = event.target.closest(".detail") || el.detail;

    const option = event.target.closest(".opt");
    if (option) {
      const q = option.closest(".q");
      if (!q || q.getAttribute("data-state") === "right") return;
      const answers = qAnswers(q);
      const right = qRight(option.getAttribute("data-val"), answers);
      q.querySelectorAll(".opt").forEach(function (o) {
        o.classList.toggle("is-picked", o === option);
        o.classList.toggle("is-answer", right && o === option);
      });
      qFeedback(q, right, answers);
      qRefreshScore(page);
      return;
    }

    const check = event.target.closest(".q-check");
    if (check) {
      const q = check.closest(".q");
      if (!q || q.getAttribute("data-state") === "right") return;
      const input = q.querySelector(".q-input");
      qFeedback(q, qRight(input ? input.value : "", qAnswers(q)), qAnswers(q));
      if (input) input.classList.add("is-touched");
      qRefreshScore(page);
      return;
    }

    const show = event.target.closest(".q-show");
    if (show) {
      const q = show.closest(".q");
      if (!q) return;
      const answers = qAnswers(q);
      const fb = q.querySelector(".q-fb");
      if (fb) {
        fb.innerHTML = '<b>Answer:</b> ' + answers.map(function (a, i) {
          return i ? ' <span class="q-alt">/ ' + a + '</span>' : a;
        }).join("") + (answers.length > 1 ? ' <span class="q-alt">(any one)</span>' : "") +
          (qWhy(q) ? '<span class="q-why">' + qWhy(q) + '</span>' : "");
      }
      q.classList.add("is-shown");
      return;
    }

    const reset = event.target.closest(".quiz-reset");
    if (reset) {
      page.querySelectorAll(".q").forEach(function (q) {
        q.removeAttribute("data-state");
        q.classList.remove("is-right", "is-wrong", "is-shown");
        const fb = q.querySelector(".q-fb");
        if (fb) fb.innerHTML = "";
        const input = q.querySelector(".q-input");
        if (input) { input.value = ""; input.classList.remove("is-touched"); }
        q.querySelectorAll(".opt").forEach(function (o) {
          o.classList.remove("is-picked", "is-answer");
        });
      });
      qRefreshScore(page);
      return;
    }
  });

  el.detail.addEventListener("keydown", function (event) {
    if (event.key !== "Enter") return;
    const input = event.target;
    if (!input.classList || !input.classList.contains("q-input")) return;
    event.preventDefault();
    const q = input.closest(".q");
    if (!q) return;
    qFeedback(q, qRight(input.value, qAnswers(q)), qAnswers(q));
    input.classList.add("is-touched");
    qRefreshScore(el.detail);
  });

  el.detail.addEventListener("click", function (event) {
    const button = event.target.closest(".v-btn");
    if (!button) return;
    const word = button.getAttribute("data-word");
    if (!word || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "en-GB";
    speech.rate = 0.92;
    const voice = window.speechSynthesis.getVoices().filter(function (v) {
      return /^en[-_](GB|US)/i.test(v.lang);
    })[0];
    if (voice) {
      try { speech.voice = voice; } catch (error) {}
    }
    button.classList.add("is-speaking");
    speech.onend = function () { button.classList.remove("is-speaking"); };
    speech.onerror = function () { button.classList.remove("is-speaking"); };
    window.speechSynthesis.speak(speech);
  });

  el.detail.addEventListener("click", function (event) {
    const more = event.target.closest(".vw-more");
    if (more) {
      const open = more.getAttribute("aria-expanded") !== "true";
      const panel = document.getElementById(more.getAttribute("aria-controls"));
      more.setAttribute("aria-expanded", String(open));
      if (panel) panel.hidden = !open;
      const item = more.closest(".vw-item");
      if (item) item.classList.toggle("is-open", open);
      const all = el.detail.querySelector(".vw-all");
      if (all) {
        const buttons = el.detail.querySelectorAll(".vw-more");
        const opened = el.detail.querySelectorAll('.vw-more[aria-expanded="true"]').length;
        const full = opened === buttons.length;
        all.setAttribute("aria-expanded", String(full));
        all.textContent = full ? "Hide all" : "Show all";
      }
      return;
    }
    const all = event.target.closest(".vw-all");
    if (!all) return;
    const open = all.getAttribute("aria-expanded") !== "true";
    el.detail.querySelectorAll(".vw-more").forEach(function (button) {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      button.setAttribute("aria-expanded", String(open));
      if (panel) panel.hidden = !open;
      const item = button.closest(".vw-item");
      if (item) item.classList.toggle("is-open", open);
    });
    all.setAttribute("aria-expanded", String(open));
    all.textContent = open ? "Hide all" : "Show all";
  });

  const sideToggle = document.getElementById("sideToggle");
  if (sideToggle) {
    sideToggle.addEventListener("click", function () {
      const side = document.querySelector(".side");
      const closed = side.classList.toggle("menu-closed");
      sideToggle.textContent = closed ? "☰" : "×";
      sideToggle.setAttribute("aria-expanded", String(!closed));
      sideToggle.setAttribute("aria-label", closed ? "Open menu" : "Close menu");
    });
  }

  const THEME_KEY = "ielts-theme";

  function applyTheme(light) {
    document.body.classList.toggle("light", light);
    document.documentElement.style.colorScheme = light ? "light" : "dark";
    el.theme.textContent = light ? "☀︎" : "☾";
    el.theme.title = light ? "Switch to dark" : "Switch to light";
    el.theme.setAttribute("aria-pressed", String(light));
  }

  let stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch (error) { stored = null; }
  applyTheme(stored !== "dark");

  el.theme.addEventListener("click", function () {
    const light = !document.body.classList.contains("light");
    applyTheme(light);
    try { localStorage.setItem(THEME_KEY, light ? "light" : "dark"); } catch (error) {}
  });

  /* On phones, scroll down hides the nav bar and the section buttons. Scroll
     up brings back only the buttons; the nav bar returns at the top. */
  let lastY = window.scrollY;
  function onScroll() {
    const body = document.body;
    const y = Math.max(window.scrollY, 0);
    if (y <= 96) {
      body.classList.remove("nav-hidden", "bar-hidden");
      lastY = y;
    } else if (Math.abs(y - lastY) > 4) {
      if (y > lastY) {
        body.classList.add("nav-hidden", "bar-hidden");
      } else {
        body.classList.remove("bar-hidden");
      }
      lastY = y;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  render(false);
})();
