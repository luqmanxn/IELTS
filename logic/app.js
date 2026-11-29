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

  render(false);
})();
