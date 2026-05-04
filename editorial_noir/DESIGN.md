---
name: Editorial Noir
colors:
  surface: '#fdf8f7'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f2'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e6'
  surface-container-highest: '#e6e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#4a4640'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#7b766f'
  outline-variant: '#ccc6bd'
  surface-tint: '#605e5c'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1a'
  on-primary-container: '#868382'
  inverse-primary: '#cac6c4'
  secondary: '#645e54'
  on-secondary: '#ffffff'
  secondary-container: '#eae1d5'
  on-secondary-container: '#6a645a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#858383'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e6e2df'
  primary-fixed-dim: '#cac6c4'
  on-primary-fixed: '#1c1b1a'
  on-primary-fixed-variant: '#484645'
  secondary-fixed: '#eae1d5'
  secondary-fixed-dim: '#cec5ba'
  on-secondary-fixed: '#1f1b14'
  on-secondary-fixed-variant: '#4b463e'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#fdf8f7'
  on-background: '#1c1b1b'
  surface-variant: '#e6e2e1'
typography:
  display-xl:
    fontFamily: Noto Serif
    fontSize: 120px
    fontWeight: '400'
    lineHeight: 110%
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Noto Serif
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 120%
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 130%
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 160%
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 150%
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 100%
    letterSpacing: 0.1em
spacing:
  base: 8px
  xs: 16px
  sm: 32px
  md: 64px
  lg: 120px
  xl: 240px
  gutter: 32px
  margin: 64px
---

## Brand & Style

This design system is built on the principles of high-end editorial Minimalism, drawing inspiration from mid-century avant-garde fashion publications and modern architectural theory. The personality is quiet yet commanding, favoring intentionality over decoration. It targets a discerning audience that values curation and "slow" digital experiences.

The aesthetic response is one of clarity and prestige. By utilizing massive whitespace and stripping away all ornamental depth—such as shadows and rounded corners—the UI achieves a structural purity. The interface acts as a neutral frame for product photography, ensuring the commerce experience feels like a digital gallery rather than a traditional marketplace.

## Colors

The color palette is rooted in organic, desaturated tones that mimic physical medium materials like bone, stone, and ink. 

- **Primary (#1C1B1A):** Used for high-impact elements, including primary actions, headers, and navigation links. It provides the "ink" that anchors the layout.
- **Background (#FAF9F6):** A warm, off-white bone tone that reduces eye strain and provides a premium, non-clinical feel compared to pure white.
- **Surface (#FFFFFF):** Reserved for specific content containers or product cards to create a subtle "lift" against the background without using shadows.
- **Text (#4A4846):** A softened charcoal for body copy, ensuring long-form editorial content remains legible and sophisticated.
- **Muted (#D2CFC9):** Strictly for 1px dividers and structural borders.
- **Accent (#8C857B):** A taupe-leaning secondary color used for meta-data, secondary labels, and supporting information.

## Typography

Typography is the primary vehicle for hierarchy in this design system. It utilizes a sharp contrast between an elegant, sweeping serif for storytelling and a clinical, neo-grotesque sans-serif for utility.

**Headlines:** Large-scale serif type should be used with tight tracking to create a "locked" editorial look. Display sizes are intended to break the grid or overlap imagery occasionally to emphasize a fashion-forward layout.

**Body & UI:** The sans-serif face is used for all functional elements, including navigation, product descriptions, and buttons. 

**Labels:** Utilize the `label-caps` style for categories, prices, and secondary identifiers. The increased letter spacing provides a technical, curated feel that balances the fluid nature of the serif headlines.

## Layout & Spacing

This design system employs a **Fixed Grid** model to maintain the rigid structure of a printed lookbook. The layout is based on a 12-column grid with generous 32px gutters.

The spacing philosophy follows an exponential scale to ensure "massive whitespace." 
- Use `lg` (120px) to separate major content sections or to isolate hero products.
- Use `md` (64px) for padding within large containers or between headline groups and body copy.
- Horizontal margins should never drop below 64px on desktop to maintain the "airy" premium feel.

Alignment should be strictly adhered to; elements should either snap to the 1px border lines or be centered within large, defined voids.

## Elevation & Depth

Hierarchy is achieved through **Scale and Structural Outlines** rather than Z-axis simulation. 

1.  **Tonal Layering:** The transition from Background (#FAF9F6) to Surface (#FFFFFF) provides the only sense of "lift." 
2.  **1px Borders:** Use 1px solid borders in Muted (#D2CFC9) to define zones, create "cells" for product information, and separate the header/footer from the main stage. 
3.  **Zero Shadows:** Do not use drop shadows or inner shadows. If an element needs to stand out, increase its scale or surround it with more whitespace.
4.  **Flat Overlays:** Modals and menus should be flat 1px-bordered rectangles that sit directly on top of the content, utilizing a solid background to obscure what is beneath.

## Shapes

The shape language of this design system is purely **rectilinear**. 

All buttons, input fields, image containers, and cards must have a 0px border radius. This sharp-corner approach reinforces the architectural and brutalist-minimalist influence. When elements are grouped (e.g., a color picker or size selector), they should appear as a series of connected or adjacent sharp boxes, creating a grid-within-a-grid effect.

## Components

**Buttons:** 
- Primary: Solid #1C1B1A background, white text, 0px radius, uppercase label. 
- Secondary: 1px solid #1C1B1A border, no fill, black text.
- Hover state: Slight opacity shift or inverted colors; no movement or shadow.

**Inputs:**
- Text inputs consist of a 1px solid bottom border (#D2CFC9). Upon focus, the border transitions to #1C1B1A.
- Labels sit above the input in `label-caps` style.

**Chips/Tags:**
- Small, sharp-edged boxes with 1px borders. No background fill unless active.

**Product Cards:**
- Cards are defined by the image itself and the whitespace around it. Information (Title, Price) is placed below the image using a structured, left-aligned layout. Optional 1px border around the entire card for "grid-style" gallery views.

**Navigation:**
- A minimal top bar with 1px bottom border. Links are spaced using the `sm` (32px) unit. All navigation items use the `label-caps` typography style.

**Additional Components:**
- **Editorial Callouts:** Large-scale serif quotes placed in the middle of product listings to break the commercial rhythm with storytelling.
- **The "Frame":** A constant 1px border that runs around the viewport edge, creating a "window" effect for the entire platform.