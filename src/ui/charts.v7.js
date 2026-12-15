/* 《女帝·男色经济模拟器》V7.0.0 — 纯 SVG 轻量图表引擎 (折线图 / 环形图 / 四维与六维雷达图，零重型依赖) */

export function svgLineChart(dataA = [12, 18, 15, 24, 30, 28, 38], dataB = [8, 9, 10, 11, 13, 12, 14], w = 300, h = 110) {
  const all = [...dataA, ...dataB, 1];
  const maxVal = Math.max(...all);
  const minVal = Math.min(0, ...all);
  const span = Math.max(1, maxVal - minVal);
  const pad = 10;

  const toPoints = arr => arr.map((v, i) => {
    const x = pad + (i / Math.max(1, arr.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - minVal) / span) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;" aria-hidden="true">
      <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
      <polyline fill="none" stroke="#8C857B" stroke-width="1.8" stroke-dasharray="3 3" points="${toPoints(dataB)}"/>
      <polyline fill="none" stroke="#D4AF37" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${toPoints(dataA)}"/>
    </svg>
  `;
}

export function svgDonutChart(segments = [{ label: '散客', val: 50, color: '#8C857B' }, { label: '会员', val: 30, color: '#D4AF37' }, { label: '黑金VIP', val: 20, color: '#E56B8B' }], size = 120) {
  const total = Math.max(1, segments.reduce((s, x) => s + (x.val || 0), 0));
  const r = 40;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const arcs = segments.map(seg => {
    const frac = (seg.val || 0) / total;
    const len = frac * circ;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="${seg.color}" stroke-width="14" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += len;
    return el;
  }).join('');

  return `
    <svg viewBox="0 0 ${size} ${size}" style="width:${size}px;height:${size}px;display:block;" aria-hidden="true">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="rgba(255,255,255,0.06)" stroke-width="14"/>
      ${arcs}
    </svg>
  `;
}

export function svgRadarChart(axes = [{ label: '颜值', val: 80 }, { label: '身材', val: 75 }, { label: '情商', val: 70 }, { label: '技能', val: 65 }, { label: '体能', val: 85 }, { label: '人气', val: 55 }], size = 190, strokeColor = '#D4AF37', fillColor = 'rgba(212,175,55,0.25)') {
  const n = Math.max(3, axes.length);
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.34;

  const pt = (idx, ratio) => {
    const ang = -Math.PI / 2 + (2 * Math.PI * idx) / n;
    return [cx + Math.cos(ang) * maxR * ratio, cy + Math.sin(ang) * maxR * ratio];
  };

  const rings = [0.33, 0.66, 1.0].map(r => {
    const pts = axes.map((_, i) => pt(i, r).map(v => v.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`;
  }).join('');

  const spokes = axes.map((_, i) => {
    const [x, y] = pt(i, 1.0);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`;
  }).join('');

  const dataPts = axes.map((a, i) => {
    const ratio = Math.max(0.05, Math.min(1, (Number(a.val) || 0) / 100));
    return pt(i, ratio).map(v => v.toFixed(1)).join(',');
  }).join(' ');

  const labels = axes.map((a, i) => {
    const [x, y] = pt(i, 1.24);
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="#ACA396" font-size="9.5" text-anchor="middle" dominant-baseline="middle">${a.label} ${Math.round(a.val || 0)}</text>`;
  }).join('');

  return `
    <svg viewBox="0 0 ${size} ${size}" style="width:${size}px;height:${size}px;display:block;margin:0 auto;" aria-hidden="true">
      ${rings}${spokes}
      <polygon points="${dataPts}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="2"/>
      ${labels}
    </svg>
  `;
}
