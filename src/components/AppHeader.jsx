import React from 'react';

/**
 * Top of every screen. The home tab shows the Oakline wordmark; every other screen
 * shows a back link that names where it goes, so members never guess what "back" means.
 */
export function AppHeader({ back, onBack }) {
  if (!back) return <div className="ok-brand" aria-label="Oakline">oakline</div>;
  return (
    <button type="button" className="ok-back" onClick={onBack}>
      <span aria-hidden="true">‹</span> {back}
    </button>
  );
}
