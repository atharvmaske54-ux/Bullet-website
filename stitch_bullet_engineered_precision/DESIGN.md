---
name: Mechanical Precision
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#20201f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#cfc4c5'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#988e90'
  outline-variant: '#4c4546'
  surface-tint: '#c6c6c6'
  primary: '#c6c6c6'
  on-primary: '#303030'
  primary-container: '#000000'
  on-primary-container: '#757575'
  inverse-primary: '#5e5e5e'
  secondary: '#c6c6c6'
  on-secondary: '#2f3131'
  secondary-container: '#484949'
  on-secondary-container: '#b8b8b8'
  tertiary: '#e9c349'
  on-tertiary: '#3c2f00'
  tertiary-container: '#000000'
  on-tertiary-container: '#8f7200'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e3e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 80px
    fontWeight: '700'
    lineHeight: 88px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: 0em
  headline-md:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 80px
  section-gap: 160px
---

## Brand & Style
The design system is engineered to evoke the raw power and timeless craftsmanship of high-end automotive engineering. It targets an audience that values legacy paired with modern performance, demanding a digital experience that feels as intentional as a hand-built engine. 

The aesthetic is a fusion of **Minimalism** and **High-Contrast Cinematic** design. It utilizes heavy black space to create an atmosphere of prestige, punctuated by metallic textures and sharp, precise UI elements. The emotional response is one of authority, sophistication, and "over-engineered" reliability, drawing inspiration from the technical clarity of Tesla and the premium finish of Apple.

## Colors
The palette is rooted in a "Deep Black" foundation to provide a cinematic, infinite canvas. 

- **Primary:** #000000 (Obsidian) – Used for backgrounds to create depth and focus.
- **Secondary:** #C0C0C0 (Machined Silver) – Used for primary iconography, borders, and high-emphasis text, mimicking brushed aluminum.
- **Tertiary:** #D4AF37 (Heritage Gold) – Reserved for premium highlights, call-to-actions, and "limited edition" indicators.
- **Surface Tier:** #1A1A1A (Engine Block) – Used for cards and secondary containers to provide subtle separation from the background.

## Typography
The typography strategy balances the bold, geometric impact of **Montserrat** for headers with the systematic clarity of **Inter** for functional text. 

Headlines should be treated as architectural elements—tight tracking and high weight to convey power. Body text utilizes slightly increased letter spacing and generous line heights to ensure legibility against the dark background. The `label-caps` style is used for technical specs and category labels, mimicking the stamped metal plates found on motorcycle frames.

## Layout & Spacing
This design system employs a **Fixed Grid** approach for desktop to maintain a cinematic, "letterboxed" feel, and a fluid layout for mobile.

- **Desktop:** 12-column grid with 80px side margins and 24px gutters. Content is often centered with significant "breathing room" to emphasize product photography.
- **Mobile:** 4-column grid with 20px side margins. 
- **Vertical Rhythm:** A strict 8px base unit. Section gaps are intentionally large (up to 160px) to separate different product narratives and maintain a high-end, gallery-like experience.

## Elevation & Depth
Depth is conveyed through **Tonal Layering** and **Subtle Glows** rather than traditional shadows.

- **Layers:** The background is absolute black (#000000). Interactive elements or cards sit on a "Surface" tier of #1A1A1A. 
- **Borders:** Instead of shadows, use 1px "Machined" borders (#C0C0C0 at 20% opacity) to define edges.
- **Glows:** For primary actions and focus states, a subtle, 12px-blur outer glow using the Gold (#D4AF37) accent at low opacity (15-20%) creates a "backlit" effect, reminiscent of high-end instrument clusters.
- **Glassmorphism:** Navigation bars use a high-density background blur (30px) over #000000 with 80% opacity to maintain legibility while scrolling over imagery.

## Shapes
The shape language is **Sharp (0)**. 

To reflect mechanical precision and the hard edges of engineered parts, all primary buttons, input fields, and containers utilize 0px border radii. This reinforces the "no-nonsense" automotive identity. In rare cases where a secondary element requires a softer feel (like a notification dot or a toggle track), use the absolute minimum roundedness to avoid breaking the industrial aesthetic.

## Components
- **Buttons:** Rectangular with sharp corners. Primary buttons are #C0C0C0 with black text. "Premium" actions use a #D4AF37 border with a subtle gold glow on hover.
- **Technical Specs (Lists):** Displayed in a two-column grid with a 1px silver divider. Labels are in `label-caps` gold, and values are in `body-lg` silver.
- **Input Fields:** Underlined style only (bottom border 1px #C0C0C0) to maintain a minimalist profile. Active state increases border opacity to 100%.
- **Cards:** Surface-color backgrounds (#1A1A1A) with no border. Product images should bleed to the edges or use a "faded-to-black" gradient at the bottom.
- **Indicators (Checkboxes/Radio):** Custom sharp-edged boxes. Checkmarks should be #D4AF37 to indicate a "selected" premium feature.
- **Additional Component: The "Gauge" Progress Bar:** A thin 2px horizontal line used for loading or scroll progress, utilizing a #D4AF37 gradient to simulate a mechanical needle movement.