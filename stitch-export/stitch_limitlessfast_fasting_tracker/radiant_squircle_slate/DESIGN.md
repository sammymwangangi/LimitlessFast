---
name: Radiant Squircle & Slate
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#e4beb4'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#ab8980'
  outline-variant: '#5b4039'
  surface-tint: '#ffb5a0'
  primary: '#ffb5a0'
  on-primary: '#5f1500'
  primary-container: '#ff5722'
  on-primary-container: '#541200'
  inverse-primary: '#b02f00'
  secondary: '#80d5cb'
  on-secondary: '#003733'
  secondary-container: '#007068'
  on-secondary-container: '#9af0e5'
  tertiary: '#eec200'
  on-tertiary: '#3c2f00'
  tertiary-container: '#cea700'
  on-tertiary-container: '#4e3d00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb5a0'
  on-primary-fixed: '#3b0900'
  on-primary-fixed-variant: '#862200'
  secondary-fixed: '#9cf2e8'
  secondary-fixed-dim: '#80d5cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#00504a'
  tertiary-fixed: '#ffe083'
  tertiary-fixed-dim: '#eec200'
  on-tertiary-fixed: '#231b00'
  on-tertiary-fixed-variant: '#574500'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
  action-orange: '#FF5722'
  action-orange-hover: '#EA580C'
  slate-surface: '#1E293B'
  slate-elevated: '#334155'
  slate-border: '#475569'
  accent-teal: '#0F766E'
  accent-teal-soft: '#14B8A6'
typography:
  display-timer:
    fontFamily: Manrope
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-timer-mobile:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  body-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Manrope
    fontSize: 15px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Manrope
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.03em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-lg: 1.5rem
  margin: 1.25rem
  margin-lg: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system blends modern high-contrast tactile elements with deep slate foundations and radiant warm accents. Inspired by smooth, inflated 3D squircle geometry and tactile pill aesthetics, the UI balances refined, sleek darkness with sudden, high-energy chromatic warmth.

The emotional signature is focused, premium, and confident. By pairing deep night and deep slate-teal surfaces with bold, solid warm radiant orange (`#EA580C` / `#FF5722`), the interface eliminates visual clutter while directing uncompromised focus toward primary actions. Awkward bifurcated gradients are replaced with clean, intentional solids, soft continuous specular highlights, and pill-contoured ergonomics.

## Colors

The palette employs deep slate and obsidian foundations to allow bold solid warm orange to command immediate action hierarchy.

- **Primary (`#FF5722` — Radiant Orange):** Exclusively powers primary CTAs, active timers, and key interaction focal points. Never split with secondary hues; primary elements must remain bold, confident solids with crisp white labeling.
- **Secondary (`#0F766E` — Deep Teal):** Serves as an atmospheric accent, supporting metrics, secondary data graphs, and steady progress tracking without competing with orange calls to action.
- **Tertiary (`#FACC15` — Solar Yellow):** Used sparingly for badges, streak counters, and contextual warnings.
- **Neutral (`#0F172A` — Deep Midnight Slate):** Anchor for canvas backgrounds, layered against `#1E293B` and `#334155` for squircle-shaped elevated containers.

## Typography

The typography relies uniformly on **Manrope** across all display, body, and label tiers to deliver geometric precision, geometric rounded terminals, and clear modern personality.

- **Tabular Figures:** All numeric displays (`display-timer`, metric tallies, countdowns) enforce `font-variant-numeric: tabular-nums` to eliminate layout shift during live updates.
- **Micro-Copy Crispness:** Small labels and badges (`label-sm`, `label-md`) use medium to bold weights (`600` / `700`) to guarantee legibility against dark slate surfaces.

## Layout & Spacing

A disciplined layout engine accommodates mobile tracking alongside tablet and desktop dashboard expansions:

- **Mobile Viewports (< 640px):** Single-column layout relying on `1.25rem` outer margins and `1rem` vertical gutters between cards.
- **Tablet / Large Handhelds (640px – 1024px):** 6 to 8 column fluid grid using `1.5rem` gutters and `2rem` outer padding.
- **Desktop (1024px+):** Constrained 12-column grid capped at a centered maximum width of `840px` to maintain focused ergonomic reach.
- **Focal Breathing Space:** Hero cards and interactive centerpieces utilize `space-xl` (40px) vertical margins to separate high-priority tracking components from supportive logs.

## Elevation & Depth

Visual depth combines smooth rounded squircle geometry with diffuse, deep-tinted drop shadows and ultra-subtle top rim highlights:

- **Squircle Elevation:** Containers and elevated interactive panels cast soft, high-diffusion shadows (`0 16px 36px -8px rgba(0, 0, 0, 0.45)`) that create a cushion-like, floating tactile quality without harsh perimeter lines.
- **Specular Top Rim:** Glass-like edges use a subtle inner border (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08)`) to mimic the smooth curvature of modern 3D rounded surfaces.
- **Primary CTA Lift:** Primary buttons feature a matching radiant glow shadow (`0 8px 24px -4px rgba(255, 87, 34, 0.35)`), reinforcing intent and warmth upon interaction.

## Shapes

The shape system adopts a pill-shaped and squircle-inspired profile (`3`). 

- **Primary Actions & Chips:** Use complete pill profiles (`rounded-full` / `9999px`) for touch-friendly ergonomics.
- **Cards & Hero Panels:** Use generous squircle corners (`rounded-2xl` / `1.5rem` to `2rem`) to echo smooth, organic 3D shapes.
- **Interactive Micro-Elements:** Checkboxes, sliders, and progress indicators maintain smooth radial pill caps.

## Components

- **Primary Action Buttons:** Styled with solid, radiant `#FF5722` (hovering to `#EA580C`), pure white text, bold `label-lg` typography, and pill (`rounded-full`) borders. No multi-color gradient divides; high contrast and solid warmth drive unambiguous intent.
- **Secondary Buttons:** Rendered in deep slate (`#1E293B`) with a crisp `1px solid #475569` outline and `#F8FAFC` text, providing clear visual restraint alongside primary CTAs.
- **Squircle Cards:** Backgrounds use `#1E293B` surrounded by smooth `1.5rem` to `2rem` corner radii, cushioned with `space-lg` inner padding, an inset top specular highlight, and deep ambient occlusion drop shadows.
- **Chips & Filter Tabs:** Pill-shaped capsules (`rounded-full`). Unselected states sit in semi-translucent slate (`rgba(255, 255, 255, 0.06)`), while active states utilize rich solid teal (`#0F766E`) or radiant orange accents with high-contrast white text.
- **Progress Trackers & Rings:** Inactive tracks utilize `#334155`. Dynamic active arcs deploy smooth, uniform strokes with rounded terminal caps (`stroke-linecap: round`), filled with solid `#FF5722` or `#14B8A6`.
- **Input Fields:** Generous 48px height with `rounded-xl` borders, dark slate fill (`#0F172A`), `1px solid #475569`, transitioning to an active `#FF5722` accent ring on focus.
- **Checkboxes & Radios:** Smooth pill/circle geometry with `2px` stroke borders in `#475569`, activating to solid `#FF5722` with crisp white check marks.