import React from 'react';

/** One large figure with what it means. The number is never shown without its reason. */
export function Stat({ value, caption }) {
  return (
    <div>
      <p className="ok-stat__value">{value}</p>
      <p className="ok-caption">{caption}</p>
    </div>
  );
}

/** A summed result, such as the yearly saving under a comparison. */
export function TotalRow({ label, value }) {
  return (
    <div className="ok-total">
      <span className="ok-label">{label}</span>
      <span className="ok-total__value">{value}</span>
    </div>
  );
}

/** Deductible or any amount used of a total. value is 0 to 1. */
export function ProgressBar({ value, label }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div className="ok-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      <div className="ok-progress__fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
