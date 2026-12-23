# InvestoXpert Homepage

Standalone, responsive Next.js (App Router) implementation of the **InvestoXpert** homepage built from the provided Figma design (`Investoxpert Final`, frame `1:12437`), demonstrating clean component architecture, strict TypeScript, Tailwind CSS design tokens, and per-request Server-Side Rendering (SSR).

> **Note:** This folder contains **only** the Homepage route (`/`), its components, data, types, and 70 Figma assets (`public/assets/`). No other pages (`/culture`, `/projects`, `/city`) are included here.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `5` (`strict: true`, zero `any`)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) with Figma design tokens
- **Fonts:** `Poppins`, `Inter`, and `Manrope` via `next/font/google`
- **Media:** `next/image` with all assets exported from Figma into `public/assets/`

No third-party UI kits or icon libraries were installed.

---

## Getting Started

```bash
npm install
npm run dev
```


## Server vs. Client Components, SSR & App Router

- **Server Components by default:** `Header`, `Footer`, `HeroSection`, `DeveloperStrip`, `CityMarketsSection`, `AwardsSection`, `ConsultationBanner`, `WhyTrustSection`, `OfficesSection`, `BuyingJourneySection`, `WhatWeStandForSection`, and `ConnectionBannerSection` render strictly on the server.
- **`"use client"` only on interactive leaves:** `MobileMenu`, `HeroSearchBar`, `FeaturedProjectsSection`, `MarketIntelligenceSection`, `VideoTestimonialsSection`, `EventsSection`, and `ConversationFaqSection`.
- **SSR demonstration (`src/app/page.tsx`):** `HomePageContent` calls `await connection()` (from `next/server`) before `await getHomeData()` inside `<Suspense>`, demonstrating per-request server rendering under Next.js `16.5.3` (`cacheComponents: true`). For rarely changing marketing copy, static rendering or ISR (`revalidate`) is preferable in production for CDN caching and faster TTFB.

---
