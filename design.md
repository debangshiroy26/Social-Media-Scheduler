---
version: 1.0.0
name: Social Grow Dark System
description: A premium dark-mode visual language for high-growth social media agencies.
colors:
  background: "#030303"
  surface: "#0A0A0A"
  surfaceHighlight: "#121212"
  border: "#222222"
  text-primary: "#EDEDED"
  text-secondary: "#A5A5A5"
  accent-purple: "#A855F7"
  accent-green: "#4ADE80"
typography:
  display-2xl:
    fontFamily: "Inter"
    fontSize: "96px"
    fontWeight: 500
    lineHeight: "0.9"
  display-xl:
    fontFamily: "Inter"
    fontSize: "72px"
    fontWeight: 500
    lineHeight: "0.9"
  serif-italic:
    fontFamily: "Playfair Display"
    fontSize: "inherit"
    fontWeight: 400
    fontStyle: "italic"
  body-base:
    fontFamily: "Inter"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "1.6"
  label-xs:
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.1em"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "96px"
rounded:
  sm: "4px"
  md: "8px"
  lg: "16px"
  xl: "24px"
  full: "999px"
components:
  nav:
    style: "glassmorphism"
    padding: "12px 24px"
    border: "1px solid rgba(255, 255, 255, 0.08)"
  button-primary:
    bg: "#FFFFFF"
    text: "#000000"
    rounded: "999px"
    padding: "14px 32px"
  card-bento:
    bg: "#0A0A0A"
    border: "1px solid #222222"
    hover: "shadow-ring-glow"
motion:
  reveal: "reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
  float: "float 6s ease-in-out infinite"
---

## Overview
This design system targets high-end service providers. It uses a "Void Black" foundation with atmospheric blurs and high-contrast white elements to create a sense of depth and exclusivity.

## Colors
- **Deep Surface**: Use #030303 for the base and #0A0A0A for layered panels.
- **Accents**: Use muted purple (#A855F7) for subtle atmospheric glow and bright green (#4ADE80) for success indicators.
- **Gradients**: Text should often use a bottom-right gradient from white to grey (#A5A5A5).

## Typography
- **Contrast**: Mix the tech-focused Inter (Sans) with the elegant Playfair Display (Serif) to signal both data-driven results and creative luxury.
- **Tracking**: Use tight tracking for large headings and wide tracking (0.1em) for uppercase labels.

## Spacing
- Sections are separated by 96px on mobile and 128px on desktop.
- Internal component spacing follows an 8px grid.

## Layout
- **Bento Grids**: Use for services and feature lists with variable column spans (1:2 ratio).
- **Content Max-Width**: Standard containers are capped at 1280px (max-w-7xl).

## Elevation & Depth
- **Glass Panels**: `rgba(10, 10, 10, 0.6)` with `12px` backdrop blur.
- **Glows**: Use large radial gradients (blur > 100px) behind key assets to simulate light sources.

## Shapes
- **Roundedness**: Primary containers use 24px-32px radii. Interactive elements like buttons and chips always use pill-shaped (999px) rounding.

## Components
- **Navigation**: A floating pill-shaped glass bar centered at the top of the viewport.
- **Case Studies**: Feature massive serif-italic overlays and 4:5 aspect ratio images.
- **FAQ**: Minimalist accordion with "+" to "x" rotation triggers.

## Motion
- **Reveal**: Content should slide up 20px and fade in on page load.
- **Float**: Important floating UI elements should have a slow vertical drift (20px travel).

## Do's and Don'ts
- **Do**: Use serif italics for exactly one word in a headline to create emphasis.
- **Do**: Apply `mask-image` linear gradients to marquees for soft edges.
- **Don't**: Use solid bright backgrounds; stay within the dark palette.
- **Don't**: Use standard square corners for primary containers.

## Accessibility
- Focus on maintaining a 4.5:1 contrast ratio for grey text against the black background.
- Ensure `details` elements provide keyboard-friendly expansion.
