import React from 'react';

/** Short uppercase status: CURRENT, LOWEST, APPROVED, APPEAL BY 13 MAR. Never more than four words. */
export function Badge({ tone = 'accent', children }) {
  return <span className={`ok-badge ok-badge--${tone}`}>{children}</span>;
}
