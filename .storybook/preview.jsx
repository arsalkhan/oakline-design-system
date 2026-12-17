import React from 'react';
import '../src/index.js';

/** @type { import('@storybook/react').Preview } */
export default {
  globalTypes: {
    theme: {
      description: 'Oakline theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'teal', title: 'Teal: Same medicine' },
          { value: 'plum', title: 'Plum: Denied at the counter' },
          { value: 'charcoal', title: 'Charcoal: Know the price' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'teal' },
  decorators: [
    (Story, ctx) =>
      ctx.parameters.layout === 'fullscreen' ? (
        <Story />
      ) : (
        <div className="ok-root" data-theme={ctx.globals.theme} style={{ maxWidth: 360 }}>
          <Story />
        </div>
      ),
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    a11y: { test: 'error' },
    options: {
      storySort: { order: ['Introduction', 'Foundations', 'Components', 'Prototypes'] },
    },
  },
};
