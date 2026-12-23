# InvestoXpert Homepage â€” Design Notes

## Source File
- **Accessible Figma Copy:** `Investoxpert-Final--Copy-` (`heZNMJruwRhaK8tJno8sUu`)
- **Original Link (inaccessible to account):** `JQF99N8wqdjJP60cE1ZOCs`
- **Page:** `0:1` (`Home page`)
- **Desktop Frame:** `1:12437` (`Homepage`, `1440 Ã— 11578.06 px`)
- **Tablet / Mobile Frames:** None present in file. All responsive adaptations are derived from the 1440px desktop design and recorded below.

## Figma Variables (`get_variable_defs` on `1:12437`)
- `Primary`: `#0095DA`
- `Text`: `#32353B`

## Additional Tokens Observed in Sections
- Brand Accent / CTA Crimson: `#E51A4B` (from `1:12438`)
- Font Family: `Poppins` (weights `400`, `500`, `600`, `700` via `next/font/google`)

## Visible Sections Order (`1:12437`)
1. `1:12438` â€” Header / Hero (`1440 Ã— 1024`) â€” **Phase 1**
2. `1:12680` â€” Developer Partner Logo Strip (`1441 Ã— 120`)
3. `1:12762` â€” Featured Projects in Gurgaon (`1440 Ã— 589.9`)
4. `1:12896` â€” Fastest Growing Real Estate Markets in India (`1440 Ã— 547.1`)
5. `1:13078` â€” Market Intelligence / Insights That Move Markets (`1440 Ã— 845.2`)
6. `1:14440` â€” Award & Recognition (`1440 Ã— 777.5`)
7. `1:15576` â€” Schedule a Free Consultation Banner (`1440 Ã— 465`)
8. `1:15577` â€” Why Thousands Trust InvestoXpert (`1440 Ã— 436`)
9. `1:15635` â€” Our Offices + Stats Bar (`1440 Ã— 1327.7`)
10. `1:16318` â€” Video Testimonials (`1440 Ã— 634.5`)
11. `1:16389` â€” Events (`1440 Ã— 393.2`)
12. `1:16957` â€” Buy Your Dream Home with Confidence (6-Step Timeline) (`1120 Ã— 1796.3`)
13. `1:17127` â€” What We Stand For (`1440 Ã— 797.1`)
14. `1:17392` â€” Your Dream Home Is Just One Connection Away (`1440 Ã— 582`)
15. `1:17404` â€” Every Great Investment Starts with a Conversation + FAQ (`1440 Ã— 747`)
16. `1:17512` â€” Footer (`1440 Ã— 495.5`)

---

## Section 1 â€” Header / Hero (`1:12438`)
- **MCP call:** `get_design_context` called once (`1:12438`).
- **Dimensions:** `1440 Ã— 1024 px`.
- **Navbar (`1:12455`):**
  - Padding: `px-[100px] py-[28px]`, height `128px`, space-between.
  - Left: `New IX Logo Black` (`142.022 Ã— 59.53 px`) -> `public/assets/investoxpert-logo-header.svg`. (Center nav items `1:12560`, `1:12569` are `hidden="true"` in Figma.)
  - Right: White pill button (`h-[72px] px-[32px] rounded-full`, `backdrop-blur-[2px]`), label `Contact Us` (`Poppins Medium`, `16px`, `lh 1.5`, `#32353B`).
- **Hero Background:**
  - Stacked image layers `1:12439`â€“`1:12445`; topmost visible image is `1:12445` (`12ae42408018fad7.png`), mirrored horizontally (`-scale-y-100 rotate-180` = `scale-x-[-1]`), shifted right (`right: -120px` on 1440px canvas) -> `public/assets/hero-family.png`.
  - Overlay 1 (`1:12448`): `linear-gradient(90deg, #000000 20.764%, rgba(0,0,0,0) 66.424%)`.
  - Overlay 2 (`1:12449`): `linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.24) 85.729%)`.
- **Hero Copy (`1:12451`):**
  - Left padding `160px`, gap `20px`, positioned vertically centered minus `115px` (`y: 214.5px` on `1024px`).
  - Eyebrow (`1:12452`): `Trusted by 10,000+ Property Buyers` (`Poppins Medium`, `29px`, `lh 1.6`, `tracking -0.005em`, uppercase, white).
  - Heading (`<h1>`, `1:12453`):
    - Line 1: `Indiaâ€™s` (`Poppins Bold`, `100px`, `lh 72.8px`, `tracking -0.01em`, white)
    - Line 2: `#1 ` (`#E51A4B`) + `Real Estate Partner` (white), `Poppins Bold`, `32px`, `lh 39px`, `tracking -0.01em`.
  - Body (`1:12454`): `We don't just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across India.` (`Poppins Regular`, `20px`, `lh 1.6`, `tracking -0.005em`, max-width `480px`, white).
