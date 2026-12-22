---
name: "Bismillah Mobiles Editorial System"
description: "Warm ivory, deep forest green, muted teal, and restrained champagne-gold editorial design system for a trusted neighbourhood mobile and telecom shop."
---

## Overview

Bismillah Mobiles is a neighbourhood mobile phone and telecom shop in Acharapakkam, Tamil Nadu. The design system pairs **warm editorial clarity** with **everyday approachability**: generous ivory whitespace, deep forest green and muted teal anchors, and restrained champagne-gold details. It avoids corporate gloss or cluttered retail flyers, focusing on clear hierarchy, effortless readability, and immediate access to calling or visiting the shop.

## Colors

The palette grounds the page in warm ivory surfaces (`#F7F4EA`) and deep ink (`#202720`), paired with deep forest green (`#123B32`) for primary actions and trust anchors, muted teal (`#426B61`) for secondary accents, and restrained champagne gold (`#C5A66A`) for subtle editorial hairlines and decorative details.

```yaml
colors:
  accent: "#C5A66A"
  forest-green: "#123B32"
  muted-teal: "#426B61"
  warm-ivory: "#F7F4EA"
  champagne-gold: "#C5A66A"
  ink: "#202720"
  light:
    primary: "#123B32"
    on-primary: "#FFFFFF"
    primary-container: "#1E4D42"
    on-primary-container: "#D8EAE4"
    secondary: "#426B61"
    on-secondary: "#FFFFFF"
    secondary-container: "#DFECE8"
    on-secondary-container: "#24473F"
    tertiary: "#352300"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#503801"
    on-tertiary-container: "#C5A66A"
    background: "#F7F4EA"
    on-background: "#202720"
    surface: "#F7F4EA"
    surface-dim: "#DCD9CE"
    surface-bright: "#F7F4EA"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1EEE3"
    surface-container: "#ECE8DC"
    surface-container-high: "#E5E1D4"
    surface-container-highest: "#DFDBCE"
    on-surface: "#202720"
    surface-variant: "#DDE4DE"
    on-surface-variant: "#434C45"
    outline: "#717973"
    outline-variant: "#C7C3B6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
  dark:
    primary: "#A5D0B9"
    on-primary: "#0E3727"
    primary-container: "#1B4332"
    on-primary-container: "#86AF99"
    secondary: "#94D2C8"
    on-secondary: "#003732"
    secondary-container: "#055049"
    on-secondary-container: "#83C1B7"
    tertiary: "#E7C17F"
    on-tertiary: "#412D00"
    tertiary-container: "#503801"
    on-tertiary-container: "#C5A263"
    background: "#131410"
    on-background: "#E4E2DD"
    surface: "#131410"
    surface-dim: "#131410"
    surface-bright: "#393936"
    surface-container-lowest: "#0E0F0B"
    surface-container-low: "#1B1C19"
    surface-container: "#1F201C"
    surface-container-high: "#2A2A27"
    surface-container-highest: "#353531"
    on-surface: "#E4E2DD"
    surface-variant: "#414844"
    on-surface-variant: "#C1C8C2"
    outline: "#8B938D"
    outline-variant: "#414844"
    error: "#FFB4AB"
    on-error: "#690005"
```

## Typography

Prominent display and section headings use **DM Serif Display** for calm editorial authority. All navigation, body copy, service descriptions, address details, and buttons use **Manrope** for crisp legibility across mobile and desktop screens.

```yaml
typography:
  display-lg:
    fontFamily: "DM Serif Display"
    fontSize: 52px
    fontWeight: 400
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "DM Serif Display"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "DM Serif Display"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "DM Serif Display"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "DM Serif Display"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The layout follows a **mobile-first responsive grid** that expands from a single-column reading flow on mobile (`390px`) to a centered **max-width editorial container** (`1120px`) on tablet and desktop viewports (`1280px`). Spacing uses a strict 4px/8px base rhythm so section breathing room and card padding feel deliberate and uncrowded.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering and subtle hairline outlines** rather than heavy drop shadows. Primary cards sit on `surface-container-lowest` (`#FFFFFF`) over `surface` (`#FBF9F3`) or `surface-container-low` (`#F5F3EE`) bands, framed by quiet `outline-variant` borders.

## Shapes

Corners are softly tailored—neither sharp nor bubbly—using gentle radii that feel approachable and editorial.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, unhurried, and secondary to shop information. Sections use a gentle fade-up reveal, buttons and service cards respond with crisp hover transitions, and decorative water/boat motion stays slow and ambient. All animations respect `prefers-reduced-motion: reduce` and never delay access to primary contact actions.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  ambient-drift:
    duration: 7000ms
    delay: 0ms
    timingFunction: ease-in-out
```

## Voice & Content Strategy

- **Tone:** Warm, clear, neighbourly, and straightforward. Speak plainly about what the shop offers without marketing hype or invented claims.
- **Capitalisation:** Title case for the shop name and section navigation ("Bismillah Mobiles", "Services", "About", "Visit Us"); sentence case for descriptions and supporting notes.
- **Action labels:** Direct verb phrases ("Call the Shop", "Get Directions").
- **Accuracy:** Never invent prices, phone models, offers, guarantees, coordinates, or opening hours not provided. Clearly note when visiting-card phone numbers are editable and pending final confirmation.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
