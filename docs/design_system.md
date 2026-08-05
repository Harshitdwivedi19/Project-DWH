# DWH TECH SOLUTIONS
# Design System

**Version:** 1.0.0

**Status:** Active

---

# Purpose

This document defines the visual identity, interaction principles, and reusable design language for the DWH Tech Solutions website.

Every component, page, and future feature should follow these guidelines to maintain consistency, scalability, and a premium user experience.

---

# Brand Identity

## Brand Personality

DWH Tech Solutions should feel:

- Professional
- Modern
- Trustworthy
- Intelligent
- Minimal
- Technical
- Premium

The design should never feel:

- Overly corporate
- Flashy
- Playful
- Cluttered
- Template-based

---

# Design Philosophy

The interface should communicate confidence through simplicity.

Users should immediately understand:

> "These people build modern software."

The design should emphasize:

- Excellent typography
- White space
- Consistency
- Clean layouts
- Purposeful animations
- High-quality interactions

Every animation must improve the experience rather than distract from it.

---

# Visual Inspiration

Reference products:

- Apple
- Linear
- Stripe
- Vercel
- Raycast
- Notion

These are references for quality and interaction—not templates to copy.

---

# Color Palette

## Primary

```
#412D15
```

Used for:

- Primary buttons
- Active navigation
- Icons
- Highlights

---

## Dark

```
#1F150C
```

Used for:

- Headings
- Footer
- Dark backgrounds

---

## Accent

```
#E1DCC9
```

Used for:

- Hover states
- Borders
- Cards
- Decorative elements

---

## Background

```
#F8F6F2
```

Primary page background.

---

## White

```
#FFFFFF
```

Cards

Glass

Typography on dark surfaces

---

# Glass Material

The project uses a custom Liquid Glass system.

Characteristics:

- Crystal appearance
- Soft blur
- Subtle reflections
- Warm highlights
- Thin borders
- Gentle shadows

Avoid:

- Neon glows
- Heavy transparency
- Excessive blur
- Rainbow effects

---

# Typography

## Heading Font

Outfit

Used for:

- Hero
- Section titles
- Card titles

Characteristics:

- Bold
- Clean
- Modern

---

## Body Font

Inter

Used for:

- Paragraphs
- Buttons
- Navigation
- Forms

Characteristics:

- Highly readable
- Neutral
- Professional

---

# Typography Scale

Hero

```
text-6xl
```

Section Title

```
text-4xl
```

Card Title

```
text-xl
```

Paragraph

```
text-lg
```

Small Text

```
text-sm
```

Labels

```
text-xs
```

---

# Spacing System

Section

```
py-24
```

Container

```
max-w-7xl
```

Card Padding

```
p-6
```

Grid Gap

```
gap-6
```

Component Gap

```
gap-4
```

Avoid arbitrary spacing values unless necessary.

---

# Border Radius

Cards

```
rounded-3xl
```

Buttons

```
rounded-full
```

Navigation Capsule

```
rounded-full
```

Small Elements

```
rounded-xl
```

Consistency is preferred over variety.

---

# Shadows

Use layered shadows.

Example:

```
Soft

↓

Medium

↓

Hover
```

Avoid:

- Sharp shadows
- Very dark shadows
- Large glowing effects

---

# Icons

Library

Lucide React

Guidelines

- 24px standard
- Consistent stroke
- Primary color
- Minimal decoration

Icons should support the content—not dominate it.

---

# Buttons

Primary

Dark background

White text

Rounded

Subtle lift on hover

---

Secondary

Outline

Transparent

Primary border

---

Ghost

Transparent

Hover background only

---

Never use:

- Gradient buttons
- Neon buttons
- Heavy shadows

---

# Navigation

Desktop

```
Logo

↓

Navigation Capsule

↓

CTA
```

Mobile

```
Logo

↓

Hamburger Menu

↓

Slide Drawer
```

Navbar should remain:

- Sticky
- Responsive
- Minimal

---

# Motion Principles

Animations should be:

- Fast
- Smooth
- Purposeful

Recommended durations

```
150ms

200ms

300ms
```

Avoid:

- Slow transitions
- Excessive movement
- Large rotations

---

# Hover Effects

Cards

- Slight lift
- Soft shadow
- Border enhancement

Buttons

- Small translateY
- Background transition

Navigation

- Background change
- Active pill

---

# Layout Principles

Every page follows:

```
Hero

↓

Content

↓

Supporting Content

↓

CTA

↓

Footer
```

Each section should answer one question only.

---

# Homepage Structure

```
Navbar

↓

Hero

↓

What We Build

↓

Services

↓

Process

↓

CTA

↓

Footer
```

---

# About Page Structure

```
Hero

↓

Who We Are

↓

Mission

↓

Values

↓

Development Philosophy

↓

CTA
```

---

# Services Structure

Each service should include:

```
Overview

↓

Benefits

↓

Process

↓

FAQ

↓

CTA
```

---

# Portfolio Structure

Case Study

```
Problem

↓

Research

↓

Solution

↓

Technology

↓

Outcome
```

Never display projects as a simple gallery.

---

# Component Architecture

```
UI

↓

Shared

↓

Cards

↓

Layout

↓

Sections

↓

Pages
```

Components should remain reusable.

---

# Naming Conventions

Components

```
PascalCase
```

Example

```
Hero.tsx

ProcessCard.tsx

GlassButton.tsx
```

Files

```
kebab-case
```

Example

```
what-we-build.tsx

section-title.tsx
```

---

# Accessibility

Every page should include:

- Semantic HTML
- Proper heading hierarchy
- Keyboard navigation
- Visible focus states
- Sufficient color contrast

---

# Performance

Prefer:

- Server Components where appropriate
- Client Components only when interactivity is required
- Lazy loading for heavy sections
- Optimized images
- Minimal JavaScript

---

# Code Principles

Every new component should be:

Reusable

Composable

Maintainable

Readable

Responsive

Accessible

Avoid duplicate logic.

---

# Long-Term Vision

The design system should scale to support:

- Marketing Website
- Blog
- Portfolio
- CMS
- Admin Dashboard
- Client Portal
- AI Tools

without changing the visual identity.

---

# Guiding Principle

> Build fewer components, but build them exceptionally well.

Every new page should feel like it belongs to the same product—not just the same website.