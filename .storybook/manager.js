import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Oakline Health design system',
    colorPrimary: '#0F6E66',
    colorSecondary: '#0F6E66',
    fontBase: "'Inter', system-ui, sans-serif",
  }),
});
