import React, { useState } from 'react';
import { AppHeader, Title, Label, Body, Button, OptionCard, OptionGroup, Stepper, Stat, TotalRow, Spacer } from '../index.js';
import { PrototypeShell } from './PrototypeShell.jsx';

const OPTIONS = [
  { id: 'corner', badge: 'Current', tone: 'muted', title: 'Corner Pharmacy', description: '30 tablets · 2.1 mi', value: '$48/mo', yearly: 0 },
  { id: 'lakeside', title: 'Lakeside Pharmacy', description: '30 tablets · 0.8 mi · open until 9 pm', value: '$12/mo', yearly: 432 },
  { id: 'delivery', badge: 'Lowest', title: 'Home delivery', description: '90 tablets for $27 · arrives in 3 to 5 days', value: '$9/mo', yearly: 468 },
];

function Compare({ go, back }) {
  const [pick, setPick] = useState('delivery');
  const chosen = OPTIONS.find((o) => o.id === pick);
  return (
    <>
      <AppHeader back="Home" onBack={back} />
      <Title>Atorvastatin 40 mg</Title>
      <Body>Same medicine, same dose. Your plan covers all three.</Body>
      <OptionGroup label="Where to fill atorvastatin">
        {OPTIONS.map((o) => (
          <OptionCard key={o.id} {...o} tone={o.id === 'corner' ? 'muted' : 'outline'} checked={pick === o.id} onSelect={() => setPick(o.id)} />
        ))}
      </OptionGroup>
      <Spacer />
      <TotalRow label="You save" value={chosen.yearly ? `$${chosen.yearly} a year` : 'Nothing changes'} />
      {pick === 'corner'
        ? <Button variant="secondary" onClick={back}>Keep Corner Pharmacy</Button>
        : <Button onClick={() => go('confirm')}>Switch to {chosen.title.toLowerCase()}</Button>}
    </>
  );
}

export const screens = [
  {
    id: 'home', name: 'Home: the saving finds them',
    note: 'The card names their own medicine and the yearly saving. It only appears when the cheaper option is in-network and at least $5 a month less.',
    render: ({ go }) => (
      <>
        <AppHeader />
        <Title>Good morning, Dana</Title>
        <Label>Your medicines</Label>
        <OptionCard tone="accent" badge="Save $468 a year" title="Pay $9 a month for atorvastatin"
          description="Same medicine you take now. You pay $48 at Corner Pharmacy." onClick={() => go('compare')} />
        <OptionCard title="Atorvastatin 40 mg" description="Refill due 14 Jan" />
        <OptionCard title="Lisinopril 10 mg" description="Refill due 2 Feb · best price already" />
        <Spacer />
        <Button onClick={() => go('compare')}>See your options</Button>
      </>
    ),
  },
  {
    id: 'compare', name: 'Compare: three options, one honest view',
    note: 'Price per month makes a 30-day and a 90-day fill comparable. The current pharmacy stays on the list, so staying is a real choice. Try picking each option.',
    render: (p) => <Compare {...p} />,
  },
  {
    id: 'confirm', name: 'Confirm: the app does the paperwork',
    note: 'Moving a prescription is a request between pharmacies. The member calls no one, and the plan times the first delivery before today’s supply runs out.',
    render: ({ go, back }) => (
      <>
        <AppHeader back="Options" onBack={back} />
        <Title>We’ll move it for you</Title>
        <Body>You don’t need to call anyone. Dr. Lee doesn’t need to do anything.</Body>
        <Stepper label="What happens next" steps={[
          { status: 'done', title: 'Prescription found', detail: 'Dr. Lee · 3 refills left' },
          { status: 'now', title: 'Move it to home delivery', detail: 'We ask Corner Pharmacy today' },
          { status: 'next', title: 'First delivery', detail: 'Arrives by 10 Jan, 4 days before you run out' },
        ]} />
        <OptionCard tone="tint" title="No gap in your medicine" description="Your current pills last until 14 Jan." />
        <Spacer />
        <Button onClick={() => go('track')}>Confirm switch</Button>
        <Button variant="secondary" onClick={back}>Keep Corner Pharmacy</Button>
      </>
    ),
  },
  {
    id: 'track', name: 'Track: where is it, without a phone call',
    note: 'The tracker answers “where is my medicine?” the way a parcel tracker would.',
    render: ({ go, jump }) => (
      <>
        <AppHeader back="Home" onBack={() => jump('home')} />
        <Title>Your switch</Title>
        <Stepper label="Switch progress" steps={[
          { status: 'done', title: 'Request sent', detail: 'Mon 5 Jan' },
          { status: 'done', title: 'Corner Pharmacy moved it', detail: 'Tue 6 Jan' },
          { status: 'now', title: 'On its way', detail: 'Arrives Fri 9 Jan' },
          { status: 'next', title: 'Delivered', detail: '90 tablets · $27' },
        ]} />
        <OptionCard tone="tint" title="Next refill: 2 Apr" description="We’ll send it before you run out." />
        <Spacer />
        <Button variant="secondary" onClick={() => go('saved')}>Two months later</Button>
      </>
    ),
  },
  {
    id: 'saved', name: 'Saved: the result stays visible',
    note: 'Savings add up where the member can see them, which is what keeps them on the cheaper option.',
    render: ({ jump }) => (
      <>
        <AppHeader />
        <Title>Saved so far</Title>
        <Stat value="$117" caption="Since you switched in January" />
        <OptionCard title="Atorvastatin 40 mg" description="Home delivery · next fill 2 Apr" value="$9/mo" />
        <OptionCard title="Lisinopril 10 mg" description="Lakeside Pharmacy · best price" value="$4/mo" />
        <Spacer />
        <Button variant="secondary" onClick={() => jump('home')}>Start again</Button>
      </>
    ),
  },
];

export function SwitchAndSave() {
  return (
    <PrototypeShell theme="teal" kicker="Case study 1 · Cost saving" title="Same medicine, $468 less a year"
      summary="A member pays $48 a month for a generic that costs $9 through home delivery on the same plan. This flow shows the saving and moves the prescription for them."
      screens={screens} />
  );
}