- **Floating Search Bar (`1:12646`):**
  - At `y: 666px` + `pt-[24px]` (`690px` visual top), `px-[160px]` (`max-w-[1120px]` inner).
  - Tabs (`1:12648`): `rounded-t-[8px] border-[0.5px] border-white backdrop-blur-[10.5px] overflow-hidden`
    - Active tab (`Buy`): `bg-white/50 text-white`
    - Inactive (`Rent`): `bg-white/20 text-white/70`
    - Inactive (`AI`): `bg-white/10 text-white/70` + sparkle icon (`icon-ai-sparkle-lg.svg`, `25.657 Ã— 30.201px`, mirrored).
  - Panel (`1:12659`): `bg-white border-[0.5px] border-white rounded-b-[8px] rounded-tr-[8px] px-[32px] py-[42px]`.
    - `Type` (`Poppins Medium`, `22px`, `#32353BB3`), value `Resendential` (`Poppins Medium`, `24px`, `#32353B`, **exact typo preserved from Figma â€” flagged for review**), chevron `icon-chevron-down.svg` (`28 Ã— 28`).
    - Vertical divider (`40px` height).
    - `Where` (`Poppins Medium`, `22px`, `#32353BB3`), search icon `icon-search.svg` (`28 Ã— 28`), placeholder `Search by location, project, builder, PIN code, or ask AI...` (`Poppins Regular`, `12px`, `rgba(0,0,0,0.5)` at `opacity-80`), right sparkle icon `icon-ai-sparkle-sm.svg` (`18 Ã— 21.187px`, mirrored).
    - Vertical divider (`40px` height).
    - Button (`1:12679`): `Browse Properties` (`bg-[#E51A4B]`, `rounded-[8px]`, `px-[42px] py-[16px]`, `Poppins Medium`, `20px`, white, `h-[76px]`, `w-[264px]`).
- **Responsive Decisions (no mobile/tablet Figma frames):**
  - Navbar shrinks padding cleanly (`px-4 sm:px-8 lg:px-[100px]`), `Contact Us` pill scales down on mobile (`h-11 px-5 text-sm lg:h-[72px] lg:px-8 lg:text-base`) alongside a clean `MobileMenu` drawer button on `< lg` screens (since desktop links are hidden in Figma, mobile drawer surfaces Contact Us + section jump links).
  - Hero text scales fluidly (`text-[52px] sm:text-[72px] lg:text-[100px]` for `Indiaâ€™s`) and stacks nicely above the search widget on narrow viewports with no overlap.
  - Search widget stacks vertically on `< lg` screens (`Type` + `Where` + full-width `Browse Properties`), keeping horizontal 3-column layout at `lg+` / `1440px`.
  - Background overlay strengthens slightly on narrow screens so white text maintains strong contrast.

---

## Section 2 â€” Developer Partner Logo Strip (`1:12680`)
- **MCP call:** `get_design_context` called once (`1:12680`) + `download_assets` for composite SVG logos (`1:12684` Palm Olympia, `1:12750` Emaar India).
- **Status:** Complete (`src/components/sections/DeveloperStrip.tsx`).
- **Details:** `#F7F8F8` bg, `h-[120px]` desktop, label `Our Trusted Developers` (`Manrope SemiBold 12px`, `#1A1A18`, uppercase), 7 SVG logos (`Palm Olympia`, `M3M`, `Lodha`, `DLF`, `Sobha Realty`, `Omaxe`, `Emaar India`), `& 50+ More` outlined button (`border-[1.192px] border-black rounded-[7.153px]`).

## Section 3 â€” Featured Projects (`1:12762`)
- **MCP call:** `get_design_context` called once (`1:12762`) + `download_assets` for Adani badge (`1:12793`).
- **Status:** Complete (`src/components/sections/FeaturedProjectsSection.tsx`, `src/components/ui/ProjectCard.tsx`).
- **Exact Figma spellings kept verbatim:** `"Feature Projects"`, `"Featured Project in Gurgaon"`, `"Procession: Dec 2027"`, `"Procession: Dec 2026"`.
- **Quirk flagged:** Card 4 (`Emaar Urban Oasis`, `1:12860`) displays the M3M logo badge (`1:12865`) in the Figma file â€” kept verbatim per design-slot fidelity rule.
- **Fonts introduced:** `Inter` (`300â€“700`) added via `next/font/google`.

## Section 4 â€” City Markets (`1:12896`)
- **MCP call:** `get_design_context` called once (`1:12896`).
- **Status:** Complete (`src/components/sections/CityMarketsSection.tsx`).
- **5 Cities:** Gurgaon (`â‚¹ 16,500/ sq. ft.`), Noida (`â‚¹ 6,250/ sq. ft.`), Pune (`â‚¹ 9,200/ sq. ft.`), Mumbai (`â‚¹ 27,000/ sq. ft.`), Bangalore (`â‚¹ 11,000/ sq. ft.`).

