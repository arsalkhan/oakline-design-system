# Oakline Health design system

Design tokens, React components and clickable prototypes for **Oakline**, a fictional health plan's member app. Built for three concept case studies about the moments when medicine costs and coverage go wrong at the pharmacy.

**Live Storybook:** https://arsalkhan.github.io/oakline-design-system/

| Case study | The problem | Prototype |
| --- | --- | --- |
| Same medicine, $468 less a year | Members overpay for a generic they already take, because nobody shows them the cheaper option on their own plan. | [Open](https://arsalkhan.github.io/oakline-design-system/?path=/story/prototypes--same-medicine) |
| Denied at the counter, not left guessing | A prescription is rejected for prior approval and the member walks out with nothing and no next step. | [Open](https://arsalkhan.github.io/oakline-design-system/?path=/story/prototypes--denied-at-the-counter) |
| Know the price before the counter | The price of a new medicine is a surprise at the counter, because the deductible is invisible. | [Open](https://arsalkhan.github.io/oakline-design-system/?path=/story/prototypes--know-the-price) |

Full case studies on Behance: https://www.behance.net/ArsalKhan

## Principles

1. **Every number has a reason.** A price never appears without why it costs that much or what would change it.
2. **Plain words first, the term second.** "Your plan needs approval first" before "prior approval".
3. **The app does the paperwork.** Transfers, approvals and questions to the doctor are tracked like a delivery.
4. **Cost, never clinical judgement.** A different medicine is always the doctor's decision, offered as a question.
5. **Staying is a real choice.** The current pharmacy or medicine is always on the list, and a no ends the reminders.

## What's inside

```
src/
  tokens/tokens.json      one source of truth: 3 colour themes, type, space, radius
  tokens/tokens.css       generated CSS custom properties (npm run tokens)
  components/             AppHeader, Button, Badge, OptionCard, OptionGroup,
                          Stepper, Stat, TotalRow, ProgressBar, PhoneFrame, type styles
  prototypes/             the three clickable flows, 15 screens in total
  stories/                Introduction, Foundations, Components, Prototypes
scripts/
  build-tokens.mjs        tokens.json to CSS
  check-contrast.mjs      fails the build if any text pair drops below WCAG AA
```

**Theming.** All three case studies use the same components. Each has its own theme (teal, plum, charcoal) that only swaps token values, set with `data-theme` on a wrapper.

**Accessibility.**
- Every text and background pair is checked against WCAG AA (4.5:1) in the build.
- The charcoal theme uses dark text on its yellow, because white on that yellow fails.
- Selectable cards are a real radio group, and steppers mark the current step for screen readers.
- Touch targets are at least 48px, and every story runs the axe checks from the Storybook a11y addon.

## Run it

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static site in storybook-static/
```

Every push to `main` builds Storybook and publishes it to GitHub Pages through `.github/workflows/pages.yml`.

---

*Concept project by Arsal Khan, Senior Product Designer. Oakline is fictional. Every name, medicine, price, pharmacy and screen is invented. Research figures in the case studies come from the public sources named there.*
