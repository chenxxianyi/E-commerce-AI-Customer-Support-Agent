// Tiny SVG DSL for the illustrated handbook. All colours come from the page theme
// variables so diagrams follow the theme switcher (IKB / lemon / lemon-green / safety-orange).

export const FONT = "Inter, 'Segoe UI', 'Microsoft YaHei', 'PingFang SC', 'Noto Sans SC', sans-serif";
export const MONO = "'JetBrains Mono', 'Cascadia Mono', Consolas, 'Courier New', monospace";

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function paint(fill) {
  if (!fill || fill === 'currentColor') return 'fill="currentColor"';
  return `style="fill:${fill}"`;
}

function strokePaint(stroke) {
  if (!stroke || stroke === 'currentColor') return 'stroke="currentColor"';
  return `style="stroke:${stroke}"`;
}

export function text(x, y, str, o = {}) {
  const {
    size = 14, weight = 400, fill = 'currentColor', anchor = 'start',
    mono = false, opacity, spacing, family, italic = false,
  } = o;
  const attrs = [
    `x="${x}"`, `y="${y}"`, `font-size="${size}"`, `font-weight="${weight}"`,
    `text-anchor="${anchor}"`,
    `font-family="${family || (mono ? MONO : FONT)}"`,
  ];
  if (fill === 'currentColor') attrs.push('fill="currentColor"');
  else attrs.push(`style="fill:${fill}"`);
  if (opacity !== undefined) attrs.push(`opacity="${opacity}"`);
  if (spacing !== undefined) attrs.push(`letter-spacing="${spacing}"`);
  if (italic) attrs.push('font-style="italic"');
  return `<text ${attrs.join(' ')}>${esc(str)}</text>`;
}

export function rect(x, y, w, h, o = {}) {
  const { fill = 'var(--paper)', opacity, stroke, sw = 1, dash } = o;
  let attrs = `x="${x}" y="${y}" width="${w}" height="${h}"`;
  attrs += fill === 'none' ? ' fill="none"' : ' ' + paint(fill);
  if (stroke) attrs += ' ' + strokePaint(stroke) + ` stroke-width="${sw}"`;
  if (opacity !== undefined) attrs += ` opacity="${opacity}"`;
  if (dash) attrs += ` stroke-dasharray="${dash}"`;
  return `<rect ${attrs}/>`;
}

export function circle(cx, cy, r, o = {}) {
  const { fill = 'var(--paper)', opacity, stroke, sw = 1 } = o;
  let attrs = `cx="${cx}" cy="${cy}" r="${r}"`;
  attrs += fill === 'none' ? ' fill="none"' : ' ' + paint(fill);
  if (stroke) attrs += ' ' + strokePaint(stroke) + ` stroke-width="${sw}"`;
  if (opacity !== undefined) attrs += ` opacity="${opacity}"`;
  return `<circle ${attrs}/>`;
}

export function line(x1, y1, x2, y2, o = {}) {
  const { stroke = 'currentColor', sw = 1.4, dash, opacity, cap = 'butt' } = o;
  let attrs = `x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${strokePaint(stroke)} stroke-width="${sw}" stroke-linecap="${cap}"`;
  if (dash) attrs += ` stroke-dasharray="${dash}"`;
  if (opacity !== undefined) attrs += ` opacity="${opacity}"`;
  return `<line ${attrs}/>`;
}

export function path(d, o = {}) {
  const { fill = 'none', stroke = 'currentColor', sw = 1.6, dash, markerEnd, opacity, markerStart } = o;
  let attrs = `d="${d}"`;
  attrs += fill === 'none' ? ' fill="none"' : ' ' + paint(fill);
  if (stroke) attrs += ' ' + strokePaint(stroke) + ` stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"`;
  if (dash) attrs += ` stroke-dasharray="${dash}"`;
  if (markerEnd) attrs += ` marker-end="url(#${markerEnd})"`;
  if (markerStart) attrs += ` marker-start="url(#${markerStart})"`;
  if (opacity !== undefined) attrs += ` opacity="${opacity}"`;
  return `<path ${attrs}/>`;
}

