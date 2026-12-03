/* IELTS — Writing desk: the examiner. Marks a full answer and writes it better.

   The button sits below the writing box and is only offered while the answer is
   over 150 words and under 340. Pressing it spends one model call: the answer is
   marked against the four criteria and rewritten as a model answer. */
(function (IELTS) {
  const LOW = 150;          /* offered only above this many words */
  const HIGH = 340;         /* and only below this many */
  const TIMEOUT_MS = 300000;

  /* A GitHub Pages copy cannot run Python, so index.html names the server in
     <meta name="magazine-api">; anywhere the page serves its own /api the
     requests stay same-origin. */
  const STATIC_HOST = /(^|\.)github\.io$/i.test(location.hostname);
  const API = (function () {
    if (!STATIC_HOST) return "";
    const meta = document.querySelector('meta[name="magazine-api"]');
    const base = meta ? String(meta.getAttribute("content") || "").trim() : "";
    if (!base) return "";
    return (/^https?:\/\//i.test(base) ? base : "https://" + base).replace(/\/+$/, "");
  })();

  const state = { busy: false, controller: null };

  function words(text) {
    const clean = String(text == null ? "" : text).trim();
    return clean ? clean.split(/\s+/).filter(Boolean).length : 0;
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function part(scope, name) { return scope.querySelector("." + name); }

  function refresh(scope) {
    const area = part(scope, "write-area");
    const button = part(scope, "review-btn");
    if (!area || !button) return;

    const count = words(area.value);
    button.hidden = !(count > LOW && count < HIGH);
    button.disabled = state.busy;

    const hint = part(scope, "review-hint");
    if (!hint || state.busy) return;
    if (count >= 100 && count <= LOW) {
      hint.textContent = "Write more than 150 words and the examiner will read it.";
    } else if (count >= HIGH) {
      hint.textContent = "The examiner reads answers under 340 words.";
    } else {
      hint.textContent = "";
    }
  }

  function reviewHtml(review) {
    const criteria = (review.criteria || []).map(function (item) {
      return '<li class="review-row">' +
        '<span class="review-name">' + esc(item.name) + "</span>" +
        '<span class="review-band">' + esc(item.band) + "</span>" +
        '<span class="review-comment">' + esc(item.comment) + "</span></li>";
    }).join("");

    const changes = (review.changes || []).map(function (change) {
      return "<li>" + esc(change) + "</li>";
    }).join("");

    const improved = (review.improved || []).map(function (paragraph) {
      return '<p class="review-para">' + esc(paragraph) + "</p>";
    }).join("");

    return '<div class="review-head">' +
        '<span class="review-kicker">The examiner</span>' +
        '<span class="review-overall">Band ' + esc(review.band) + "</span>" +
      "</div>" +
      '<ul class="review-criteria">' + criteria + "</ul>" +
      (review.verdict ? '<p class="review-verdict">' + esc(review.verdict) + "</p>" : "") +
      (changes
        ? '<p class="review-sub">What changed</p><ul class="review-changes">' +
          changes + "</ul>"
        : "") +
      '<p class="review-sub">A model answer · ' +
        esc(review.improved_words || 0) + " words</p>" +
      '<div class="review-model">' + improved + "</div>";
  }

  function fail(out, message) {
    if (!out || !out.isConnected) return;
    out.hidden = false;
    out.className = "review-out is-error";
    out.innerHTML = "<b>The examiner could not read it.</b> " + esc(message);
  }

  function run(scope) {
    if (state.busy) return;
    const area = part(scope, "write-area");
    const button = part(scope, "review-btn");
    const out = part(scope, "review-out");
    if (!area) return;

    const text = area.value.trim();
    const count = words(text);
    if (!(count > LOW && count < HIGH)) return;   /* never send what the desk does not read */

    state.busy = true;
    if (button) {
      button.disabled = true;
      button.textContent = "Reading it…";
    }
    if (out) {
      out.hidden = false;
      out.className = "review-out is-loading";
      out.innerHTML = '<span class="review-dot" aria-hidden="true"></span>' +
        "Reading the answer, then writing a better one. Half a minute.";
    }

    const controller = new AbortController();
    state.controller = controller;
    const timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);

    fetch(API + "/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ text: text }),
      signal: controller.signal
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        if (!response.ok) {
          const failure = new Error(data.error || ("The examiner answered " + response.status + "."));
          failure.code = data.code || "error";
          throw failure;
        }
        return data;
      });
    }).then(function (review) {
      if (!out || !out.isConnected) return;
      out.className = "review-out is-ready";
      out.innerHTML = reviewHtml(review);
    }).catch(function (error) {
      fail(out, (error && error.name === "AbortError")
        ? "It took longer than five minutes, so it was stopped."
        : (error && error.message) || "Something went wrong.");
    }).then(function () {
      clearTimeout(timer);
      state.busy = false;
      state.controller = null;
      if (button && button.isConnected) {
        button.disabled = false;
        button.textContent = "Ask the examiner";
      }
      refresh(scope);
    });
  }

  function init() {
    const scope = document.querySelector("#detail .write-page");
    if (!scope) return;
    if (scope.getAttribute("data-examiner") === "1") return;
    scope.setAttribute("data-examiner", "1");

    /* A new view is drawn on every navigation: start clean. */
    state.busy = false;
    state.controller = null;

    const area = part(scope, "write-area");
    const button = part(scope, "review-btn");
    if (area) area.addEventListener("input", function () { refresh(scope); });
    if (button) button.addEventListener("click", function () { run(scope); });
    refresh(scope);
  }

  const detail = document.getElementById("detail");
  if (detail) {
    new MutationObserver(function () { init(); }).observe(detail, { childList: true });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window.IELTS);
