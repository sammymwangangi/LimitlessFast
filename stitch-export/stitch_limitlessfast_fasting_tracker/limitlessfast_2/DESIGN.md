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
  secondary: '#9d4300'
  on-secondary: '#ffffff'
  secondary-container: '#fd761a'
  on-secondary-container: '#5c2400'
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
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb690'
  on-secondary-fixed: '#341100'
  on-secondary-fixed-variant: '#783200'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  teal-deep: '#0f766e'
  teal-vivid: '#0d9488'
  cyan-luminous: '#06b6d4'
  emerald-vivid: '#10b981'
  orange-radiant: '#f97316'
  orange-deep: '#ea580c'
  amber-glow: '#f59e0b'
  surface-canvas: '#f7f9fb'
  surface-card: '#ffffff'
  text-primary: '#0f172a'
  text-muted: '#64748b'
typography:
  display-timer:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-timer-mobile:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '700'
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
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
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
  gutter-desktop: 1.5rem
  margin: 1.25rem
  margin-desktop: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system embodies metabolic vitality, clinical clarity, and continuous flow. Built for an intermittent fasting and longevity companion, the aesthetic balances serene discipline with energetic progression. 

The visual style blends **Minimalism** with **Modern Tactile & Ambient Glow** influences. Crisp, breathable surfaces maintain focus and reduce cognitive friction, while vivid biometric gradients—transitioning from deep restorative teal through vivid cyan and emerald into radiant amber-orange—inject warmth, motivation, and milestone celebration. The interface avoids cold, clinical detachment by framing time, cellular renewal, and fasting streaks with luminous, organic geometry.

## Colors

The color architecture is built around an interplay of grounded restorative teals and radiant energetic oranges, reflecting the dual states of fasting: calm recovery and metabolic ignite.

- **Primary (`#0f766e` / `#0d9488`):** Deep to vivid teal serves as the bedrock of navigation, structural UI, and foundational progress arcs, evoking physiological calm, trust, and focus.
- **Secondary (`#f97316` / `#ea580c`):** Radiant orange provides thermal contrast. It drives key CTAs, current streak milestones, fasting window completion targets, and dynamic glowing highlights.
- **Tertiary (`#10b981`):** Vivid emerald represents cellular renewal, autophagy stages, and target achievement states.
- **Gradients & Glows:** 
  - *Active Flow Arc:* A continuous sweep from `#06b6d4` (Luminous Cyan) through `#10b981` (Emerald) into `#f59e0b` / `#f97316` (Radiant Orange) along the circular tracker.
  - *Streak Glow:* A soft radiant amber-orange ambient aura (`rgba(249, 115, 22, 0.18)`) accenting high-momentum achievements.
- **Neutral Palette:** The background canvas rests at cool alabaster (`#f7f9fb`), paired with crisp card surfaces (`#ffffff`) and deep slate typography (`#0f172a`), maintaining optimal readability under varying lighting conditions.

## Typography

The typography system pairs **Manrope** for primary numerical displays, time metrics, and section headers with **Inter** for dense biometric logs, instructional copy, and interface labels. 

- **Tabular Figures:** Always apply `font-variant-numeric: tabular-nums` to `display-timer`, elapsed time tickers, and countdown counters to prevent layout shift during second-by-second updates.
- **Display Weights:** Fasting counters utilize bold (700) weight to establish immediate hierarchical dominance on screen.
- **Hierarchy Rules:** Section labels and protocol indicators use uppercase tracking (`label-sm` with letter-spacing of `0.04em`) to establish crisp visual boundaries between analytical data cards.

## Layout & Spacing

The layout is optimized around a focal dashboard structure that holds a central biometric visualization.

- **Grid Structure:** A 4-column responsive grid on mobile screens (<640px) with `1.25rem` outer margins. On tablet and desktop environments, content centers within a single focused column (max width 680px for trackers, 1024px for multi-column dashboards) to retain the intimacy and immediacy of mobile health tracking.
- **Focal Elevation Spacing:** The central timer ring requires `space-xl` (2.5rem) separation from secondary insight widgets to guarantee zero visual overcrowding.
- **Component Rhythm:** Interior card paddings adhere strictly to `space-md` (1rem) for condensed metric tiles and `space-lg` (1.5rem) for primary feature hero containers.