export function defs(id) {
  const m = (name, color) =>
    `<marker id="${id}-${name}" viewBox="0 0 10 10" refX="8.2" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" style="fill:${color}"/></marker>`;
  return `<defs>${m('arrow', 'var(--ink)')}${m('arrow-accent', 'var(--accent)')}${m('arrow-paper', 'var(--paper)')}${m('arrow-muted', 'var(--muted)')}${m('arrow-grey', 'var(--grey-3)')}</defs>`;
}

export function arrow(x1, y1, x2, y2, o = {}) {
  const { id, color = 'ink', sw = 1.6, dash } = o;
  const name = color === 'ink' ? 'arrow' : `arrow-${color}`;
  const stroke = color === 'ink' ? 'currentColor' : `var(--${color})`;
  return line(x1, y1, x2, y2, { stroke, sw, dash, cap: 'round' }).replace('/>', ` marker-end="url(#${id}-${name})"/>`);
}

export function curveArrow(id, d, o = {}) {
  const { color = 'ink', sw = 1.6, dash } = o;
  const name = color === 'ink' ? 'arrow' : `arrow-${color}`;
  const stroke = color === 'ink' ? 'currentColor' : `var(--${color})`;
  return path(d, { stroke, sw, dash, markerEnd: `${id}-${name}` });
}

export function svg(id, h, children, aria = '') {
  return `<svg viewBox="0 0 720 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(aria)}" font-family="${FONT}">${defs(id)}${children.join('')}</svg>`;
}

/** Figure title block. Returns { svg, nextY }. */
export function header(kicker, title, subtitle) {
  const parts = [];
  parts.push(text(28, 30, kicker, { size: 10.5, weight: 700, mono: true, fill: 'var(--accent-ink)', spacing: 1.6 }));
  parts.push(text(28, 65, title, { size: 24, weight: 700 }));
  let nextY = 86;
  if (subtitle) {
    parts.push(text(28, 91, subtitle, { size: 12.5, fill: 'var(--muted)' }));
    nextY = 108;
  }
  return { svg: parts.join(''), nextY };
}

