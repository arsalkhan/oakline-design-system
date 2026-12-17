import React from 'react';
import tokens from '../tokens/tokens.json';

export default { title: 'Foundations', parameters: { layout: 'fullscreen', a11y: { test: 'todo' } } };

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const page = { padding: 32, fontFamily: "'Inter', sans-serif", color: '#16191C' };

export const Colors = () => (
  <div style={page} className="ok-root">
    <h1 style={{ marginTop: 0 }}>Colour</h1>
    <p style={{ maxWidth: 640, lineHeight: 1.5 }}>Three themes, one per case study, share the same token names. Components only ever use tokens, so a theme switch needs no component change.</p>
    {Object.entries(tokens.color.themes).map(([name, c]) => (
      <section key={name} style={{ marginBottom: 32 }}>
        <h2 style={{ textTransform: 'capitalize', marginBottom: 4 }}>{name}</h2>
        <p style={{ marginTop: 0, color: '#47484A' }}>{c.$description}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
          {Object.entries(c).filter(([k]) => !k.startsWith('$')).map(([k, v]) => (
            <div key={k} style={{ border: '1px solid #e5e5e5', borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ height: 56, background: v }} />
              <div style={{ padding: '8px 10px', fontSize: 12 }}><strong>{k}</strong><br />{v}</div>
            </div>
          ))}
        </div>
      </section>
    ))}
  </div>
);

const PAIRS = [['ink', 'surface'], ['sub', 'surface'], ['accentText', 'surface'], ['onAccent', 'accent'], ['onAccentMuted', 'accent'], ['warn', 'warnSoft'], ['ink', 'accentSoft']];
export const Contrast = () => (
  <div style={page}>
    <h1 style={{ marginTop: 0 }}>Contrast</h1>
    <p style={{ maxWidth: 640, lineHeight: 1.5 }}>Every text and background pair the components use, measured against WCAG AA (4.5:1). The build fails if any pair drops below it. The charcoal theme uses dark text on yellow and a darker gold for links, because white on that yellow only reaches about 2.8:1.</p>
    <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
      <thead><tr>{['Pair', ...Object.keys(tokens.color.themes)].map((h) => <th key={h} style={{ textAlign: 'left', padding: '8px 16px 8px 0', textTransform: 'capitalize' }}>{h}</th>)}</tr></thead>
      <tbody>
        {PAIRS.map(([fg, bg]) => (
          <tr key={fg + bg} style={{ borderTop: '1px solid #eee' }}>
            <td style={{ padding: '8px 16px 8px 0' }}>{fg} on {bg}</td>
            {Object.values(tokens.color.themes).map((c, i) => (
              <td key={i} style={{ padding: '8px 16px 8px 0' }}>
                <span style={{ background: c[bg], color: c[fg], padding: '4px 10px', borderRadius: 6, border: '1px solid #eee', marginRight: 8 }}>Aa</span>
                {ratio(c[fg], c[bg]).toFixed(1)}:1
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Typography = () => (
  <div style={page} className="ok-root">
    <h1 style={{ marginTop: 0 }}>Type</h1>
    <p style={{ maxWidth: 640, lineHeight: 1.5 }}>Inter, six steps. Display is for one number per screen. Body never goes below 14px, because many members read with reading glasses.</p>
    {Object.entries(tokens.font).filter(([k]) => k !== 'family').map(([k, s]) => (
      <div key={k} style={{ display: 'flex', gap: 24, alignItems: 'baseline', padding: '12px 0', borderTop: '1px solid #eee' }}>
        <code style={{ width: 90 }}>{k}</code>
        <code style={{ width: 150, color: '#47484A' }}>{s.size} / {s.weight} / {s.lineHeight}</code>
        <span style={{ fontSize: s.size, fontWeight: s.weight, lineHeight: s.lineHeight }}>{k === 'display' ? '$142' : 'Same medicine, $468 less a year'}</span>
      </div>
    ))}
  </div>
);

export const SpacingAndRadius = () => (
  <div style={page}>
    <h1 style={{ marginTop: 0 }}>Spacing and radius</h1>
    <p>A 4px base. Cards sit 12px apart; screens have 20px side padding; touch targets are at least {tokens.size.touchTarget}.</p>
    {Object.entries(tokens.space).map(([k, v]) => (
      <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '8px 0' }}>
        <code style={{ width: 80 }}>space-{k}</code><div style={{ width: v, height: 16, background: '#0F6E66', borderRadius: 3 }} /><span>{v}</span>
      </div>
    ))}
    <div style={{ display: 'flex', gap: 24, marginTop: 24 }}>
      {Object.entries(tokens.radius).map(([k, v]) => (
        <div key={k} style={{ textAlign: 'center' }}>
          <div style={{ width: 72, height: 72, border: '2px solid #0F6E66', borderRadius: v }} />
          <code>{k} {v}</code>
        </div>
      ))}
    </div>
  </div>
);