## Elevation & Depth

Visual depth is achieved through **Tonal Layering** and **Luminous Ambient Backdrops** rather than muddy grey drop shadows.

- **Base Surfaces:** Pure `#FFFFFF` cards sit on the `#F7F9FB` canvas, bordered with subtle ghost boundaries (`1px solid rgba(226, 232, 240, 0.8)`).
- **Vibrant Accent Glow:** High-priority cards (active fast status, broken records, fasting zones) receive an ambient drop glow tinted by the active state:
  - *Fasting Flow:* `0 12px 32px -8px rgba(15, 118, 110, 0.15)`
  - *Streak Flame / Goal State:* `0 12px 32px -8px rgba(249, 115, 22, 0.22)`
- **Modals & Overlays:** Bottom sheets and modals use a soft blur backdrop (`backdrop-filter: blur(12px)`) tinted with dark slate at 20% opacity, grounding foreground interactions cleanly.

## Shapes

The design system implements a **Rounded (`2`)** geometry (`0.5rem` base, `1rem` for standard cards, `1.5rem` for prominent tracking containers).

- **Fluid Infinity Pill Radius:** CTAs, status badges, protocol selector chips, and streak pill indicators employ full pill rounding (`9999px`) to mirror the infinite continuous loop of the brand identity.
- **Segmented Track Caps:** Circular gauges and linear fasting bars always terminate in rounded endpoints (`stroke-linecap: round`) to preserve organic warmth.

## Components

- **Fasting Infinity Gauge (Hero Component):** 
  - Dual-stroke circular progress track with a `12px` stroke width.
  - Background track: Soft slate tint (`#e2e8f0`).
  - Active track: Linear/conic gradient spanning teal (`#0f766e`), through emerald (`#10b981`), ending in radiant orange (`#f97316`) at the target milestone.
  - Interior hub displays `display-timer` figures with status badge pills resting directly underneath.

- **Buttons:**
  - *Primary Action (Fast In Progress / Stop):* Fill of radiant orange (`#f97316`) or deep teal (`#0f766e`) with white bold text, full pill curvature (`rounded-full`), and an ambient shadow matching the fill color at 25% opacity.
  - *Secondary / Outline:* Crisp white background with `1.5px` border in `#0f766e` or `#cbd5e1`, with `label-lg` typography in `#0f766e`.
  - *Ghost / Tertiary:* Transparent background with slate-600 hover/active states for secondary navigation and dismiss actions.

- **Protocol Chips:**
  - Pill containers displaying schedules (`16:8`, `18:6`, `OMAD`).
  - Unselected: Light neutral surface (`#f1f5f9`) with `#64748b` text.
  - Selected: Tinted teal background (`rgba(15, 118, 110, 0.10)`) bordered with `1.5px` solid `#0f766e`, text in `#0f766e`, accented with a tiny orange indicator dot for active streaks.

- **Cards & Data Modules:**
  - Surface `#ffffff`, border radius `1rem` (`rounded-lg`), subtle hairline border (`1px solid #e2e8f0`).
  - Metric containers (e.g., Ketosis Stage, Autophagy, Heart Rate) utilize left-edge gradient borders (teal to orange) to indicate metabolic zones.

- **Streak & Milestone Badges:**
  - Pill badges featuring a warm gradient fill (`linear-gradient(135deg, #f97316 0%, #ea580c 100%)`), white label text, and an amber flame icon to celebrate daily streak continuity.

- **Input Fields & Steppers:**
  - Height `48px`, corner radius `0.5rem`, filled with white and bordered by `#cbd5e1`. 
  - Focused state transitions to a crisp `#0f766e` border accompanied by an outer halo (`0 0 0 3px rgba(15, 118, 110, 0.15)`).