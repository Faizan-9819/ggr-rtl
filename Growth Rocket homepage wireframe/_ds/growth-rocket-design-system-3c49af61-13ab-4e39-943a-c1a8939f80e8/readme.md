# Growth Rocket Design System

Design system for **Growth Rocket** — a "complete business system" for small
businesses: a managed professional website, enquiry capture + booking, and a
single management dashboard (the *Growth Rocket Hub*). The brand speaks to
tradespeople and small service businesses (electricians, plumbers, salons,
clinics, coaches) who want to stop running their business from their inbox.

Product surfaces represented in the source:
- **Marketing website** — the homepage / landing pages (the entire source file).
- **Growth Rocket Hub** — the dashboard UI appears only as an in-hero mockup.

## Source

- **Figma:** `GR_Website_Homepage_Design-Guide.fig` (mounted read-only). One
  page, one large frame "Final" (1180px wide) — the full homepage design guide.
  Reference values (colors, spacing, radii, type) were transcribed verbatim.
- **Logo:** `uploads/logoblack-2.svg` → `assets/logo-growthrocket.svg` (the
  Growth Rocket mark + wordmark, rendered as SVG).
- Reader may not have access to these; paths are recorded for provenance.

---

## Content fundamentals

**Voice — plain, reassuring, anti-jargon.** The brand sells *simplicity* to
non-technical owners, and the copy embodies it.

- **Second person, active.** Talks to "your business", "your enquiries",
  "your bookings". CTAs are imperative: *"Start now — it's simple →"*,
  *"See how it works"*, *"Book a call"*.
- **Short declaratives, often fragments split across two lines.** Headlines
  break deliberately: *"Not just a website. / A complete business system"*,
  *"Everything your business needs. / In one place."* Reproduce the `\n`.
- **Contrast framing.** Before/After ("Most small businesses live with chaos"
  → "One organised place for everything"); negation for emphasis:
  *"simple, not complicated"*, *"No setup fees. No monthly bills. No hidden
  charges."*
