// NusaData charts — small SVG chart builders written for this site.
// No library, no canvas, no network. Each function takes plain arrays and
// returns an SVG string; main.js drops the string into the page.

const INK = '#173a3a';
const MUTED = '#5d7370';
const TEAL = '#0f766e';
const AMBER = '#d97706';
const ROSE = '#be4a3c';
const GRID = '#dfe7e4';
const PALETTE = ['#0f766e', '#d97706', '#2f6db3', '#7c5cbf', '#be4a3c', '#4d8a4f', '#b07d2b', '#5b7a8c', '#8a5a7a'];

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return { ticks, size };
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k';
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart with labelled points. points: [{x: label, y: number}]
export function lineChart(points, opts) {
  const o = Object.assign({ width: 720, height: 300, unit: '', color: TEAL, yMin: null, yMax: null, format: null }, opts || {});
  const W = o.width, H = o.height, padL = 52, padR = 14, padT = 16, padB = 34;
  const ys = points.map((p) => p.y);
  let lo = o.yMin !== null ? o.yMin : Math.min.apply(null, ys);
  let hi = o.yMax !== null ? o.yMax : Math.max.apply(null, ys);
  if (hi === lo) hi = lo + 1;
  const pad = (hi - lo) * 0.12;
  lo -= pad; hi += pad;
  const xAt = (i) => padL + (i * (W - padL - padR)) / Math.max(points.length - 1, 1);
  const yAt = (v) => padT + ((hi - v) * (H - padT - padB)) / (hi - lo);
  const fmt = o.format || ((v) => fmtTick(v));
  const { ticks } = niceTicks(lo, hi, 4);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart">';
  ticks.forEach((t) => {
    s += '<line x1="' + padL + '" y1="' + yAt(t).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yAt(t).toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (yAt(t) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + esc(fmt(t)) + '</text>';
  });
  s += '<polyline fill="none" stroke="' + o.color + '" stroke-width="2.5" stroke-linejoin="round" points="' +
    points.map((p, i) => xAt(i).toFixed(1) + ',' + yAt(p.y).toFixed(1)).join(' ') + '"/>';
  points.forEach((p, i) => {
    if (i % 2 === 0 || i === points.length - 1) {
      s += '<circle cx="' + xAt(i).toFixed(1) + '" cy="' + yAt(p.y).toFixed(1) + '" r="3.5" fill="#fff" stroke="' + o.color + '" stroke-width="2"/>';
    }
    s += '<text x="' + xAt(i).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(p.x) + '</text>';
  });
  const last = points[points.length - 1];
  s += '<text x="' + (xAt(points.length - 1) - 4).toFixed(1) + '" y="' + (yAt(last.y) - 10).toFixed(1) + '" text-anchor="end" font-size="13" font-weight="700" fill="' + INK + '">' + esc(fmt(last.y)) + esc(o.unit) + '</text>';
  return s + '</svg>';
}

// Vertical bar chart. bars: [{label, value}]
export function barChart(bars, opts) {
  const o = Object.assign({ width: 720, height: 300, unit: '', color: TEAL, format: null }, opts || {});
  const W = o.width, H = o.height, padL = 52, padR = 10, padT = 18, padB = 34;
  const max = Math.max.apply(null, bars.map((b) => b.value));
  const lo = Math.min(0, Math.min.apply(null, bars.map((b) => b.value)));
  const hi = max * 1.08;
  const yAt = (v) => padT + ((hi - v) * (H - padT - padB)) / (hi - lo);
  const fmt = o.format || ((v) => fmtTick(v));
  const { ticks } = niceTicks(lo, hi, 4);
  const slot = (W - padL - padR) / bars.length;
  const bw = Math.min(46, slot * 0.62);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bar chart">';
  ticks.forEach((t) => {
    s += '<line x1="' + padL + '" y1="' + yAt(t).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yAt(t).toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (yAt(t) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + esc(fmt(t)) + '</text>';
  });
  bars.forEach((b, i) => {
    const x = padL + i * slot + (slot - bw) / 2;
    const color = b.value < 0 ? ROSE : (b.color || o.color);
    const top = yAt(Math.max(b.value, 0));
    const bottom = yAt(Math.min(b.value, 0));
    s += '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(bottom - top, 1).toFixed(1) + '" rx="3" fill="' + color + '"/>';
    s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (top - 5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + INK + '">' + esc(fmt(b.value)) + esc(o.unit) + '</text>';
    s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(b.label) + '</text>';
  });
  return s + '</svg>';
}

// Horizontal bar chart, best for ranked lists. rows: [{label, value, note}]
export function hbarChart(rows, opts) {
  const o = Object.assign({ width: 720, rowH: 34, unit: '', format: null, max: null }, opts || {});
  const W = o.width, padL = 150, padR = 76, labelH = 15;
  const max = o.max || Math.max.apply(null, rows.map((r) => r.value));
  const H = rows.length * o.rowH + 8;
  const fmt = o.format || ((v) => fmtTick(v));
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Ranked bar chart">';
  rows.forEach((r, i) => {
    const y = i * o.rowH + 8;
    const w = Math.max(2, ((W - padL - padR) * r.value) / max);
    const color = PALETTE[i % PALETTE.length];
    s += '<text x="0" y="' + (y + labelH) + '" font-size="12.5" fill="' + INK + '">' + esc(r.label) + '</text>';
    s += '<rect x="' + padL + '" y="' + y + '" width="' + w.toFixed(1) + '" height="20" rx="3" fill="' + color + '"/>';
    s += '<text x="' + (padL + w + 8).toFixed(1) + '" y="' + (y + labelH) + '" font-size="12.5" font-weight="700" fill="' + INK + '">' + esc(fmt(r.value)) + esc(o.unit) + '</text>';
  });
  return s + '</svg>';
}

// Donut chart with a centre label and a legend list beside it (built by the caller).
export function donutChart(parts, opts) {
  const o = Object.assign({ size: 240, center: '', hole: 0.62 }, opts || {});
  const r = o.size / 2, cx = r, cy = r, ir = r * o.hole;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let angle = -Math.PI / 2;
  let s = '<svg viewBox="0 0 ' + o.size + ' ' + o.size + '" role="img" aria-label="Donut chart">';
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + ir * Math.cos(a1), y2 = cy + ir * Math.sin(a1);
    const x3 = cx + ir * Math.cos(a0), y3 = cy + ir * Math.sin(a0);
    const color = p.color || PALETTE[i % PALETTE.length];
    s += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' A ' + ir.toFixed(1) + ' ' + ir.toFixed(1) + ' 0 ' + large + ' 0 ' + x3.toFixed(1) + ' ' + y3.toFixed(1) + ' Z" fill="' + color + '"/>';
  });
  if (o.center) {
    s += '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">' + esc(o.center) + '</text>';
  }
  return s + '</svg>';
}

// Simple sparkline for KPI cards.
export function sparkline(values, opts) {
  const o = Object.assign({ width: 140, height: 36, color: TEAL }, opts || {});
  const W = o.width, H = o.height;
  const lo = Math.min.apply(null, values), hi = Math.max.apply(null, values);
  const span = hi - lo || 1;
  const xAt = (i) => (i * W) / (values.length - 1);
  const yAt = (v) => 3 + ((hi - v) * (H - 6)) / span;
  const pts = values.map((v, i) => xAt(i).toFixed(1) + ',' + yAt(v).toFixed(1)).join(' ');
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><polyline fill="none" stroke="' + o.color + '" stroke-width="2" points="' + pts + '"/></svg>';
}
