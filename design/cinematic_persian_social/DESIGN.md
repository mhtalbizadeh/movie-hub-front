---
name: Cinematic Persian Social
colors:
  surface: '#0f1417'
  surface-dim: '#0f1417'
  surface-bright: '#353a3d'
  surface-container-lowest: '#0a0f12'
  surface-container-low: '#171c1f'
  surface-container: '#1b2023'
  surface-container-high: '#262b2e'
  surface-container-highest: '#313539'
  on-surface: '#dfe3e7'
  on-surface-variant: '#bbc9cd'
  inverse-surface: '#dfe3e7'
  inverse-on-surface: '#2c3134'
  outline: '#859397'
  outline-variant: '#3c494c'
  surface-tint: '#2fd9f4'
  primary: '#8aebff'
  on-primary: '#00363e'
  primary-container: '#22d3ee'
  on-primary-container: '#005763'
  inverse-primary: '#006877'
  secondary: '#ddb8ff'
  on-secondary: '#490080'
  secondary-container: '#7c03d3'
  on-secondary-container: '#dfbcff'
  tertiary: '#d5dcf6'
  on-tertiary: '#283044'
  tertiary-container: '#b9c0da'
  on-tertiary-container: '#474e64'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#a2eeff'
  primary-fixed-dim: '#2fd9f4'
  on-primary-fixed: '#001f25'
  on-primary-fixed-variant: '#004e5a'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb8ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6800b4'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#0f1417'
  on-background: '#dfe3e7'
  surface-variant: '#313539'
typography:
  headline-xl:
    fontFamily: beVietnamPro
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: beVietnamPro
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 44px
  headline-lg-mobile:
    fontFamily: beVietnamPro
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  title-md:
    fontFamily: beVietnamPro
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: beVietnamPro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: beVietnamPro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  label-sm:
    fontFamily: beVietnamPro
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  container-max: 1280px
  gutter: 24px
---

## Brand & Style
The design system is engineered for a high-end, cinematic social experience tailored for Persian-speaking cinephiles. The brand personality is immersive, sophisticated, and tech-forward. It leverages a **Dark-Mode Glassmorphism** style to mimic the experience of a darkened theater where content is the protagonist. 

The aesthetic focuses on depth through translucent layers, high-contrast typography, and vibrant neon accents that pop against a near-black foundation. It prioritizes a right-to-left (RTL) reading flow, ensuring that the visual weight of the UI supports Farsi script naturally. The emotional response should be one of excitement and premium quality, inviting users to "get lost" in the world of film.

## Colors
The palette is rooted in the deep shadows of the "Slate-950" abyss, allowing the content to breathe.
- **Primary (Cyan-400):** Used for critical interactions, active icons, and links. It provides a "neon" glow effect.
- **Secondary (Purple-600):** Used in conjunction with Cyan for gradients and to represent social/community features.
- **Surface:** A semi-transparent Slate-900 (80% opacity) is the standard for containers, creating the glassmorphic effect.
- **Text:** Titles use Slate-100 (High Emphasis) for maximum readability against dark backgrounds. Secondary text uses Slate-400 (Medium Emphasis) to maintain hierarchy.

## Typography
This design system utilizes clean, contemporary sans-serif letterforms that complement Persian script's fluid nature. While `beVietnamPro` serves as the structural fallback for Latin characters and numerals, the Farsi implementation should prioritize a system-level or high-quality Persian sans (like Vazirmatn) to ensure legibility.

- **RTL Alignment:** All text blocks are right-aligned by default.
- **Weight:** Use ExtraBold for movie titles and SemiBold for navigation to ensure they pierce through the dark background.
- **Line Height:** Increased line-height (1.6x) for body text to accommodate the visual complexity of the Persian script.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a 12-column structure for desktop. 
- **Margins:** 24px on mobile, scaling to 64px on ultra-wide displays.
- **RTL Logic:** Layout flows from right to left. The sidebar/navigation resides on the right, and content streams to the left.
- **Breakpoints:**
  - Mobile: < 640px (4 columns)
  - Tablet: 640px - 1024px (8 columns)
  - Desktop: > 1024px (12 columns)
- **Spacing Rhythm:** Based on an 8px scale to maintain mathematical harmony between glass containers.

## Elevation & Depth
Depth is achieved through **Glassmorphism** rather than traditional shadows.
- **Layer 0 (Background):** Solid Slate-950.
- **Layer 1 (Cards/Panels):** Slate-900 at 80% opacity with a `backdrop-filter: blur(12px)`.
- **Layer 2 (Modals/Popovers):** Slate-800 at 90% opacity with a 1px border of `rgba(255, 255, 255, 0.1)`.
- **Interactive Elements:** Active states should utilize a "Cyan Glow" (outer-glow) using a soft-light blend mode to simulate screen light reflecting on the UI.

## Shapes
The design system uses a generous **2xl (1rem/16px)** corner radius for all primary containers and movie posters to evoke a modern, friendly, and app-like feel. 
- **Small Components:** Buttons and inputs use 0.5rem (8px).
- **Large Components:** Hero banners and main content cards use 1.5rem (24px) to create a distinct silhouette.
- **Decorative:** Profile avatars are always circular.

## Components
- **Buttons:** Primary buttons use the Purple-to-Cyan gradient with white text. Hover states increase the brightness of the gradient. Secondary buttons use a Slate-800 background with a Cyan-400 border.
- **Movie Cards:** Feature a 1px subtle border (Slate-800). The title overlay uses a bottom-up black gradient for text legibility.
- **Chips/Tags:** Used for genres. Small, semi-transparent Slate-800 backgrounds with Cyan-400 text.
- **Input Fields:** Darker than the surface (Slate-950), with a 2px Cyan-400 border appearing only on focus. Icons are placed on the left side (mirrored for RTL).
- **Progress Bars:** For "Watch Time" or "Rating," use the primary gradient with a Slate-800 track.
- **Social Feed:** Posts are contained in glassmorphic cards with distinct separators using low-opacity Slate-700 lines.