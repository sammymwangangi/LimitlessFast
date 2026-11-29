---
name: LimitlessFast
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3e4947'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6e7977'
  outline-variant: '#bdc9c6'
  surface-tint: '#006a63'
  primary: '#005c55'
  on-primary: '#ffffff'
  primary-container: '#0f766e'
  on-primary-container: '#a3faef'
  inverse-primary: '#80d5cb'
  secondary: '#515f74'
  on-secondary: '#ffffff'
  secondary-container: '#d5e3fd'
  on-secondary-container: '#57657b'
  tertiary: '#005e3f'
  on-tertiary: '#ffffff'
  tertiary-container: '#007952'
  on-tertiary-container: '#99ffcd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9cf2e8'
  primary-fixed-dim: '#80d5cb'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#00504a'
  secondary-fixed: '#d5e3fd'
  secondary-fixed-dim: '#b9c7e0'
  on-secondary-fixed: '#0d1c2f'
  on-secondary-fixed-variant: '#3a485c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-timer:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-timer-mobile:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Manrope
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

LimitlessFast is a mobile health and intermittent fasting companion designed for individuals seeking metabolic clarity, mindful discipline, and effortless daily tracking. The brand personality is calm, focused, and quietly encouraging—acting as a steady, unobtrusive guide rather than a loud fitness coach.

The UI should evoke a sense of mental spaciousness, precision, and serene control. Users checking their fasting timer should feel an immediate sense of calm and clarity, free from visual clutter or gamified anxiety.

This design system adopts a **Minimalism** foundation paired with **Corporate / Modern** precision. It relies on generous whitespace, crisp typographic hierarchy, high-contrast circular progress rings, and restrained, purposeful color accents to keep the user's focus anchored on their current fasting state and time elapsed.

## Colors

The palette is anchored in a clean, airy light mode (`#F8FAFC`) that maximizes legibility and reduces visual fatigue during frequent daily check-ins.

- **Primary (`#0F766E` — Deep Teal):** Used for primary actions, active fasting ring states, and key interactive highlights. It conveys calm, health, and focus.
- **Secondary (`#334155` — Slate):** Used for secondary text, inactive ring tracks, and structural icons, providing crisp contrast without harshness.
- **Tertiary (`#10B981` — Emerald):** Reserved strictly for goal completion, milestone achievements, and positive metabolic state indicators.
- **Neutral (`#F8FAFC` — Cool Alabaster):** Serves as the primary canvas background, paired with pure white (`#FFFFFF`) for elevated card surfaces and deep slate (`#0F172A`) for primary typography.

## Typography

The typographic pairing combines **Manrope** for headlines and numeric timers with **Inter** for body copy and interface labels. Manrope brings a modern, geometric warmth that makes large fasting countdowns feel approachable yet precise, while Inter ensures effortless scannability for logs, timestamps, and settings.

- **Tabular Numerals:** All timer readouts (`display-timer`, `display-timer-mobile`) and duration metrics must use `font-variant-numeric: tabular-nums` to prevent layout jitter as seconds and minutes tick.
- **Mobile Scaling:** On compact mobile viewports (< 375px), `display-timer-mobile` replaces `display-timer` to ensure the circular progress ring and central readout maintain balanced breathing room.

## Layout & Spacing

The design system uses a **fluid 4-column grid** on mobile devices, expanding to an **8-column grid** on tablets and a **12-column centered container** (max-width `720px`) on desktop web views to preserve the focused, single-column mobile experience.

- **Mobile (< 640px):** 4 columns with `1rem` (16px) gutters and `1.25rem` (20px) outer margins.
- **Tablet (640px – 1024px):** 8 columns with `1.5rem` gutters and `2rem` outer margins.
- **Generous Whitespace:** Primary focal elements—especially the circular fasting ring—should be surrounded by `space-xl` (40px) vertical breathing room to isolate the core metric from secondary controls.

## Elevation & Depth

Hierarchy is conveyed through **Tonal Layers** paired with **Low-Contrast Outlines**, avoiding heavy drop shadows to maintain a flat, weightless aesthetic.

- **Canvas vs. Surface:** The base canvas uses `#F8FAFC`, while interactive cards, fasting logs, and bottom sheets sit on pure `#FFFFFF` surfaces.
- **Ghost Borders:** Cards and grouped list containers are defined by a `1px solid` border using `#E2E8F0` (Slate 200) at 80% opacity.
- **Floating Actions:** Only the primary floating action button or active modal sheets use a subtle ambient shadow (`0 8px 24px -4px rgba(15, 23, 42, 0.08)`) to signal temporary elevation above the main view.

## Shapes

The design system uses a **Rounded (`2`)** shape language (`0.5rem` base, `1rem` for cards, `1.5rem` for large containers and modals). Softened corners reinforce the calming, approachable nature of the health companion while maintaining crisp geometric alignment. Circular progress rings, status badges, and primary action buttons utilize full pill (`9999px`) radii.

## Components

- **Circular Progress Ring:** The centerpiece of the app. Uses a `12px` stroke width with rounded line caps (`stroke-linecap: round`). The inactive track is `#E2E8F0`, while the active progress arc transitions smoothly from Deep Teal (`#0F766E`) to Emerald (`#10B981`) upon reaching the fasting goal.
- **Buttons:** Primary buttons use `#0F766E` fill with `#FFFFFF` `label-lg` text and full pill (`9999px`) corners. Secondary buttons use a transparent fill with a `1px` `#CBD5E1` border and `#334155` text.
- **Chips (Protocol Selectors):** Used for selecting fasting windows (e.g., `16:8`, `18:6`, `20:4`). Unselected chips have a `#F1F5F9` background; selected chips use `#0F766E` at 10% opacity with a `1px` `#0F766E` border and `#0F766E` text.
- **Cards:** White (`#FFFFFF`) background, `1rem` (`rounded-lg`) corner radius, `1px solid #E2E8F0` border, and `1rem` (`space-md`) internal padding.
- **Lists:** Clean vertical stacks separated by `1px` `#F1F5F9` hairlines, with `space-md` vertical padding per row.
- **Checkboxes & Radio Buttons:** `20px` size with `2px` `#CBD5E1` borders when unchecked, filling with `#0F766E` and a crisp white checkmark when active.
- **Input Fields:** `48px` height, `0.5rem` corner radius, `#FFFFFF` background, and `1px solid #CBD5E1` border, focusing to `#0F766E` with a `2px` outer ring at 15% opacity.