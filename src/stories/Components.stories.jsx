import React, { useState } from 'react';
import { AppHeader, Title, Label, Body, Button, Badge, OptionCard, OptionGroup, Stepper, Stat, TotalRow, ProgressBar } from '../index.js';

export default { title: 'Components' };

export const ButtonStory = {
  name: 'Button',
  render: (args) => <div className="ok-stack"><Button {...args}>Switch to home delivery</Button><Button variant="secondary">Keep Corner Pharmacy</Button></div>,
  parameters: { docs: { description: { story: 'One primary action per screen, at the bottom within thumb reach. The secondary is the calm alternative and never competes with it.' } } },
};

export const BadgeStory = {
  name: 'Badge',
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Badge tone="accent">Lowest</Badge><Badge tone="neutral">Current</Badge><Badge tone="warn">Appeal by 13 Mar</Badge>
      <span style={{ background: 'var(--ok-color-accent)', padding: 6, borderRadius: 8 }}><Badge tone="on-accent">Approved</Badge></span>
    </div>
  ),
};

export const OptionCardTones = {
  name: 'Option card: tones',
  render: () => (
    <div className="ok-stack">
      <OptionCard title="Lakeside Pharmacy" description="30 tablets · 0.8 mi · open until 9 pm" value="$12/mo" />
      <OptionCard tone="muted" badge="Current" title="Corner Pharmacy" description="30 tablets · 2.1 mi" value="$48/mo" />
      <OptionCard tone="tint" title="No gap in your medicine" description="Your current pills last until 14 Jan." />
      <OptionCard tone="warn" badge="Just now" title="Your plan needs approval first" description="You have three ways forward." />
      <OptionCard tone="accent" badge="Save $468 a year" title="Pay $9 a month for atorvastatin" description="Same medicine you take now." />
    </div>
  ),
  parameters: { docs: { description: { story: 'Tone carries meaning: outline is a neutral option, muted is the current state, tint reassures, warn needs attention, accent is the one recommendation on the screen.' } } },
};

export const OptionCardChoice = {
  name: 'Option card: single choice',
  render: () => {
    const [pick, setPick] = useState('delivery');
    return (
      <OptionGroup label="Where to fill atorvastatin">
        <OptionCard badge="Current" title="Corner Pharmacy" description="30 tablets · 2.1 mi" value="$48/mo" checked={pick === 'corner'} onSelect={() => setPick('corner')} />
        <OptionCard title="Lakeside Pharmacy" description="0.8 mi · open until 9 pm" value="$12/mo" checked={pick === 'lakeside'} onSelect={() => setPick('lakeside')} />
        <OptionCard badge="Lowest" title="Home delivery" description="Arrives in 3 to 5 days" value="$9/mo" checked={pick === 'delivery'} onSelect={() => setPick('delivery')} />
      </OptionGroup>
    );
  },
  parameters: { docs: { description: { story: 'Cards become a radio group when the member picks one. Arrow keys and screen readers treat it as a single choice. The current option always stays on the list.' } } },
};

export const StepperStory = {
  name: 'Stepper',
  render: () => (
    <Stepper label="Approval progress" steps={[
      { status: 'done', title: 'Request sent to Dr. Lee', detail: 'Mon 12 Jan, 4:10 pm' },
      { status: 'now', title: 'Plan review', detail: 'Decision expected by Thu 15 Jan' },
      { status: 'next', title: 'Pharmacy fills it', detail: 'We’ll tell you when it’s ready' },
    ]} />
  ),
  parameters: { docs: { description: { story: 'For anything that happens outside the app. Exactly one step is in progress, and every step has a date or an expected date.' } } },
};

export const Metrics = {
  render: () => (
    <div className="ok-stack">
      <Stat value="$142" caption="Estimated for this fill at Lakeside Pharmacy" />
      <ProgressBar value={0.57} label="Deductible used: $860 of $1,500" />
      <TotalRow label="You save" value="$468 a year" />
    </div>
  ),
};

export const HeaderAndType = {
  name: 'Header and type',
  render: () => (
    <div className="ok-stack">
      <AppHeader /><AppHeader back="Ways to pay less" onBack={() => {}} />
      <Title>Velmora needs approval first</Title>
      <Label>What you can do now</Label>
      <Body>Your plan covers Velmora once your doctor confirms why you need it.</Body>
    </div>
  ),
};
