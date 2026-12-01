/* IELTS — shared render helpers and the section registry. */
window.IELTS = window.IELTS || { sections: [], h: {} };
(function (IELTS) {
function tbl(head, rows){
  return `<div class="table-wrap"><table><thead><tr>${
    head.map(h => `<th>${h}</th>`).join("")
  }</tr></thead><tbody>${
    rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")
  }</tbody></table></div>`;
}

function chips(list){
  return `<div class="chips">${list.map(c => `<span class="chip">${c}</span>`).join("")}</div>`;
}

function card(h, p){
  return `<div class="card"><h3>${h}</h3><p>${p}</p></div>`;
}

function grid(items){
  return `<div class="grid">${items.map(i => card(i[0], i[1])).join("")}</div>`;
}

function note(html){
  return `<div class="note">${html}</div>`;
}

function steps(items){
  return `<ol class="steps">${items.map(i => `<li>${i}</li>`).join("")}</ol>`;
}

function check(items){
  return `<ul class="check">${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
}

function reveal(label, body){
  return `<details><summary>${label}</summary><div class="details-body">${body}</div></details>`;
}

function qa(q, a){
  return `<details><summary>${q}</summary><div class="details-body"><p>${a}</p></div></details>`;
}

function slot(title, text){
  return `<div class="slot"><strong>${title}</strong>${text}</div>`;
}

function escAttr(value){
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;")
    .replace(/</g, "&lt;").replace(/'/g, "&#39;");
}

function question(n, text, opts, acc, type, why){
  const accepted = Array.isArray(acc) ? acc : (acc ? [acc] : (opts || []));
  const data = escAttr(JSON.stringify(accepted));
  const controls = opts
    ? '<div class="opts">' + opts.map(function (o) {
        return '<button class="opt" type="button" data-val="' + escAttr(o) + '">' + o + '</button>';
      }).join("") + '</div>'
    : '<div class="q-in"><input class="q-input" type="text" autocomplete="off" spellcheck="false" ' +
      'placeholder="Type your answer" aria-label="Your answer"><button class="q-check" type="button">Check</button></div>';
  return '<div class="q" data-acc="' + data + '"' + (why ? ' data-why="' + escAttr(why) + '"' : '') + '>' +
    '<div class="q-n"><span class="q-num">' + n + '</span>' +
    (type ? '<span class="q-type">' + type + '</span>' : '') + '</div>' +
    '<p>' + text + '</p>' + controls +
    '<div class="q-fb" role="status" aria-live="polite"></div>' +
    '<button class="q-show" type="button">Show answer</button></div>';
}

function quizBar(total){
  return '<div class="quiz" data-total="' + total + '">' +
    '<div class="quiz-row"><span class="quiz-score">0 / ' + total + '</span>' +
    '<span class="quiz-note">Pick an option or type an answer, then check it.</span>' +
    '<button class="quiz-reset" type="button">Reset</button></div>' +
    '<div class="quiz-track"><i class="quiz-fill"></i></div></div>';
}

  function reservedPage(heading, hint) {
    return "<h2>" + heading + "</h2><p class=\"lead\">This slot is reserved for the next sample.</p>" +
      slot("Add the next sample here", hint);
  }

  IELTS.h = { tbl, chips, card, grid, note, steps, check, reveal, qa, slot, question, quizBar, reservedPage };
  IELTS.register = function (section) { IELTS.sections.push(section); };
})(window.IELTS);
