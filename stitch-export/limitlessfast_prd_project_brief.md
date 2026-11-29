# Product Requirements Document (PRD): LimitlessFast

**Product Name:** LimitlessFast  
**Document Version:** 1.0.0  
**Status:** Approved / In Implementation  
**Target Platform:** Mobile (iOS & Android / Native Responsive Web)  
**Author:** AI Product Design Lead  

---

## 1. Executive Summary & Vision

**LimitlessFast** is a minimalist, distraction-free intermittent fasting companion designed to strip away the intrusive bloat, aggressive monetization, and friction that dominate mainstream wellness apps. 

Unlike conventional fasting trackers that overwhelm users with mandatory body-metric quizzes, weight surveillance, social feeds, and intrusive paywalls, LimitlessFast champions **sovereignty, immediacy, and metabolic clarity**. Users can begin their first fast within 5 seconds of opening the application without mandatory account creation or invasive questionnaires.

### Core Value Proposition
- **Instant Time-to-Value:** Zero onboarding friction; guest-first mode allows immediate tracking.
- **No Weight Anxiety:** Intentionally omits weight prompts; focuses strictly on circadian rhythms and metabolic health.
- **Clean, Modern UI:** High-contrast data visualization, balanced visual hierarchy, and modern single-accent CTA architecture.
- **Privacy by Default:** Encrypted local/cloud sync with zero third-party advertising or telemetry trackers.

---

## 2. Problem Statement & User Persona

### 2.1 The Problem
1. **Onboarding Fatigue:** Existing fasting apps force users through 10–15 question funnels asking about target weight, body fat %, and daily habits before even showing the timer.
2. **Weight-Centric Stigma:** Many users practice fasting for longevity, autophagy, gut rest, or mental clarity—not weight loss. Forcing weight-tracking alienates these users.
3. **Cluttered Visuals & Competing CTAs:** Complex dual-gradients and ads distract from the core goal: knowing exactly where you are in your fast.

### 2.2 Target Personas
- **The Pragmatic Faster ("Alex", 32):** Fasted for years using 16:8 or 24h OMAD. Wants a reliable stopwatch that calculates metabolic stages without spamming notifications.
- **The Privacy-Conscious Beginner ("Elena", 28):** Intrigued by autophagy and circadian health. Distrusts apps demanding health data or weighing scales.
- **The Extended Faster ("Marcus", 41):** Engages in 48h, 72h, or 7-day resets. Needs clear hydration reminders, stage breakdowns, and historical consistency metrics.

---

## 3. Product Principles & Brand Identity

1. **Friction is Failure:** If a user can't start a fast in under two taps, the UX has failed.
2. **Data Transparency:** Health metrics (Ketosis, Autophagy, Fat Burning) must be scientific, accessible, and easily legible.
3. **Color Discipline (90/10 Rule):** Crisp light surfaces (`#F7F9FB`, `#FFFFFF`) anchored by deep slate/teal structures (`#005C55`, `#1E293B`) with single, confident focal accents in modern solid orange (`#FF5722` / `#EA580C`) rather than split 50/50 competing gradients.
4. **Offline & Guest Sovereignty:** Full feature parity for guest users. Account creation is strictly an optional sync convenience.

---

## 4. Information Architecture & Navigation

The application operates on a clean, 3-tab persistent mobile navigation structure for core usage, plus isolated auth/onboarding sheets:

```
├── Welcome / Splash (Guest / Auth Entry)
├── Create Account / Sign In (Optional Sheet/Modal)
└── Main App Shell (Tab Bar)
    ├── Tab 1: Timer (Active fasting circle, duration, adjust goal, end fast)
    ├── Tab 2: Plans (Curated & custom fasting protocols)
    └── Tab 3: Analytics (Fasting trends, metabolic donut, heat map, history modal)
```

---

## 5. Screen Specifications & Functional Requirements

### 5.1 Welcome Screen (`Welcome — LimitlessFast`)
- **Brand Hero:** Prominent LimitlessFast infinity-clock emblem (`{{DATA:IMAGE:IMAGE_5}}`).
- **Pitch Points:** 
  - *Calm, clear timer:* Track fasting window at a glance.
  - *Your own rhythm:* Start, pause, or adjust anytime.
  - *Private by default:* No noisy feeds or invasive trackers.
- **Primary CTA:** Solid vibrant orange button: **"Continue as Guest →"** (routes directly to Timer or Plans).
- **Secondary Actions:** Discrete inline links for **Sign In** and **Create Account**.

### 5.2 Authentication (`Create Account — LimitlessFast`)
- **Segmented Control:** Seamless toggle between **Create Account** and **Sign In**.
- **Social SSO:**
  - Google Sign-In (`Continue with Google`)
  - Apple ID (`Continue with Apple`)
  - Facebook Login (`Continue with Facebook`)
- **Email/Password Credentials:**
  - Standard email input with validation.
  - Obfuscated password field with visibility toggle and 8+ character strength gauge.
