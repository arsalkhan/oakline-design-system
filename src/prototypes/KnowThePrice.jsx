import React from 'react';
import { AppHeader, Title, Label, Body, Button, OptionCard, Stepper, Stat, ProgressBar, Spacer } from '../index.js';
import { PrototypeShell } from './PrototypeShell.jsx';

export const screens = [
  {
    id: 'estimate', name: 'Estimate: the price the day it’s prescribed',
    note: 'When a doctor sends a new prescription, the app shows what this fill will cost before the member goes. The number always comes with its reason. Tap the reason card.',
    render: ({ go }) => (
      <>
        <AppHeader />
        <Label as="p">New from Dr. Lee today</Label>
        <Title>Pulmira inhaler</Title>
        <Stat value="$142" caption="Estimated for this fill at Lakeside Pharmacy" />
        <OptionCard tone="tint" title="Why it costs this much"
          description="You’ve paid $860 of your $1,500 deductible. After $640 more, Pulmira costs $40." onClick={() => go('deductible')} />
        <Spacer />
        <Button onClick={() => go('options')}>See ways to pay less</Button>
        <Button variant="secondary" onClick={() => go('sent')}>Fill at Lakeside</Button>
      </>
    ),
  },
  {
    id: 'options', name: 'Options: ranked by what changes',
    note: 'Options that keep the same medicine come first. A different medicine always needs the doctor, so it’s a question to send, not a switch.',
    render: ({ go, back }) => (
      <>
        <AppHeader back="Pulmira inhaler" onBack={back} />
        <Title>Ways to pay less</Title>
        <Label>Same medicine</Label>
        <OptionCard tone="selected" title="Home delivery, 90 days" description="3 inhalers for $380 · arrives in 3 to 5 days" value="$127/mo" />
        <OptionCard tone="muted" badge="Current" title="Lakeside Pharmacy" description="1 inhaler · 0.8 mi" value="$142" />
        <Label>Ask your doctor</Label>
        <OptionCard tone="accent" badge="Preferred on your plan" title="Brezavent inhaler" description="A covered option Dr. Lee can choose instead." value="$45" />
        <Spacer />
        <Button onClick={() => go('ask')}>Send Dr. Lee a question</Button>
      </>
    ),
  },
  {
    id: 'deductible', name: 'Deductible: a countdown, not a mystery',
    note: 'One bar answers “how much is left?” and shows when prices drop, so members can plan instead of skipping a fill.',
    render: ({ back }) => (
      <>
        <AppHeader back="Pulmira inhaler" onBack={back} />
        <Title>Your deductible</Title>
        <Stat value="$640 left" caption="of $1,500 for 2027" />
        <ProgressBar value={0.57} label="Deductible used: $860 of $1,500" />
        <Label>After that, you pay</Label>
        <OptionCard title="Pulmira inhaler" description="Instead of $142 today" value="$40" />
        <OptionCard title="Lisinopril 10 mg" description="Already low" value="$5" />
        <OptionCard tone="muted" title="Resets on 1 Jan 2028" description="We’ll remind you in December." />
      </>
    ),
  },
  {
    id: 'ask', name: 'Ask: the question, already written',
    note: 'The app writes the question in the member’s words and sends it through the doctor’s portal. Nothing changes until the doctor replies.',
    render: ({ go, back }) => (
      <>
        <AppHeader back="Ways to pay less" onBack={back} />
        <Title>Question for Dr. Lee</Title>
        <OptionCard tone="muted" title="“Could I use Brezavent instead of Pulmira? It’s preferred on my plan and costs $45 instead of $142.”" />
        <Body>We’ll send this through your doctor’s patient portal. You don’t have to change anything until they reply.</Body>
        <Spacer />
        <Button onClick={() => go('sent')}>Send question</Button>
        <Button variant="secondary" onClick={back}>Edit message</Button>
      </>
    ),
  },
  {
    id: 'sent', name: 'Waiting: with a fallback',
    note: 'While the doctor decides, filling today stays one tap away, so nobody goes without their inhaler.',
    render: ({ jump }) => (
      <>
        <AppHeader back="Home" onBack={() => jump('estimate')} />
        <Title>Pulmira inhaler</Title>
        <Stepper label="Question progress" steps={[
          { status: 'done', title: 'Question sent to Dr. Lee', detail: 'Today, 3:20 pm' },
          { status: 'now', title: 'Waiting for a reply', detail: 'Most replies come within 2 days' },
          { status: 'next', title: 'Fill the one you choose', detail: 'We’ll show the price again first' },
        ]} />
        <OptionCard tone="tint" title="Need it sooner?" description="You can still fill Pulmira today for $142." />
        <Spacer />
        <Button variant="secondary" onClick={() => jump('estimate')}>Fill Pulmira today</Button>
      </>
    ),
  },
];

export function KnowThePrice() {
  return (
    <PrototypeShell theme="charcoal" kicker="Case study 3 · Cost before the counter" title="Know the price before the counter"
      summary="Members learn the price of a new medicine at the counter, when it’s too late to change it. This flow shows the estimate the day it’s prescribed, with the ways to pay less."
      screens={screens} />
  );
}