## Section 5 â€” Market Intelligence (`1:13078`)
- **MCP calls:** `1:13078` returned sparse XML; fetched visible children in parallel (`1:13079`, `1:13449`, `1:13657`, `1:13868`, `1:14079`) + `download_assets` (`1:14311` circle arrow).
- **Status:** Complete (`src/components/sections/MarketIntelligenceSection.tsx`).
- **Interactive behavior:** Left/right circular arrow buttons cycle the 2Ã—2 card order smoothly (keyboard accessible).

## Section 6 â€” Award & Recognition (`1:14440`) â€” BLOCKED BY MCP RATE LIMIT
- **Succeeded before limit:**
  - `1:14441` (Header): `AWARD &  RECOGNITION` / `A Decade of Trust. A Legacy of Excellence.` / subtitle
  - `1:14756` (Bottom button): `Click heer  To View All` (exact typo in Figma!)
- **Failed due to Starter plan MCP tool call limit:**
  - `1:14759`, `1:14777`, `1:14795`, `1:14813` (Award cards 1â€“4)
- **Not yet requested (pending MCP limit reset or upgrade):**
  - Section 7: `1:15576` (Schedule a Free Consultation banner)
  - Section 8: `1:15577` (Why Thousands Trust InvestoXpert)
  - Section 9: `1:15635` (Our Offices + Stats Bar)
  - Section 10: `1:16318` (Video Testimonials)
  - Section 11: `1:16389` (Events)
  - Section 12: `1:16957` (Buy Your Dream Home 6-Step Timeline)
  - Section 13: `1:17127` (What We Stand For)
  - Section 14: `1:17392` (Connection Away CTA Banner)
  - Section 15: `1:17404` (Conversation CTA + FAQ Accordion)
  - Section 16: `1:17512` (Footer)

---

## Sections 6â€“16 â€” Decoded from Local `.fig` Archive (`Investoxpert Final (Copy).fig`)
- **Source:** Extracted `canvas.fig` (deflate schema + zstd Kiwi scenegraph via Node v24 `zlib.zstdDecompressSync`) and copied all 32 visible raw image assets directly from `images/` inside the archive into `public/assets/`.
- **Section 6 (`1:14440`) â€” Awards & Recognition:** `AwardsSection.tsx`. Preserved exact `"Click heer  To View All"` CTA text and `"AWARD &  RECOGNITION"` eyebrow.
- **Section 7 (`1:15576`) â€” Consultation Banner:** `ConsultationBanner.tsx`. Verified visually that `banner-consultation.png` has the headline and `"Contact Us"` button flattened into the image layer in Figma.
- **Section 8 (`1:15577`) â€” Why Thousands Trust InvestoXpert:** `WhyTrustSection.tsx`. `#F4F2F1` background, 4 white cards with colored icon circles (`#fae8f3/#e51a4b`, `#d8ffe4/#289048`, `#e8f8ff/#0095da`, `#fff2dd/#d97706`).
- **Section 9 (`1:15635`) â€” Our Offices + Stats Bar:** `OfficesSection.tsx`. 8 office cards (`Noida HQ`, `Gurgaon`, `Dubai`, `Mumbai (Thane West)`, `Pune`, `Bangalore`, `Hyderabad`, `Kolkata`) + maroon linear-gradient stats bar (`#1c0309 â†’ #820f2b â†’ #1c0309`). Visually verified `office-gurgaon.png` (CyberHub night) and `office-bangalore.png` (Vidhana Soudha).
- **Section 10 (`1:16318`) â€” Video Testimonials:** `VideoTestimonialsSection.tsx` (`"use client"`). `#0b1310` dark surface, interactive featured switcher via 3 side cards + 4 dots.
- **Section 11 (`1:16389`) â€” Events:** `EventsSection.tsx` (`"use client"`). Horizontal gallery with wider featured first card + right circular arrow rotation.
- **Section 12 (`1:16957`) â€” Buy Your Dream Home with Confidence:** `BuyingJourneySection.tsx`. Dark `#00060d` banner + commitment divider + alternating 6-step vertical timeline (`01`â€“`06`) with center spine and dots.
- **Section 13 (`1:17127`) â€” What We Stand For:** `WhatWeStandForSection.tsx`. Split intro + team photo (`about-team.jpg`) + overlapping 4-column `#fffdfb` values strip.
- **Section 14 (`1:17392`) â€” Connection Away CTA:** `ConnectionBannerSection.tsx`. `#ebebeb` band + `cta-family-connection.png` blended cleanly with `mix-blend-multiply`.
- **Section 15 (`1:17404`) â€” Conversation CTA + FAQ Accordion:** `ConversationFaqSection.tsx` (`"use client"`). Split CTA with 2 buttons + `#faf9f9` FAQ strip with 5 expandable accordion rows (verbatim `"InvestXpert"` kept in FAQ #1).
- **Section 16 (`1:17512`) â€” Footer:** `Footer.tsx`. Pure `#000000` 4-column footer reusing `investoxpert-logo-header.svg`, verbatim copy including `"Contact Us"` heading on column 3.

