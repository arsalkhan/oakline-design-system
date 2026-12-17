import React from 'react';

/** Presentation frame used by the prototypes and the screen stories. Not shipped in the app itself. */
export function PhoneFrame({ theme, children, label }) {
  return (
    <div className="ok-root ok-phone" data-theme={theme} role="group" aria-label={label}>
      <div className="ok-phone__status" aria-hidden="true">
        <span>9:41</span>
        <span>●●● ▮</span>
      </div>
      <main className="ok-screen">{children}</main>
    </div>
  );
}

/** Pushes the actions to the bottom of the screen, within thumb reach. */
export const Spacer = () => <div className="ok-spacer" aria-hidden="true" />;
