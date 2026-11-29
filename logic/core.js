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
  return `<details><summary>${q}</summary><div class="details-body"><span class="answer-tag">Model answer</span><p>${a}</p></div></details>`;
}

function slot(title, text){
  return `<div class="slot"><strong>${title}</strong>${text}</div>`;
}

function question(n, text, opts){
  return `<div class="q"><div class="q-n">${n}</div><p>${text}</p>${
    opts ? `<div class="opts">${opts.map(o => `<span class="opt">${o}</span>`).join("")}</div>` : ""
  }</div>`;
}

  function reservedPage(heading, hint) {
    return "<h2>" + heading + "</h2><p class=\"lead\">This slot is reserved for the next sample.</p>" +
      slot("Add the next sample here", hint);
  }

  IELTS.h = { tbl, chips, card, grid, note, steps, check, reveal, qa, slot, question, reservedPage };
  IELTS.register = function (section) { IELTS.sections.push(section); };
})(window.IELTS);
