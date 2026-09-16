---
name: Editorial Brutalism
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5d5e66'
  on-secondary: '#ffffff'
  secondary-container: '#e3e1ec'
  on-secondary-container: '#63646c'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e3e1ec'
  secondary-fixed-dim: '#c6c5cf'
  on-secondary-fixed: '#1a1b22'
  on-secondary-fixed-variant: '#46464e'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  border-subtle: '#f4f4f5'
  surface-translucent: rgba(255, 255, 255, 0.75)
  blob-cool: '#cbd5e1'
  blob-warm: '#e5e7eb'
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 88px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Playfair Display
    fontSize: 52px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-footer:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 66px
    letterSpacing: -0.02em
  display-footer-mobile:
    fontFamily: Playfair Display
    fontSize: 42px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-section:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-section-mobile:
    fontFamily: Playfair Display
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 30px
    letterSpacing: -0.01em
  headline-card:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 30px
  lead-accent:
    fontFamily: Playfair Display
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 22px
  eyebrow:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '800'
    lineHeight: 14px
    letterSpacing: 0.38em
  nav-link:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '800'
    lineHeight: 14px
    letterSpacing: 0.28em
  tag-badge:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.14em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
  space-3xl: 6rem
---

# Design System & Specifications: Rohan Kapoor Portfolio

Comprehensive design specification document for the personal portfolio website of **Rohan Kapoor** (AI & Machine Learning Engineer).

---

## 1. Brand Identity & Visual Language

### Concept & Philosophy
- **Aesthetic**: High-end editorial typography combined with clean, brutalist-minimalist architectural layouts and subtle ambient micro-animations.
- **Tone**: Professional, intellectual, research-focused, and modern.
- **Theme**: Light mode with warm/cool neutral balances, high contrast typography, and organic background depth.

---

## 2. Color Palette & Surface Tokens

| Token | CSS Variable / Value | Purpose & Application |
| :--- | :--- | :--- |
| **Canvas Background** | `--bg: #ffffff` | Base page background |
| **Primary Text** | `--text: #000000` | High-contrast headings, primary buttons, logo mark |
| **Muted / Secondary Text** | `--muted: #71717a` | Subheadings, eyebrow badges, meta labels, body descriptions |
| **Borders & Rules** | `--border: #f4f4f5` / `rgba(0,0,0,0.06 - 0.12)` | Subtle container dividers, card borders, section bounds |
| **Card / Surface Fill** | `rgba(255,255,255,0.5 - 0.9)` | Frosted glassmorphic card backgrounds |
| **Primary Drop Shadow** | `--shadow: 0 18px 40px rgba(0,0,0,.08)` | Elevating image portraits and floating elements |
| **Modal Shadow** | `0 30px 80px rgba(0,0,0,0.2)` | Floating dialogue elevation |

### Ambient Background Layering
1. **Base Layer**: Pure white canvas (`#ffffff`).
2. **Subtle Grid**: 40px x 40px linear gradient grid at 40% opacity (`rgba(0,0,0,0.02)`).
3. **Breathing Gradient**: Diagonal sweep (`#f8fafc` &rarr; `#ffffff` &rarr; `#f1f5f9`) running on a 12s infinite cycle (`bg-breath`).
4. **Organic Atmospheric Blobs**:
   - Blob 1: `#cbd5e1` at 35% opacity, 140px blur filter, 25s orbiting trajectory.
   - Blob 2: `#e5e7eb` at 35% opacity, 140px blur filter, 30s orbiting trajectory.
5. **Film Grain / Noise**: SVG fractal turbulence filter overlay set to 2% opacity and `mix-blend-mode: overlay`.

---

## 3. Typography Hierarchy

The typographic system pairs an editorial serif with a precise, structural neo-grotesque sans-serif.

| Role | Font Family | Weight | Size / Clamp | Letter Spacing / Transform |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `Playfair Display`, serif | 700 / 400 (italic) | `clamp(52px, 7vw, 88px)` | `-0.02em`, line-height: `0.9` |
| **Section Headings** | `Playfair Display`, serif | 700 | `clamp(26px, 3.5vw, 40px)`| `-0.01em`, line-height: `1.1` |
| **Footer Display** | `Playfair Display`, serif | 700 / 400 (italic) | `clamp(42px, 6vw, 72px)` | `-0.02em`, line-height: `0.92` |
| **Card / Project Titles** | `Playfair Display`, serif | 700 | `20px - 26px` | Normal |
| **Hero Lead / Accents** | `Playfair Display`, serif | 400 / Italic | `14px - 22px` | Italicized subtitle rhythm |
| **Body Copy** | `Inter`, sans-serif | 400 / 500 | `14px - 16px` | `line-height: 1.6 - 1.7` |
| **Eyebrows & Subtitles** | `Inter`, sans-serif | 800 / 900 | `10px` | `letter-spacing: 0.38em - 0.4em`, Uppercase |
| **Navigation Links** | `Inter`, sans-serif | 800 | `10px` | `letter-spacing: 0.28em`, Uppercase |
| **Tags & Badges** | `Inter`, sans-serif | 700 / 900 | `10px - 13px` | `letter-spacing: 0.12em - 0.18em`, Uppercase |
