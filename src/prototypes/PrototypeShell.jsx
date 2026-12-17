import React, { useState } from 'react';
import { PhoneFrame } from '../components/PhoneFrame.jsx';
import './prototype.css';

/**
 * Clickable prototype: the phone works like the app, and the side panel says
 * what each screen is for, like a presenter's notes.
 */
export function PrototypeShell({ theme, kicker, title, summary, screens, start }) {
  const [history, setHistory] = useState([start || screens[0].id]);
  const current = history[history.length - 1];
  const screen = screens.find((s) => s.id === current);
  const go = (id) => setHistory((h) => [...h, id]);
  const back = () => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
  const jump = (id) => setHistory([id]);
  const index = screens.findIndex((s) => s.id === current);

  return (
    <div className="ok-root ok-proto" data-theme={theme}>
      <PhoneFrame theme={theme} label={`${title}, screen: ${screen.name}`}>
        {screen.render({ go, back, jump })}
      </PhoneFrame>
      <aside className="ok-proto__panel" aria-label="About this prototype">
        <span className="ok-proto__kicker">{kicker}</span>
        <h2 className="ok-proto__title">{title}</h2>
        <p className="ok-proto__note">{summary}</p>
        <div className="ok-proto__now" aria-live="polite">
          <h3>{index + 1}. {screen.name}</h3>
          <p className="ok-proto__note">{screen.note}</p>
        </div>
        <nav aria-label="Screens">
          <ol className="ok-proto__list">
            {screens.map((s, i) => (
              <li key={s.id}>
                <button type="button" aria-current={s.id === current} onClick={() => jump(s.id)}>
                  {i + 1}. {s.name}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <p className="ok-proto__fine">
          Concept project. Oakline is a fictional health plan. Every name, medicine, price and pharmacy is invented.
        </p>
      </aside>
    </div>
  );
}