/** Approximate text wrapping: CJK/full-width = 1em, ASCII word chunks = 0.56em per char. */
export function wrapLines(str, maxWidth, fontSize) {
  const tokens = [];
  const re = /[A-Za-z0-9_#./%+\-–—:]+|\s+|[\s\S]/gu;
  let m;
  while ((m = re.exec(String(str))) !== null) tokens.push(m[0]);
  const widthOf = (t) => {
    if (/^\s+$/.test(t)) return fontSize * 0.34;
    if (/^[A-Za-z0-9_#./%+\-–—:]+$/.test(t)) return t.length * fontSize * 0.56;
    return fontSize;
  };
  const lines = [];
  let cur = '';
  let curW = 0;
  // CJK kinsoku: closing punctuation must not start a line; opening brackets must not end one.
  const NO_LINE_START = /^[，。、；：？！）】》」』”’…,.;:?!)\]}%]/;
  for (const t of tokens) {
    const w = widthOf(t);
    const mustStay = cur && NO_LINE_START.test(t);
    if (cur && curW + w > maxWidth && !mustStay) {
      lines.push(cur.trimEnd());
      cur = /^\s+$/.test(t) ? '' : t;
      curW = cur ? w : 0;
    } else {
      cur += t;
      curW += w;
    }
  }
  if (cur.trim()) lines.push(cur.trimEnd());
  // opening brackets / quotes should not dangle at the end of a line: move them to the next line
  const OPEN_END = /[（【《「『“‘(\[{]$/;
  for (let i = 0; i < lines.length - 1; i++) {
    const m = lines[i].match(/[（【《「『“‘(\[{]$/);
    if (m) {
      lines[i] = lines[i].slice(0, -1).trimEnd();
      lines[i + 1] = m[0] + lines[i + 1];
    }
  }
  return lines.length ? lines : [''];
}

/** Paragraph/copy block. Returns { svg, nextY }. */
export function para(x, y, str, o = {}) {
  const {
    maxWidth = 200, size = 12.5, weight = 400, fill = 'currentColor',
    lineHeight = Math.round(size * 1.55), anchor = 'start', mono = false, spacing,
  } = o;
  const lines = Array.isArray(str) ? str : wrapLines(str, maxWidth, size);
  const out = lines.map((ln, i) => text(x, y + i * lineHeight, ln, { size, weight, fill, anchor, mono, spacing }));
  return { svg: out.join(''), nextY: y + lines.length * lineHeight };
}

/** Small square bullet list. Returns { svg, nextY }. */
export function bullets(x, y, items, o = {}) {
  const {
    maxWidth = 180, size = 12, fill = 'currentColor', gap = 0,
    lineHeight = Math.round(size * 1.5), bulletFill = 'var(--accent)', indent = 11,
  } = o;
  const out = [];
  let curY = y;
  for (const item of items) {
    const lines = Array.isArray(item) ? item : wrapLines(item, maxWidth - indent, size);
    out.push(rect(x, curY - size * 0.82, 4, 4, { fill: bulletFill }));
    for (let i = 0; i < lines.length; i++) {
      out.push(text(x + indent, curY + i * lineHeight, lines[i], { size, weight: 400, fill }));
    }
    curY += lines.length * lineHeight + gap;
  }
  return { svg: out.join(''), nextY: curY };
}

/** Pill / label. */
export function tag(x, y, w, h, label, o = {}) {
  const { fill = 'var(--ink)', color = 'var(--paper)', size = 11, weight = 700, mono = false, stroke, align = 'center', spacing } = o;
  const out = [rect(x, y, w, h, { fill, stroke, sw: 1 })];
  const tx = align === 'center' ? x + w / 2 : x + 10;
  out.push(text(tx, y + h / 2 + size * 0.36, label, { size, weight, fill: color, mono, anchor: align === 'center' ? 'middle' : 'start', spacing }));
  return out.join('');
}

/**
 * A card with title / body / optional kicker. Returns { svg, nextY }.
 * height is fixed; text is wrapped inside.
 */
export function card(x, y, w, h, o = {}) {
  const {
    fill = 'var(--paper)', title, kicker, body, bodySize = 12, titleSize = 15,
    pad = 12, accentBar = false, titleFill = 'currentColor', bodyFill = 'currentColor',
    kickerFill = 'var(--muted)', lineHeight = Math.round(bodySize * 1.55), bodyGap = 8,
    align = 'start', titleWeight = 700,
  } = o;
  const out = [rect(x, y, w, h, { fill })];
  if (accentBar) out.push(rect(x, y, w, 4, { fill: 'var(--accent)' }));
  let tx = x + pad;
  let anchor = 'start';
  if (align === 'center') { tx = x + w / 2; anchor = 'middle'; }
  let cy = y + pad + 12;
  if (kicker) {
    out.push(text(tx, cy, kicker, { size: 10, weight: 700, mono: true, fill: kickerFill, anchor, spacing: 1.1 }));
    cy += 17;
  }
  if (title) {
    const tlines = Array.isArray(title) ? title : wrapLines(title, w - pad * 2, titleSize);
    for (const ln of tlines) {
      out.push(text(tx, cy + (anchor === 'middle' ? 0 : 0), ln, { size: titleSize, weight: titleWeight, fill: titleFill, anchor }));
      cy += Math.round(titleSize * 1.35);
    }
  }
  if (body) {
    cy += bodyGap - 4;
    const blines = Array.isArray(body) ? body : wrapLines(body, w - pad * 2, bodySize);
    for (const ln of blines) {
      out.push(text(tx, cy, ln, { size: bodySize, weight: 400, fill: bodyFill, anchor }));
      cy += lineHeight;
    }
  }
  return { svg: out.join(''), nextY: y + h };
}

/** Horizontal connector with optional small centered label. */
export function hlink(id, x1, x2, y, label, color = 'ink') {
  const out = [];
  if (x2 > x1) out.push(arrow(x1, y, x2, y, { id, color }));
  else out.push(arrow(x1, y, x2, y, { id, color }));
  if (label) out.push(text((x1 + x2) / 2, y - 6, label, { size: 10, weight: 600, fill: 'var(--muted)', anchor: 'middle' }));
  return out.join('');
}

export function shadowlessNote(x, y, label, body, o = {}) {
  const { w = 660, size = 12.5, labelFill = 'var(--accent-ink)' } = o;
  const out = [rect(x, y, w, 44, { fill: 'var(--accent-soft)' })];
  out.push(text(x + 14, y + 18, label, { size: 10.5, weight: 700, mono: true, fill: labelFill, spacing: 1.2 }));
  out.push(text(x + 14, y + 35, body, { size, weight: 500 }));
  return out.join('');
}
