# DWH TECH SOLUTIONS
# Next Development Session Plan

**Version:** 0.2.0

**Status:** Homepage Foundation Completed

**Prepared On:** August 2026

---

# Project Vision

The objective is to build a premium software company website that reflects modern engineering principles rather than relying on flashy animations or generic templates.

The website should communicate:

- Professionalism
- Trust
- Engineering Excellence
- Modern Technology
- Premium Design
- Long-term Maintainability

---

# Current Project Status

## Homepage

### Completed

✔ Global Theme

✔ Color Palette

✔ Typography

✔ Hero Section

✔ What We Build

✔ Services

✔ Process

✔ Liquid Glass Design System (Version 1)

---

### Removed

These sections were intentionally removed after UX evaluation.

- Technologies
- Hero Service Chips

Reason

The homepage should communicate value first.

Technical implementation details belong on dedicated pages.

---

# Current Homepage Flow

```
Home
│
├── Navbar
│
├── Hero
│
├── What We Build
│
├── Services
│
├── Process
│
├── CTA (Pending)
│
└── Footer (Pending)
```

---

# Homepage Design Philosophy

The homepage should answer six questions.

```
Who are you?

↓

What do you build?

↓

What services do you offer?

↓

How do you work?

↓

How do I contact you?

↓

Let's build together.
```

Nothing else.

No unnecessary information.

No repetitive sections.

---

# Session 2 Objective

## Build the Navigation System

This will become one of the most important reusable components in the project.

The navigation should remain unchanged throughout the rest of development.

---

# Navigation Architecture

```
Navbar

│

├── Logo

├── Navigation Capsule

│       ├── Home
│       ├── Services
│       ├── About
│       ├── Portfolio
│       ├── Blog
│       └── Contact

├── CTA Button

└── Mobile Navigation
```

---

# Desktop Layout

```
┌──────────────────────────────────────────────────────────────────────┐

LOGO

        Home

        Services

        About

        Portfolio

        Blog

        Contact

                    Free Consultation →

└──────────────────────────────────────────────────────────────────────┘
```

Navigation should appear centered inside a rounded capsule.

CTA should remain visually separated.

---

# Mobile Layout

```
┌───────────────────────────────┐

LOGO                      ☰

└───────────────────────────────┘
```

Opening Menu

```
Home

Services

About

Portfolio

Blog

Contact

────────────────────

Free Consultation →
```

---

# Scroll Behaviour

Top of Page

```
Transparent

Minimal

Large
```

After Scrolling

```
Floating

Rounded

Blurred

Shadow

Smaller Height
```

Transition should feel effortless.

---

# Navigation Component Structure

```
components

layout

Navbar.tsx

NavLink.tsx

MobileMenu.tsx

Logo.tsx
```

Configuration

```
config

navigation.ts
```

---

# Reusable Design System

Current

```
LiquidGlass
```

Next Components

```
GlassButton

GlassBadge

GlassPanel

SectionTitle

SectionDescription

BackgroundEffects
```

---

# Design Language

Visual Direction

```
Apple

↓

Linear

↓

Stripe

↓

Vercel

↓

DWH Identity
```

The final design should be inspired by these products but remain original.

---

# Motion Philosophy

Animation should support usability.

Never distract.

Animation Guidelines

- Soft
- Fast
- Predictable
- Purposeful

Avoid

- Large rotations
- Excessive glow
- Long animations
- Heavy parallax

---

# Spacing System

```
Section Padding

Top

96px

Bottom

96px

Container

1280px

Grid Gap

24px

Card Radius

24px

Button Radius

9999px
```

---

# Color System

Primary

```
#412D15
```

Dark

```
#1F150C
```

Background

```
#F8F6F2
```

Accent

```
#E1DCC9
```

Glass

```
rgba(255,255,255,.08)
```

---

# Typography

Headings

Outfit

Body

Inter

Hierarchy

```
Hero

↓

Section Title

↓

Section Description

↓

Card Title

↓

Body Text

↓

Small Text
```

---

# Component Principles

Every component should be

Reusable

Independent

Responsive

Accessible

Maintainable

Composable

---

# Immediate Tasks

```
Navbar

↓

Responsive Mobile Menu

↓

Scroll Animation

↓

CTA Section

↓

Footer
```

---

# After Homepage

```
Homepage

↓

About

↓

Services

↓

Portfolio

↓

Contact

↓

Blog

↓

CMS
```

---

# About Page

Structure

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

Why Businesses Partner With Us

↓

CTA
```

No fake experience.

No fake awards.

No exaggerated claims.

---

# Services

Each service should have

```
Overview

↓

Benefits

↓

Features

↓

Process

↓

FAQ

↓

CTA
```

---

# Portfolio

Projects should be presented as

```
Challenge

↓

Solution

↓

Technology

↓

Result
```

instead of image galleries.

---

# Long-Term Architecture

```
Frontend

↓

Next.js

↓

API Routes

↓

Prisma

↓

PostgreSQL

↓

Payload CMS

↓

Vercel
```

---

# Development Principles

Always prefer

```
Reusable Components

↓

Design System

↓

Performance

↓

Accessibility

↓

Scalability
```

over quick solutions.

---

# End Goal

Create a website that feels less like a marketing page and more like a premium software product.

Visitors should immediately understand that DWH Tech Solutions values engineering quality, thoughtful design, and long-term partnerships.

The codebase should remain clean, modular, and scalable so that future additions—such as a client portal, CMS, AI integrations, and an admin dashboard—can be introduced without major restructuring.