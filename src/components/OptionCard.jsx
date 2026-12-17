import React from 'react';
import { Badge } from './Badge.jsx';

const badgeTone = { accent: 'on-accent', warn: 'warn', tint: 'accent', outline: 'accent', muted: 'neutral', selected: 'accent' };

/**
 * The workhorse of the system: a medicine, a pharmacy, a price or a way forward.
 * Tones carry meaning, not decoration:
 * - outline: a neutral option
 * - tint: reassurance ("no gap in your medicine")
 * - muted: the current state or a fact
 * - warn: something needs attention, never used for prices
 * - accent: the one recommendation on the screen
 * Pass `checked` and `onSelect` inside an OptionGroup to make it a radio choice.
 */
export function OptionCard({ tone = 'outline', badge, title, description, value, checked, onSelect, onClick }) {
  const selectable = typeof checked === 'boolean';
  const interactive = selectable || onClick;
  const content = (
    <>
      {selectable && <span className="ok-card__check" aria-hidden="true" />}
      <span className="ok-card__main">
        {badge && <Badge tone={badgeTone[tone]}>{badge}</Badge>}
        <span className="ok-card__title">{title}</span>
        {description && <span className="ok-card__desc">{description}</span>}
      </span>
      {value && <span className="ok-card__value">{value}</span>}
    </>
  );
  const cls = `ok-card ok-card--${tone}${interactive ? ' ok-card--interactive' : ''}`;
  if (selectable) {
    return (
      <button type="button" role="radio" aria-checked={checked} className={cls} onClick={onSelect}>
        {content}
      </button>
    );
  }
  if (onClick) return <button type="button" className={cls} onClick={onClick}>{content}</button>;
  return <div className={cls}>{content}</div>;
}

/** Wraps selectable OptionCards as one radio group with a visible label. */
export function OptionGroup({ label, children }) {
  return (
    <div className="ok-radio-group" role="radiogroup" aria-label={label}>
      {children}
    </div>
  );
}
