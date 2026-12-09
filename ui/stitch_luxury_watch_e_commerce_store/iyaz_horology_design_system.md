---
name: "IYAZ Horology"
description: "Monochrome luxury horology design system pairing architectural black, crisp white, and soft stone grey with Didone serif typography."
---

## Overview

IYAZ Horology is a modern luxury timepiece boutique built around editorial restraint, generous negative space, and tactile precision. The interface steps back so brushed steel cases, sapphire crystals, and dial textures command attention. Designed for discerning collectors and first-time luxury buyers alike, every view balances museum-grade calm with effortless, modern commerce—culminating in direct concierge checkout via WhatsApp.

## Colors

The palette is strictly monochrome: deep obsidian black for primary actions and typographic authority, pristine white for product stages, and soft stone-grey surface tiers for gentle structural separation without heavy borders.

- **Primary:** Pure black (`#000000`) in light mode for high-conviction CTAs, active states, and editorial anchors.
- **Surface Hierarchy:** Soft neutral whites and warm stone greys (`#FFFFFF` to `#E2E3D9`) create quiet elevation tiers between page canvas, product cards, and filter panels.
- **Outline & Muted Text:** Cool slate greys (`#747779` and `#C4C7C9`) handle metadata, hairline dividers, and secondary controls.

```yaml
colors:
  light:
    primary: "#000000"
    on-primary: "#FFFFFF"
    primary-container: "#1A1C1D"
    on-primary-container: "#FFFFFF"
    secondary: "#5D5F58"
    on-secondary: "#FFFFFF"
    secondary-container: "#DFE1D7"
    on-secondary-container: "#1A1C16"
    tertiary: "#000000"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#1F1B19"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9FAF0"
    on-background: "#1A1C16"
    surface: "#F9FAF0"
    surface-dim: "#D9DBD1"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F4EA"
    surface-container: "#EDEFE5"
    surface-container-high: "#E8E9DF"
    surface-container-highest: "#E2E3D9"
    on-surface: "#1A1C16"
    surface-variant: "#E0E3E5"
    on-surface-variant: "#444749"
    outline: "#747779"
    outline-variant: "#C4C7C9"
    inverse-surface: "#2F312B"
    inverse-on-surface: "#F0F2E7"
    inverse-primary: "#C6C6C7"
  dark:
    primary: "#C6C6C7"
    on-primary: "#2F3132"
    primary-container: "#111314"
    on-primary-container: "#FFFFFF"
    secondary: "#C6C7BE"
    on-secondary: "#2F312B"
    secondary-container: "#454840"
    on-secondary-container: "#FFFFFF"
    tertiary: "#CEC5C1"
    on-tertiary: "#342F2D"
    tertiary-container: "#161210"
    on-tertiary-container: "#FFFFFF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#12140F"
    on-background: "#E2E3D9"
    surface: "#12140F"
    surface-dim: "#12140F"
    surface-bright: "#373A33"
    surface-container-lowest: "#0C0F0A"
    surface-container-low: "#1A1C16"
    surface-container: "#1E201A"
    surface-container-high: "#282B24"
    surface-container-highest: "#33362F"
    on-surface: "#E2E3D9"
    surface-variant: "#444749"
    on-surface-variant: "#C4C7C9"
    outline: "#8E9193"
    outline-variant: "#444749"
    inverse-surface: "#E2E3D9"
    inverse-on-surface: "#2F312B"
    inverse-primary: "#5D5E60"
```

## Typography

**Playfair Display** anchors the editorial voice with high-contrast Didone serifs for hero statements, collection titles, and timepiece names. **Raleway** provides crisp, geometric clarity for navigation, product specifications, and body copy. **Source Code Pro** formats reference numbers, calibre codes, and tabular pricing.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0.25px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.5px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.15px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.25px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 1px
  label-md:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.75px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 1px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.5px
```

## Layout & Spacing

A spacious **12-column Fixed-Max-Width Grid** (max `1360px`) governs desktop layouts, collapsing gracefully to a **4-column Fluid Grid** on mobile. Generous vertical rhythm (`64px` to `96px` between major editorial bands) gives each timepiece room to breathe. All spacing derives from an `8px` base unit with `4px` micro-steps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface shifts** and **hairline low-contrast outlines** (`1px` solid `outline-variant`) rather than heavy drop shadows. Product cards sit on pure white (`surface-container-lowest`) against the soft warm-grey page canvas (`surface`), with subtle scale transitions on imagery on hover. Sticky navigation uses a crisp solid surface with a `1px` bottom hairline.

## Shapes

Architectural, tailored corners reflect precision watchmaking. Primary buttons and product frames use minimal or zero rounding (`2px`–`4px`) for a sharp atelier feel, while variant pills and search inputs use subtle `4px` or `full` pill geometry where appropriate.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, damped, and mechanical—like a sweeping second hand. Hover states and button feedback respond within `200ms`, while image zooms and drawer/panel reveals decelerate smoothly over `350ms`–`500ms`. Only `transform`, `opacity`, and `color` animate; layout properties never transition. Honour `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  card-hover:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Composed, knowledgeable, understated. Avoid hype ("revolutionary", "amazing") in favour of horological specifics (case diameter, movement calibre, power reserve, sapphire crystal).
- **Capitalisation:** Sentence case for editorial headlines and descriptions; tracked uppercase (`tracking-widest`) sparingly for category eyebrows and micro-labels.
- **Action Labels:** Clear, outcome-driven verbs (`Add to Bag`, `Acquire Now`, `Order via WhatsApp`, `Explore Collection`, `Send Inquiry`).
- **Numbers & Pricing:** Always use `tabular-nums` with consistent currency formatting (`$2,450`, `$1,890`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
