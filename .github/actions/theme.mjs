// The weekly seed sets the palette for About and Interests (art) and Projects (paper).
// It also generates the artwork on About.

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isoWeek(date) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return { year: d.getUTCFullYear(), week: Math.ceil(((d - yearStart) / 864e5 + 1) / 7) };
}

function hslToRgb(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)].map(v => Math.round(v * 255));
}
const hex = rgb => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');
function luminance([r, g, b]) {
  const c = [r, g, b].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
}
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

// move a text colour's lightness until it reaches the target contrast on its background
function readable(h, s, l, bg, target) {
  for (let i = 0; i < 100 && contrast(hslToRgb(h, s, l), bg) < target; i++) l = Math.max(0, l - 1);
  return hex(hslToRgb(h, s, l));
}

// hue families that read as calm and printed-paper-like when desaturated
const FAMILIES = [212, 196, 168, 150, 32, 18, 262, 340];

export function makeTheme(date = new Date()) {
  const { year, week } = isoWeek(date);
  const seed = (year * 100 + week) * 2654435761 >>> 0;
  const r = rng(seed);
  const hue = (FAMILIES[Math.floor(r() * FAMILIES.length)] + (r() - .5) * 16 + 360) % 360;
  const accentHue = (hue + (r() < .5 ? 150 : 200) + (r() - .5) * 20) % 360;

  const tone = (bgL, bgS) => {
    const bg = hslToRgb(hue, bgS, bgL);
    return {
      paper: hex(bg),
      raised: hex(hslToRgb(hue, bgS, bgL + 2)),
      ink: readable(hue, 28, 18, bg, 13),
      soft: readable(hue, 12, 36, bg, 7),
      faint: readable(hue, 8, 48, bg, 4.6),
      rule: hex(hslToRgb(hue, 16, bgL - 9)),
      line: hex(hslToRgb(hue, 34, 28)),
      accent: readable(accentHue, 62, 44, bg, 4.6),
    };
  };

  return {
    week: `${year}-W${String(week).padStart(2, '0')}`,
    seed,
    hue: Math.round(hue),
    accentHue: Math.round(accentHue),
    tones: {
      art: tone(94, 24),
      paper: tone(98, 10),
    },
  };
}
