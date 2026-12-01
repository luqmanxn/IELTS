/* IELTS — exam figures. Every chart is drawn as a proper axis-based figure on a white
   "exam paper" background, so the visuals look like the ones in a real task, not like
   dashboard widgets. Each builder returns plain SVG markup; the wrappers add a caption. */
window.IELTS = window.IELTS || {};
(function (IELTS) {
  const INK = "#1d1d1f", MUTED = "#555", GRID = "#d9d9d9", AXIS = "#9a9a9a";
  const FONT = "Helvetica Neue, Helvetica, Arial, sans-serif";

  function paper(w, h, inner, label) {
    return `<svg class="figure" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" font-family="${FONT}">` +
      `<rect width="${w}" height="${h}" fill="#ffffff"/>` + inner + `</svg>`;
  }

  function viz(inner, caption) {
    return `<div class="viz fig-viz">${inner}${caption ? `<p class="viz-cap">${caption}</p>` : ""}</div>`;
  }

  function niceMax(v) {
    if (v <= 0) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(v)));
    const n = v / p;
    const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    for (let i = 0; i < steps.length; i++) if (n <= steps[i]) return steps[i] * p;
    return 10 * p;
  }

  function niceStep(raw) {
    const p = Math.pow(10, Math.floor(Math.log10(raw || 1)));
    const n = raw / p;
    const steps = [1, 2, 2.5, 5, 10];
    for (let i = 0; i < steps.length; i++) if (n <= steps[i]) return steps[i] * p;
    return 10 * p;
  }

  function fmt(n) {
    return Math.abs(n) >= 1000 ? n.toLocaleString("en-GB") : String(n);
  }

  function legend(list, w, y) {
    const total = list.reduce(function (a, l) { return a + l.name.length * 6.1 + 26; }, 0);
    let x = (w - total) / 2, out = "";
    list.forEach(function (l) {
      out += `<rect x="${x.toFixed(1)}" y="${y}" width="12" height="12" rx="2" fill="${l.color}"/>`;
      out += `<text x="${(x + 18).toFixed(1)}" y="${(y + 10).toFixed(1)}" font-size="11.5" fill="${MUTED}">${l.name}</text>`;
      x += l.name.length * 6.1 + 26;
    });
    return out;
  }

  /* ---------------- line ---------------- */
  function lineSvg(o) {
    const w = o.w || 780, h = o.h || 320;
    const L = 64, R = 26, T = o.legend ? 64 : 30, B = 46;
    const iw = w - L - R, ih = h - T - B;
    const yMax = o.yMax != null ? o.yMax : niceMax(Math.max.apply(null, o.series.map(function (s) {
      return Math.max.apply(null, s.values);
    })));
    const yMin = o.yMin != null ? o.yMin : 0;
    const step = o.yStep || niceStep((yMax - yMin) / 5);
    const px = function (i) { return o.xLabels.length === 1 ? L + iw / 2 : L + iw * i / (o.xLabels.length - 1); };
    const py = function (v) { return T + ih * (yMax - v) / (yMax - yMin); };
    let s = "";
    for (let v = yMin; v <= yMax + 0.001; v += step) {
      s += `<line x1="${L}" y1="${py(v).toFixed(1)}" x2="${w - R}" y2="${py(v).toFixed(1)}" stroke="${GRID}"/>`;
      s += `<text x="${L - 10}" y="${(py(v) + 4).toFixed(1)}" font-size="10.5" text-anchor="end" fill="${MUTED}">${fmt(Math.round(v * 10) / 10)}</text>`;
    }
    s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${T + ih}" stroke="${AXIS}" stroke-width="1.2"/>`;
    s += `<line x1="${L}" y1="${py(Math.max(yMin, 0)).toFixed(1)}" x2="${w - R}" y2="${py(Math.max(yMin, 0)).toFixed(1)}" stroke="${AXIS}" stroke-width="1.2"/>`;
    o.xLabels.forEach(function (lab, i) {
      s += `<line x1="${px(i).toFixed(1)}" y1="${py(Math.max(yMin, 0)).toFixed(1)}" x2="${px(i).toFixed(1)}" y2="${(py(Math.max(yMin, 0)) + 5).toFixed(1)}" stroke="${AXIS}"/>`;
      s += `<text x="${px(i).toFixed(1)}" y="${T + ih + 18}" font-size="10.5" text-anchor="middle" fill="#333">${lab}</text>`;
    });
    o.series.forEach(function (sr) {
      const pts = sr.values.map(function (v, i) { return px(i).toFixed(1) + "," + py(v).toFixed(1); }).join(" ");
      s += `<polyline points="${pts}" fill="none" stroke="${sr.color}" stroke-width="2.2" stroke-linejoin="round"${sr.dash ? ` stroke-dasharray="6 5"` : ""}/>`;
      sr.values.forEach(function (v, i) {
        s += `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="2.6" fill="#fff" stroke="${sr.color}" stroke-width="1.8"/>`;
      });
    });
    if (o.yTitle) {
      s += `<text x="16" y="${(T + ih / 2).toFixed(1)}" font-size="10.5" fill="${MUTED}" font-style="italic" text-anchor="middle" transform="rotate(-90 16 ${(T + ih / 2).toFixed(1)})">${o.yTitle}</text>`;
    }
    if (o.legend) s += legend(o.series, w, 22);
    return paper(w, h, s, o.yTitle || "line graph");
  }

  /* ---------------- single-series bars ---------------- */
  function barsSvg(o) {
    const w = o.w || 780, h = o.h || 300;
    const L = 64, R = 26, T = 26, B = 52;
    const iw = w - L - R, ih = h - T - B;
    const yMax = o.yMax != null ? o.yMax : niceMax(Math.max.apply(null, o.values) * 1.08);
    const step = o.yStep || niceStep(yMax / 5);
    const py = function (v) { return T + ih * (yMax - v) / yMax; };
    let s = "";
    for (let v = 0; v <= yMax + 0.001; v += step) {
      s += `<line x1="${L}" y1="${py(v).toFixed(1)}" x2="${w - R}" y2="${py(v).toFixed(1)}" stroke="${v === 0 ? AXIS : GRID}"/>`;
      s += `<text x="${L - 10}" y="${(py(v) + 4).toFixed(1)}" font-size="10.5" text-anchor="end" fill="${MUTED}">${fmt(Math.round(v * 10) / 10)}</text>`;
    }
    const bw = Math.min(58, (iw / o.labels.length) * 0.56);
    o.labels.forEach(function (lab, i) {
      const cx = L + iw / o.labels.length * (i + 0.5);
      const y = py(o.values[i]);
      s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${(T + ih - y).toFixed(1)}" fill="${o.color || "#0071e3"}" rx="1"/>`;
      s += `<text x="${cx.toFixed(1)}" y="${Math.max(y - 6, T + 8).toFixed(1)}" font-size="10" text-anchor="middle" fill="#333" font-weight="600">${o.displays ? o.displays[i] : fmt(o.values[i])}</text>`;
      s += `<text x="${cx.toFixed(1)}" y="${T + ih + 17}" font-size="10.5" text-anchor="middle" fill="#333">${lab}</text>`;
    });
    if (o.yTitle) {
      s += `<text x="16" y="${(T + ih / 2).toFixed(1)}" font-size="10.5" fill="${MUTED}" font-style="italic" text-anchor="middle" transform="rotate(-90 16 ${(T + ih / 2).toFixed(1)})">${o.yTitle}</text>`;
    }
    return paper(w, h, s, o.yTitle || "bar chart");
  }

  /* ---------------- grouped bars ---------------- */
  function groupedBarsSvg(o) {
    const w = o.w || 780, h = o.h || 320;
    const L = 64, R = 26, T = o.series.length > 1 ? 60 : 26, B = 52;
    const iw = w - L - R, ih = h - T - B;
    const all = [];
    o.series.forEach(function (sr) { sr.values.forEach(function (v) { all.push(v); }); });
    const yMax = o.yMax != null ? o.yMax : niceMax(Math.max.apply(null, all) * 1.08);
    const step = o.yStep || yMax / 5;
    const py = function (v) { return T + ih * (yMax - v) / yMax; };
    let s = "";
    for (let v = 0; v <= yMax + 0.001; v += step) {
      s += `<line x1="${L}" y1="${py(v).toFixed(1)}" x2="${w - R}" y2="${py(v).toFixed(1)}" stroke="${v === 0 ? AXIS : GRID}"/>`;
      s += `<text x="${L - 10}" y="${(py(v) + 4).toFixed(1)}" font-size="10.5" text-anchor="end" fill="${MUTED}">${fmt(Math.round(v * 10) / 10)}</text>`;
    }
    const gw = iw / o.labels.length;
    const bw = Math.min(46, (gw - 22) / o.series.length - 6);
    o.labels.forEach(function (lab, i) {
      const cx = L + gw * i + gw / 2;
      const start = cx - (bw * o.series.length + 6 * (o.series.length - 1)) / 2;
      o.series.forEach(function (sr, k) {
        const val = sr.values[i];
        const x = start + k * (bw + 6);
        const y = py(val);
        s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${(T + ih - y).toFixed(1)}" fill="${sr.color}" rx="1"/>`;
        if (o.series.length > 1) {
          s += `<text x="${(x + bw / 2).toFixed(1)}" y="${Math.max(y - 5, T + 9).toFixed(1)}" font-size="9" text-anchor="middle" fill="#333">${o.displays ? o.displays[k][i] : val}</text>`;
        }
      });
      s += `<text x="${cx.toFixed(1)}" y="${T + ih + 17}" font-size="10.5" text-anchor="middle" fill="#333">${lab}</text>`;
    });
    if (o.series.length > 1) s += legend(o.series, w, 30);
    if (o.yTitle) {
      s += `<text x="16" y="${(T + ih / 2).toFixed(1)}" font-size="10.5" fill="${MUTED}" font-style="italic" text-anchor="middle" transform="rotate(-90 16 ${(T + ih / 2).toFixed(1)})">${o.yTitle}</text>`;
    }
    return paper(w, h, s, o.yTitle || "bar chart");
  }

  /* ---------------- pies ---------------- */
  function arc(cx, cy, r, a0, a1) {
    const rad = function (d) { return (d - 90) * Math.PI / 180; };
    const x0 = cx + r * Math.cos(rad(a0)), y0 = cy + r * Math.sin(rad(a0));
    const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1));
    return `M${cx} ${cy} L${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
  }

  function pieInner(cx, cy, r, rows) {
    let a = 0, s = "";
    rows.forEach(function (row) {
      const span = row[1] / 100 * 360;
      s += `<path d="${arc(cx, cy, r, a, a + span)}" fill="${row[2]}" stroke="#fff" stroke-width="1.4"/>`;
      if (row[1] >= 9) {
        const mid = a + span / 2, rad = (mid - 90) * Math.PI / 180;
        s += `<text x="${(cx + r * 0.62 * Math.cos(rad)).toFixed(1)}" y="${(cy + r * 0.62 * Math.sin(rad) + 4).toFixed(1)}" font-size="12" font-weight="600" fill="#fff" text-anchor="middle">${row[1]}%</text>`;
      }
      a += span;
    });
    return s;
  }

  function pieLegend(cx, top, rows) {
    return rows.map(function (row, i) {
      const y = top + i * 16;
      return `<rect x="${cx - 96}" y="${y - 9}" width="10" height="10" rx="1.5" fill="${row[2]}"/>` +
        `<text x="${cx - 80}" y="${y}" font-size="10.5" fill="#333">${row[0]} — ${row[1]}%</text>`;
    }).join("");
  }

  function pieSvg(o) {
    const w = o.w || 780, r = o.r || 96;
    const cx = w / 2, cy = 58 + r;
    const legendTop = cy + r + 22;
    const h = o.h || (legendTop + o.slices.length * 16 + (o.note ? 24 : 6));
    let s = "";
    if (o.title) s += `<text x="${cx}" y="30" font-size="12" font-weight="600" text-anchor="middle">${o.title}</text>`;
    s += pieInner(cx, cy, r, o.slices);
    s += pieLegend(cx, legendTop, o.slices);
    if (o.note) s += `<text x="${cx}" y="${h - 10}" font-size="10.5" fill="${MUTED}" text-anchor="middle" font-style="italic">${o.note}</text>`;
    return paper(w, h, s, o.title || "pie chart");
  }

  function piePairSvg(o) {
    const w = 780, h = 330;
    let s = "";
    o.pies.forEach(function (p, i) {
      const cx = w / 2 * (i + 0.5), cy = 150, r = o.r || 88;
      s += `<text x="${cx}" y="32" font-size="12" font-weight="600" text-anchor="middle">${p.title}</text>`;
      s += pieInner(cx, cy, r, p.rows);
      s += pieLegend(cx, 262, p.rows);
      if (p.note) s += `<text x="${cx}" y="${h - 10}" font-size="10" fill="${MUTED}" text-anchor="middle" font-style="italic">${p.note}</text>`;
    });
    return paper(w, h, s, "pie charts");
  }

  /* ---------------- table ---------------- */
  function tableSvg(o) {
    const w = 780, head = o.head, rows = o.rows;
    const rh = 38, tw = Math.min(660, w - 80), x = (w - tw) / 2, y = 40;
    const h = y + rh * (rows.length + 1) + 26;
    const cw = head.map(function (_, i) { return i === 0 ? tw * 0.4 : tw * 0.6 / (head.length - 1); });
    let s = "";
    if (o.title) s += `<text x="${w / 2}" y="24" font-size="12" font-weight="600" text-anchor="middle">${o.title}</text>`;
    s += `<rect x="${x}" y="${y}" width="${tw}" height="${rh}" fill="#eceef2" stroke="${INK}" stroke-width="1.2"/>`;
    let cx = x;
    head.forEach(function (c, i) {
      s += `<text x="${(cx + (i === 0 ? 14 : cw[i] / 2)).toFixed(1)}" y="${y + 24}" font-size="11" font-weight="700" text-anchor="${i === 0 ? "start" : "middle"}">${c}</text>`;
      if (i) s += `<line x1="${cx.toFixed(1)}" y1="${y}" x2="${cx.toFixed(1)}" y2="${y + rh * (rows.length + 1)}" stroke="${INK}" stroke-width="0.8"/>`;
      cx += cw[i];
    });
    rows.forEach(function (r, ri) {
      const ry = y + rh * (ri + 1);
      s += `<rect x="${x}" y="${ry}" width="${tw}" height="${rh}" fill="#fff" stroke="${INK}" stroke-width="0.8"/>`;
      let rx = x;
      r.forEach(function (cell, i) {
        s += `<text x="${(rx + (i === 0 ? 14 : cw[i] / 2)).toFixed(1)}" y="${ry + 24}" font-size="11" text-anchor="${i === 0 ? "start" : "middle"}">${cell}</text>`;
        rx += cw[i];
      });
    });
    return paper(w, h, s, o.title || "table");
  }

  IELTS.fig = {
    lineSvg: lineSvg, barsSvg: barsSvg, groupedBarsSvg: groupedBarsSvg,
    pieSvg: pieSvg, piePairSvg: piePairSvg, tableSvg: tableSvg,
    viz: viz, nice: niceMax,
    line: function (caption, o) { return viz(lineSvg(o), caption); },
    bars: function (caption, o) { return viz(barsSvg(o), caption); },
    grouped: function (caption, o) { return viz(groupedBarsSvg(o), caption); },
    pie: function (caption, o) { return viz(pieSvg(o), caption); },
    piePair: function (caption, o) { return viz(piePairSvg(o), caption); },
    table: function (caption, o) { return viz(tableSvg(o), caption); }
  };
})(window.IELTS);
