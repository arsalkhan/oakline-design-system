// Fails the build if any text and background pair the components use drops below WCAG AA.
import { readFileSync } from 'node:fs';

const t = JSON.parse(readFileSync(new URL('../src/tokens/tokens.json', import.meta.url)));
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// [text, background, minimum]. 4.5 for body text, 3 for large or bold UI text.
export const PAIRS = [
  ['ink', 'surface', 4.5], ['sub', 'surface', 4.5], ['ink', 'surfaceMuted', 4.5], ['sub', 'surfaceMuted', 4.5],
  ['accentText', 'surface', 4.5], ['ink', 'accentSoft', 4.5], ['sub', 'accentSoft', 4.5],
  ['onAccent', 'accent', 4.5], ['onAccentMuted', 'accent', 4.5], ['onAccent', 'accentBadge', 4.5],
  ['warn', 'warnSoft', 4.5], ['warn', 'warnBadge', 4.5], ['accentText', 'accentSoft', 4.5],
];

let failed = 0;
for (const [name, c] of Object.entries(t.color.themes)) {
  for (const [fg, bg, min] of PAIRS) {
    const r = ratio(c[fg], c[bg]);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`${ok ? 'pass' : 'FAIL'}  ${name.padEnd(9)} ${fg} on ${bg}: ${r.toFixed(2)} (needs ${min})`);
  }
}
if (failed) { console.error(`${failed} pair(s) below WCAG AA`); process.exit(1); }
console.log('All pairs meet WCAG AA.');
