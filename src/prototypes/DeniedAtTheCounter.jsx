import React, { useState } from 'react';
import { AppHeader, Title, Label, Body, Button, OptionCard, OptionGroup, Stepper, Spacer } from '../index.js';
import { PrototypeShell } from './PrototypeShell.jsx';

const WAYS = [
  { id: 'switch', badge: 'Fastest', title: 'Switch to a covered medicine', description: 'Ranolex works the same way. $10 a month. Dr. Lee needs to agree.' },
  { id: 'approval', title: 'Ask Dr. Lee for approval', description: 'We’ve already told the office. Usually 2 to 3 days.' },
  { id: 'today', title: 'Need some today?', description: 'Take a 5-day supply now for $4.' },
];

function Explain({ go, back }) {
  const [pick, setPick] = useState('approval');
  return (
    <>
      <AppHeader back="Home" onBack={back} />
      <Title>Velmora needs approval first</Title>
      <Body>Your plan covers Velmora once your doctor confirms why you need it. This is called prior approval. It isn’t a final no.</Body>
      <Label>What you can do now</Label>
      <OptionGroup label="What you can do now">
        {WAYS.map((w) => <OptionCard key={w.id} {...w} checked={pick === w.id} onSelect={() => setPick(w.id)} />)}
      </OptionGroup>
      <Spacer />
      <Button onClick={() => go('track')}>Choose this way</Button>
    </>
  );
}

export const screens = [
  {
    id: 'alert', name: 'Alert: explained before they ask',
    note: 'The message arrives the moment the pharmacy’s claim is rejected, while the member is still at the counter. Plain words first, the term second.',
    render: ({ go }) => (
      <>
        <AppHeader />
        <Title>Lakeside Pharmacy couldn’t fill Velmora</Title>
        <OptionCard tone="warn" badge="Just now" title="Your plan needs approval first"
          description="This happens with some new medicines. You have three ways forward." />
        <OptionCard title="Lisinopril 10 mg" description="Ready to pick up" />
        <Spacer />
        <Button onClick={() => go('explain')}>See what to do</Button>
      </>
    ),
  },
  {
    id: 'explain', name: 'Explain: three ways forward',
    note: 'A covered alternative, an approval request and a short supply for today, each with its cost and time. The app never says which medicine is better.',
    render: (p) => <Explain {...p} />,
  },
  {
    id: 'track', name: 'Track: approval like a delivery',
    note: 'The member sees who has the request and when a decision is due, so they stop calling three places. Pick an outcome below to see both endings.',
    render: ({ go, jump }) => (
      <>
        <AppHeader back="Home" onBack={() => jump('alert')} />
        <Title>Velmora approval</Title>
        <Stepper label="Approval progress" steps={[
          { status: 'done', title: 'Request sent to Dr. Lee', detail: 'Mon 12 Jan, 4:10 pm' },
          { status: 'done', title: 'Doctor’s office replied', detail: 'Tue 13 Jan' },
          { status: 'now', title: 'Plan review', detail: 'Decision expected by Thu 15 Jan' },
          { status: 'next', title: 'Pharmacy fills it', detail: 'We’ll tell you when it’s ready' },
        ]} />
        <OptionCard tone="tint" title="Your 5-day supply lasts until Sat 17 Jan" description="You won’t run out while you wait." />
        <Spacer />
        <Button onClick={() => go('approved')}>See outcome: approved</Button>
        <Button variant="secondary" onClick={() => go('denied')}>See outcome: not approved</Button>
      </>
    ),
  },
  {
    id: 'approved', name: 'Approved: ready and priced',
    note: 'An approval says where to pick it up, what it costs and how long it lasts.',
    render: ({ jump }) => (
      <>
        <AppHeader back="Home" onBack={() => jump('alert')} />
        <Title>Approved</Title>
        <OptionCard tone="accent" badge="Approved" title="Velmora is covered until 15 Jan 2028" description="You won’t need approval again before then." />
        <OptionCard title="Ready at Lakeside Pharmacy" description="Open until 9 pm · 0.8 mi" value="$35" />
        <Spacer />
        <Button onClick={() => jump('alert')}>Get directions</Button>
      </>
    ),
  },
  {
    id: 'denied', name: 'Not approved: a clear way to appeal',
    note: 'A denial says why, what the member can do and by when. The deadline is on the card, not buried in a letter.',
    render: ({ jump }) => (
      <>
        <AppHeader back="Home" onBack={() => jump('alert')} />
        <Title>Not approved yet</Title>
        <Body>Your plan wants Ranolex tried first. This is called step therapy.</Body>
        <OptionCard tone="warn" badge="Appeal by 13 Mar" title="You can ask again" description="Dr. Lee can explain why Ranolex won’t work for you." />
        <OptionCard title="Start with Ranolex" description="Ready today at Lakeside" value="$10" />
        <Spacer />
        <Button onClick={() => jump('alert')}>Start an appeal with Dr. Lee</Button>
        <Button variant="secondary" onClick={() => jump('alert')}>Switch to Ranolex</Button>
      </>
    ),
  },
];

export function DeniedAtTheCounter() {
  return (
    <PrototypeShell theme="plum" kicker="Case study 2 · Insurance denials" title="Denied at the counter, not left guessing"
      summary="A new prescription is rejected at the pharmacy because the plan needs prior approval. This flow explains why and gives three ways forward before the member leaves the store."
      screens={screens} />
  );
}