- **Concrete over abstract.** Names real trades and real pains ("WhatsApp
  chaos", "missed messages and forgotten follow-ups", "nothing falls through
  the cracks") rather than marketing abstractions.
- **Sentence case everywhere**, except the tracked uppercase eyebrows
  (THE GROWTH ROCKET SYSTEM). British/EU spelling ("organised", "€", EU
  hosting). Prices in euros.
- **No emoji.** Iconography does the visual lifting; the only recurring symbol
  in copy is the trailing arrow "→" on primary CTAs.
- **Tone:** confident but warm, never hype-y. Reassurance ("we handle
  everything", "no dashboard to learn") is the emotional core.

---

## Visual foundations

**Overall vibe:** clean, friendly SaaS with a distinctive violet→magenta
signature and warm yellow/peach accents. Generous whitespace, soft rounded
cards, subtle depth — approachable, not corporate.

- **Color.** Primary is violet `#5B21B6`; the signature is a violet→magenta
  gradient `linear-gradient(90deg,#5B219F,#922698)` used on every primary
  button, the "NEW" chip, avatars, and the CTA banner. Ink text is a
  near-black violet `#0A0516`; body copy is a muted mauve-grey `#6B6580`.
  Warm accents — sunflower yellow `#FFE566`/`#FDE68A` (CTA glow, FAQ toggle,
  highlight underline) and amber `#F59E0B` (stars) — keep it from feeling
  cold. Semantic: green `#22A06B` (confirmed / after), red `#DC2626` (before /
  errors).
- **Surfaces & backgrounds.** Mostly white with soft violet washes
  (`#F5F3FF`) on alternating sections; the pricing band uses the wash
  full-bleed. Decorative **blurred gradient orbs** (peach `#FED7AA`, purple
  `#A78BFA`, 360px, `opacity:.4`) float behind hero / section corners. No
  photographic backgrounds except one grayscale tradesperson cutout used
  inside the hero website-preview card. Pillar cards use a subtle
  `160deg` violet gradient (`#F5F3FF → #E7E1F5`).
- **Type.** **Poppins** is the workhorse (display + body + UI): hero 56px/700
  at -2px tracking, H2 34px/700 -1px, H3 26px/700 -0.5px, price 46px/700.
  **Inter** handles nav and small dashboard/UI labels (13px/500).
  **Bricolage Grotesque** (ExtraBold) appears only for struck-through
  comparison prices. Eyebrows are 13px/600, 2px tracking, uppercase, violet.
  Line-heights are deliberately off-grid (65.28, 30.8, 20.8) — kept verbatim.
- **Spacing & layout.** 1180px canvas, 1100px content max, 40px section side
  padding, 80px vertical section rhythm (pricing 96px top). Grids use 14–20px
  gaps.
- **Corners.** A wide, intentional radius ladder: buttons 8, icon boxes 12,
  feature cards 16, marketing cards 18, pillar cards 22, banner 24, pills 100.
- **Cards.** Feature tiles: flat violet-50, no border, no shadow. Marketing
  cards (pricing, before): white/tinted with a 1px pastel border (lilac
  `#E5D5FA`, red `#FECACA`), radius 18. The featured (Pro) and "after" cards
  invert to the dark ink surface. Elevation is soft and sparing:
  `0 1px 2px rgba(16,24,40,.05)` on buttons, a soft violet lift on the
  featured card; the hero mockup gets a larger `0 24px 60px rgba(91,33,182,.14)`.
- **Borders.** 1px, pastel-tinted (blue `#E6EEFE`, slate `#E2E8F0`, lilac
  `#E5D5FA`) — never harsh grey.
- **Motion & states.** Understated. Hover = slight lift / color shift; primary
  CTAs deepen the gradient. Easing `cubic-bezier(.22,1,.36,1)`, ~220ms. The
  FAQ "+" rotates 45° to "×". No bounces, no infinite loops.
- **Transparency & blur.** Reserved for the decorative orbs (`blur`,
  `opacity:.4`) and translucent chips on dark surfaces.

---

## Iconography

- **Family:** Lucide / Untitled-UI **outline** icons — 2px stroke, round caps
  and joins, 24px grid. The source's glyphs (send/paper-plane, arrow-narrow-
  up-right, play-circle, message, calendar, shield, etc.) are all from this set.
- **Implementation:** the `Icon` component inlines the exact Lucide path data
  for the glyphs the brand uses (`currentColor`, self-contained — no CDN at
  render time). Add glyphs to the map in `components/icon/Icon.jsx` as needed.
- **Usage:** icons sit in 44×44 white rounded icon-boxes on feature cards
  (violet glyph), inline in buttons, as list markers (check / x-circle), and
  as small dark discs in industry chips. Stars are amber-filled.
- **No emoji, no unicode-as-icon.** The trailing "→" in CTA labels is the only
  glyph that lives in copy.

### Intentional additions
- **Icon** — a small inline-SVG wrapper for the Lucide outline set. Added
  because the source defines only two standalone icon symbols (with empty
  geometry) and needs a real glyph system for the components to consume.

---

## Components

Reusable primitives, all under `components/` and exported on the bundle
namespace. Group → components:

- **actions/** — `Button`
- **badges/** — `Badge`
- **typography/** — `EyebrowLabel`, `SectionHeading`
- **cards/** — `FeatureCard`, `PillarCard`, `PricingCard`, `ComparisonCard`
- **content/** — `IndustryChip`, `StatBlock`, `Testimonial`, `FAQItem`
- **navigation/** — `NavBar`, `Footer`
- **icon/** — `Icon`

Each directory has `<Name>.jsx` + `<Name>.d.ts` + `<Name>.prompt.md` and a
`@dsCard`-tagged HTML specimen.

## UI kits

- **ui_kits/website/** — full landing-page recreation (`index.html`) composed
  from the components above. Also registered as a Starting Point.

---

## Index / manifest

- `styles.css` — global entry (import this). `@import`s the token files.
- `tokens/` — `colors.css`, `typography.css`, `fonts.css`, `spacing.css`.
- `components/` — the 15 components (see above) + auto-generated
  `fig-tokens.css` (raw Figma variables).
- `foundations/` — specimen cards (Colors, Type, Spacing, Brand).
- `ui_kits/website/` — homepage recreation.
- `assets/` — `logo-growthrocket.svg`, `hero-dashboard.png` (tradesperson
  cutout), `icons/` (source SVG glyphs, reference).
- `SKILL.md` — Agent-Skill wrapper.

## Caveats / substitutions

- **Fonts load from Google Fonts** (Poppins, Inter, Bricolage Grotesque) via
  CSS `@import` — no local binaries were provided or shipped. **Nohemi** (the
  source's logo wordmark font) and **Gilroy** are commercial and are *not*
  loaded; the logo ships as a rendered SVG, so no webfont is needed for it.
- **Icons** use inlined Lucide paths (the source's icon symbols had empty
  geometry). Visual match is exact for the outline style.
- The source is a single homepage design guide with **no formal component
  sets** — the components here are the reusable building blocks derived from
  that page, not an invented library.
