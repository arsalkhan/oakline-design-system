import React from 'react';

/**
 * One primary action per screen. A secondary button is the calm alternative
 * (keep my pharmacy, edit the message) and never competes with the primary.
 */
export function Button({ variant = 'primary', children, ...rest }) {
  return (
    <button type="button" className={`ok-button ok-button--${variant}`} {...rest}>
      {children}
    </button>
  );
}
