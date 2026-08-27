---
name: Electric Botanical
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c9ac'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9379'
  outline-variant: '#444933'
  surface-tint: '#abd600'
  primary: '#ffffff'
  on-primary: '#283500'
  primary-container: '#c3f400'
  on-primary-container: '#556d00'
  inverse-primary: '#506600'
  secondary: '#ffb59a'
  on-secondary: '#5a1b00'
  secondary-container: '#ff5e07'
  on-secondary-container: '#531900'
  tertiary: '#ffffff'
  on-tertiary: '#173627'
  tertiary-container: '#c7ebd4'
  on-tertiary-container: '#4b6b59'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c3f400'
  primary-fixed-dim: '#abd600'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#ffdbce'
  secondary-fixed-dim: '#ffb59a'
  on-secondary-fixed: '#370e00'
  on-secondary-fixed-variant: '#802a00'
  tertiary-fixed: '#c7ebd4'
  tertiary-fixed-dim: '#accfb8'
  on-tertiary-fixed: '#012113'
  on-tertiary-fixed-variant: '#2e4d3c'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 64px
    fontWeight: '900'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  menu-item:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.5'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Archivo Narrow
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  container-max: 1200px
---

## Brand & Style

The design system targets a high-energy nightlife demographic that appreciates the intersection of industrial grit and organic warmth. The personality is "Neon-Organic"—fusing the raw energy of a late-night DJ set with the communal, grounded atmosphere of a garden.

The style is **High-Contrast / Dark Mode** with **Glassmorphism** accents. It utilizes deep, saturated backgrounds to make vibrant neon highlights pop, creating a sense of depth through translucent layers and blurred botanical backdrops. The aesthetic feels premium yet accessible, sophisticated yet raw.

## Colors

The palette is anchored by **Deep Charcoal (#121212)** to provide an infinite canvas for nightlife energy. 

- **Primary (Electric Lime - #CCFF00):** Used for primary calls to action, active states, and high-priority signaling.
- **Secondary (Vibrant Orange - #FF5C00):** Used for promotions, alerts, and accent details to provide warmth.
- **Tertiary (Forest Green - #2D4C3B):** Used for structural backgrounds and botanical-themed sections to ground the neon energy.
- **Surface:** Surfaces use the neutral black, while elevated containers use semi-transparent glass effects to allow background colors to bleed through subtly.

## Typography

Typography uses a heavy-weight hierarchy to command attention. 

- **Headlines:** Montserrat is set in Extra Bold/Black weights to mimic industrial signage and event posters.
- **Body/Menu:** Hanken Grotesk provides a clean, contemporary feel for legibility under low-light conditions.
- **Labels:** Archivo Narrow is used for technical details (ABV, price, categories), utilizing its condensed nature for high information density.

## Layout & Spacing

This design system employs a **Fluid Grid** with generous internal padding to create an airy, premium feel despite the dark palette.

- **Grid:** 12-column layout for desktop; 4-column for mobile.
- **Rhythm:** An 8px base unit drives all spacing. 
- **Adaptation:** On mobile, margins tighten to 16px to maximize content area for menu scanning. On desktop, margins expand significantly to create a "gallery" feel for botanical and food photography.

## Elevation & Depth

Depth is achieved through **Glassmorphism** rather than traditional shadows.

1.  **Base Layer:** Solid Deep Charcoal.
2.  **Mid Layer:** Forest Green containers or semi-transparent glass (10% opacity) for grouping content.
3.  **Top Layer:** High-blur backdrop filters (20px-40px) on navigation bars and floating action buttons.
4.  **Accents:** Subtle 1px inner borders in low-opacity white help define edges against dark backgrounds without adding visual weight.

## Shapes

The shape language balances industrial precision with organic softness. 

- **Standard Elements:** Buttons and input fields use a **0.5rem (8px)** radius.
- **Feature Cards:** Larger containers use **1.5rem (24px)** to feel more approachable and "garden-like."
- **Interactive States:** Hovering over elements should trigger a subtle increase in scale (1.02x) rather than just a color change, mimicking a tactile response.

## Components

- **Buttons:** Primary buttons are solid Electric Lime with black text. Secondary buttons are "Ghost" style with a 2px Electric Lime border and neon glow on hover.
- **Cards (Menu Items):** Use the glassmorphism effect. Images should have a slight dark overlay to ensure white/neon text remains readable.
- **Chips (Categories):** Pill-shaped with Forest Green backgrounds; active states switch to Electric Lime.
- **Input Fields:** Darker than the background with a 1px border. On focus, the border glows with the primary neon color.
- **Bottom Sheet (Mobile Menu):** A high-blur glass panel that slides up, allowing the background colors of the app to bleed through, maintaining the nightlife vibe.
- **Status Indicators:** Small, glowing neon dots to indicate "Live Music" or "Happy Hour" status.