- **Primary CTA:** High-contrast orange **"Create Account →"** button.
- **Trust Elements:** Security badge ("Your data stays yours • Zero ads • Encrypted sync").
- **Escape Route:** Header back button and bottom link to **"Continue as guest"**.

### 5.3 Fasting Plans (`Fasting Plans`)
- **Catalog of Protocols:**
  - **12h Circadian Rhythm:** Gentle daily digestive reset.
  - **16h Daily Intermittent (Popular):** Standard metabolic clarity window.
  - **24h Full Day Reset (Recommended):** Deep digestive rest.
  - **48h Deep Autophagy:** Cellular renewal & organelle cleanup.
  - **72h Cellular Reset:** Immune & stem cell regeneration.
  - **168h (1 Week) Extended Fast:** Advanced metabolic reset.
  - **Custom Duration:** User-defined target hours.
- **Card Anatomy:** Duration pill, protocol title, physiological benefit tagline, and a dedicated **"Start ▷"** button.

### 5.4 Active Timer Screen (`Fasting Timer`)
- **Header:** LimitlessFast logo mark, screen title, and user profile/avatar.
- **Circular Progress Gauge:**
  - Center readout: Protocol name (`24H FAST`), percentage complete (`77%`), large elapsed time (`18h 42m 40s`), remaining time (`5h 17m 20s`).
  - Active progress arc with energetic glowing orange indicator stroke.
- **Metabolic Stage Pill:** Real-time badge indicating current biological phase (e.g., *Autophagy & Fat Burning*).
- **Time Anchors:** Dual-card row detailing **Started** (e.g., `7:30 PM Yesterday`) and **Target End** (e.g., `7:30 PM Today`).
- **Primary Controls:**
  - Destructive/Secondary: **"End Fast"** (triggers confirmation modal).
  - Utility CTA: **"Adjust Goal"** (allows extending or shortening window on the fly).

### 5.5 Analytics & History (`Analytics`)
- **Time Horizon Filter:** Segmented pill toggle: **Week | Month | Year | All-Time**.
- **Hero Performance Metric Card:**
  - Total Hours Fasted (`342 hrs`).
  - Active Streak with orange flame indicator (`14 days`).
  - Consistency Rating (`94%`).
- **Fasting Trend Graph:** Daily line/bar chart displaying hours completed vs. 16h target line, highlighting weekly peak days.
- **Metabolic Stage Distribution:** Radial breakdown of cumulative time in:
  - *Fat Burning* (12h+)
  - *Ketosis* (18h+)
  - *Autophagy* (24h–48h+)
- **Consistency Heatmap:** Calendar matrix showing monthly fast completions.
- **Recent Fasts Log:** List of historical records with protocol tags and exact timestamps.

### 5.6 Fasting History Detail Modal (Sheet)
- **Modal Header:** Date & protocol title (`Wed, May 8 • 24h Complete Fast`) with dismiss control.
- **Total Duration Card:** Large `24h 00m` readout with a green **"Target Achieved"** badge.
- **Start / End Timestamps:** Precise record of start and end times.
- **Metabolic Stage Breakdown:** Progress bar indicators specifying hours spent in Fat Burning (6h), Ketosis (12h), and Autophagy (6h).
- **Actions:** **Done** (primary action) and **Delete** (destructive secondary).

---

## 6. Technical Stack & Implementation Architecture

- **Frontend Architecture:** Semantic HTML5, modern Tailwind CSS for responsive styling, vanilla JavaScript for timer intervals and modal states.
- **Design Tokens:**
  - Primary Accent: `#FF5722` (Radiant Orange)
  - Secondary / Teal Brand: `#005C55` / `#0F766E`
  - Neutral Backgrounds: `#F7F9FB` (Light surface), `#FFFFFF` (Containers)
  - Typography: Manrope / System Sans-Serif
  - Corner Radii: `16px` to `24px` squircle curves
- **Data Persistence:**
  - Local Storage / IndexedDB for offline guest fasts.
  - Cloud Sync: Supabase / Firebase Auth for SSO and cross-device sync.

---

## 7. Success Metrics & KPIs

1. **Time-to-First-Fast:** < 10 seconds for 80% of new installs.
2. **Onboarding Drop-off:** < 5% (due to zero mandatory questionnaires).
3. **Day-7 Retention:** > 45% (industry average for health apps: ~25%).
4. **Fast Completion Rate:** > 70% of initiated fasts reaching their chosen target.
5. **App Store Review Sentiment:** Positive mentions regarding "no weight loss pressure" and "clean interface."

---

## 8. Roadmap & Future Scope (v2.0)

- **Lock Screen / Dynamic Island Widgets:** Live countdown on iOS and Android always-on displays.
- **Hydration Tracker:** Simple one-tap water intake tally on the active timer screen.
- **Apple Health & Health Connect Export:** Synchronize completed fasting windows into system health databases.
- **Custom Stage Notifications:** Alerts when transitioning into Ketosis or Autophagy milestones.
