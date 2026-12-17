import React from 'react';

/**
 * Progress for anything that happens outside the app: a pharmacy transfer,
 * a prior approval, a question to the doctor. Tracked like a delivery.
 * status: done | now | next. Exactly one step is "now".
 */
export function Stepper({ steps, label = 'Progress' }) {
  return (
    <ol className="ok-stepper" aria-label={label}>
      {steps.map((s) => (
        <li key={s.title} className={`ok-step ok-step--${s.status}`} aria-current={s.status === 'now' ? 'step' : undefined}>
          <span className="ok-step__dot" aria-hidden="true">{s.status === 'done' ? <Check /> : null}</span>
          <span>
            <span className="ok-step__title">{s.title}</span>
            <span className="ok-sr-only">{s.status === 'done' ? ', done' : s.status === 'now' ? ', in progress' : ', not started'}</span>
            {s.detail && <span className="ok-step__detail" style={{ display: 'block' }}>{s.detail}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

const Check = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2.5 6.2 5 8.6l4.6-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
