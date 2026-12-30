# MedhāVatika UI & Learning Architecture Research

**Date:** December 30, 2026  
**Researcher:** Antigravity (for Tanvi Beer)  
**Target Module:** Grade 7 · Science · Chapter 1 — *The Ever-Evolving World of Science*  
**Workspace:** `C:/Users/Tanvi/OneDrive/Desktop/medhavatika-G7-The Ever-Evolving World of Science`

---

## 1. Research Scope & Access Status

Three live URLs (plus related public routes discovered on both domains) were inspected directly in a headless browser session. Access results are reported transparently below without assuming or fabricating gated content.

| URL | Status | Platform Stack | Publicly Accessible? |
|---|---|---|---|
| `https://www.medhavatika.com/` | HTTP 200 OK | React + Tailwind CSS SPA | Yes (marketing homepage) |
| `https://www.medhavatika.com/medhalab?grade=grade-7` | HTTP 200 OK | React + Tailwind CSS SPA | Yes (Grade 7 overview) |
| `https://www.medhavatika.com/learn` | HTTP 200 OK | React + Tailwind CSS SPA | Yes (workspace shell & grade picker) |
| `https://www.medhavatika.com/learn/subjects?grade=grade-7` | Client redirect → `/login` | React + Tailwind CSS SPA | **No — login wall** |
| `https://www.medhavatika.com/medhagames` | HTTP 200 OK | React + Tailwind CSS SPA | Yes (games overview; cards labeled *Coming Soon*) |
| `https://www.medhavatika.com/pricing` | HTTP 200 OK | React + Tailwind CSS SPA | Yes (no published pricing) |
| `https://www.medhavatika.com/language-lab/sanskrit` | HTTP 200 OK | React + Tailwind CSS SPA | Yes (notes course lessons not published yet) |
| `https://rdpa.in/courses/grade-7/lessons/reproduction-in-plants/` | Redirect → `/subscribe-plan/?restricted=lp_course` | WordPress + Astra + Elementor + LearnPress | **No — paid membership paywall** |
| `https://rdpa.in/courses/grade-7/lessons/waste-water-story/` | Redirect → `/subscribe-plan/?restricted=lp_course` | WordPress + Astra + Elementor + LearnPress | **No — paid membership paywall** |
| `https://rdpa.in/courses/grade-7/` | Redirect → `/subscribe-plan/?restricted=lp_course` | WordPress + Astra + Elementor + LearnPress | **No — paid membership paywall** |
| `https://rdpa.in/` | HTTP 200 OK | WordPress + Astra + Elementor | Yes (legacy marketing homepage) |
| `https://rdpa.in/medhagames/` | HTTP 200 OK | WordPress + Astra + Elementor | Yes (lists 3 mini-games) |
| `https://rdpa.in/kathavatika/` | HTTP 200 OK | WordPress + Astra + Elementor | Yes (story showcase cards) |

### Key Access Finding
- **`medhavatika.com`** is the **new React + Tailwind CSS flagship application**. Its public UI design system, navigation, workspace shell, and `LEARNING ESSENTIALS` structure are fully observable, while actual Grade 7 subject/lesson internals require login (`/login`).
- **`rdpa.in`** is an **older WordPress + LearnPress deployment** of MedhāVatika. Both requested Grade 7 lesson references (`reproduction-in-plants` and `waste-water-story`) and the Grade 7 course outline redirect immediately to a paid annual membership checkout wall (`Starter ₹1,499/year`, `Elite ₹5,500/year` via Razorpay). Internal lesson layouts on `rdpa.in` could **not** be inspected without a paid account.

---

## 2. Visual Evidence (Captured Screenshots)

Key visual captures stored during browser inspection:

- `medhavatika.com/` homepage hero — *desktop view showing topbar, MedhāVatika Devanagari logo, dark navy hero overlay, mint highlight typography, pill CTA*
- `medhavatika.com/medhalab?grade=grade-7` — *Digital Science & Mathematics Lab hero banner with classroom microscope/smartboard imagery, mint accent CTA, outlined secondary button*
- `medhavatika.com/learn` — *Dark teal left workspace sidebar + warm cream `#F8F7F2` main canvas with 4-column grade cards*
- `medhavatika.com/pricing` — *Deep teal subpage banner + subtle faint science icon background texture (DNA, flask, book)*
- `medhavatika.com/learn/subjects?grade=grade-7` — *Redirected `/login` wall*
- `rdpa.in/courses/grade-7/lessons/reproduction-in-plants/` — *Redirected `"Unlock the Feature"` paywall with book-tree artwork and Elite/Starter pricing cards*
- `rdpa.in/courses/grade-7/lessons/waste-water-story/` — *Same `"Unlock the Feature"` paywall*
- `rdpa.in/` — *Legacy homepage with glowing circuit-leaf hero*

---

## 3. MedhāVatika Actual Visual Identity & Design System (`medhavatika.com`)

### 3.1 Color Palette (Extracted from Live Tailwind Classes)
| Role | Hex Values Observed | Usage |
|---|---|---|
| Deep Navy / Hero Scrim | `#071D36`, `#092D42`, `#102F40` | Full-bleed hero overlays (`from-[#071D36]/90 via-[#071D36]/65 to-[#071D36]/15`), scroll-to-top button |
| Primary Dark Teal | `#173B50`, `#173F50`, `#176B87`, `#12566D` | `/learn` workspace sidebar, section headings, subpage banners |
| Brand Emerald Green | `#2E9B70` (hover `#247D5A`), `#269B70`, `#1E805C` | Primary CTA pills, active links (`Sign up`), arrow accents |
| Soft Mint Accent | `#A8E6C3`, `#B5DCD0` | Highlighted display headline words, MedhaLab hero button fill, dark-surface badges |
| Warm Cream Canvas | `#F8F7F2`, `#FFFEFA` | `/learn` main workspace background (calm, textbook-friendly readability) |
| Cool Light Surface / Borders | `#FFFFFF`, `#F5FAFC`, `#EAF4F7`, `#EFF8F4`, `#D7E5E9`, `#D8E6EB`, `#DDE8EC`, `#E0EBEF` | Cards, header dividers (`border-r border-[#d7e5e9]`), tinted pills |
| Neutral Body / Muted Text | `#252525`, `#455B68`, `#596B78`, `#647580`, `#758590`, `#82929B` | Body copy, subtitles, metadata, breadcrumbs |

### 3.2 Contrast with Legacy `rdpa.in`
The legacy WordPress site uses LearnPress default colors (`#ffb606` gold/amber, `#442e66` purple) and lime green buttons. **Our new chapter MUST align with the newer flagship `medhavatika.com` design language** (deep teal + emerald green + soft mint + warm cream `#F8F7F2`), NOT the legacy WordPress theme—while warm amber (`#E09F2D` / `#FEF3C7`) can be used sparingly for achievement badges or hint highlights.

### 3.3 Typography
- **Display & UI Headings:** `Plus Jakarta Sans` (bold geometric sans, crisp legibility, tight tracking on hero headlines).
- **Supporting Body Copy:** `Poppins` (friendly, rounded readability well-suited for Grade 7 / ages 11–13).
- **Eyebrow Labels:** Uppercase tracked (`tracking-[0.2em]`), small (`11–12px`), muted teal or mint on dark heroes and emerald `#2E9B70` on light surfaces.
- **Scale cues:** Clean `15–16px` body copy, generous line-height (`1.6–1.7`), bold section headers.

### 3.4 Shape, Elevation & Imagery
- **Buttons:** Rounded pill primary CTAs (`rounded-full`) on marketing views; crisp softly rounded action buttons (`rounded-lg` / `rounded-xl`) on `/medhalab` and `/learn`.
- **Cards:** Clean white bordered cards (`bg-white border border-[#d7e5e9] rounded-xl`), subtle hover lift & emerald border accent—flat, airy, low shadow (not heavy glassmorphism or dark neon).
- **Subtle Science Texture:** Faint low-opacity background illustrations (DNA helix, flask, open book) visible on `/pricing` white sections.
- **Brand Motif:** Tricolor open-book MedhāVatika logo (`मेधावाटिका`) with Devanagari script. For Chapter 1, we pair this cleanly with a subtle **paper-plane & butterfly flight path** echoing the NCERT *Curiosity* textbook motif.

---

## 4. Navigation, Layout & Observed Learning Structure

### 4.1 Global Header (`medhavatika.com`)
- Sticky clean white bar (`min-h-[82px]`, `max-w-[1400px]`).
- Left: MedhāVatika logo mark.
- Center: Vertical-pipe-separated links (`Home | MedhaLab™ ▾ | Language Lab ▾ | MedhaGames™ | Login | Sign up`).
- Right: Bordered language selector button (`English ▾`).
- Mobile: Collapses into hamburger menu + compact `EN ▾` control.

### 4.2 Workspace Shell (`/learn` — Direct Blueprint for Our Chapter Shell)
`/learn` provides the clearest structural insight into how MedhāVatika actually organizes student learning:
- **Left Fixed Dark-Teal Sidebar (`#173B50`–`#173F50`)**:
  - Top `"YOUR CLASS"` badge card (we adapt this to **Grade 7 · Science · Chapter 1** + live progress meter).
  - `"WORKSPACE"` navigation with rounded white active pill (`My learning space`, `All subjects`, `My progress`, `My assignments`, `Class hub`) and pastel-tinted rounded-lg icon badges.
  - `"EXPLORE SUBJECTS"` counter section (adapted to our **Chapter Expedition Stages** checklist with live completion checkmarks and XP/badge tally!).
  - `"LEARNING ESSENTIALS"` navigation — **explicitly revealing MedhāVatika's 5 core lesson essentials**:
    1. **Lesson architecture**
    2. **Video lessons** *(adapted to narrated interactive explanations + audio controls)*
    3. **EduNotes** *(visual summary reference notes)*
    4. **Practice & quizzes** *(interactive mastery checks)*
    5. **Assessments** *(final chapter checkpoint & certificate)*
  - Bottom encouraging prompt: *"Need a hand? Every question is a chance to grow."*
- **Main Content Area**:
  - Top compact banner with breadcrumb (`Home / MedhaLab / Grade 7 / Science / Ch. 1`), tracked eyebrow, bold headline with mint highlight word.
  - Warm cream `#F8F7F2` scrollable workspace with spacious `max-w-[1200px]` inner content cards.

### 4.3 Pedagogical Framework Observed on `medhavatika.com`
Across both `medhavatika.com` and `rdpa.in`, MedhāVatika emphasizes four explicit principles:
1. **Learn → Understand → Apply → Grow** (its published 4-stage learning philosophy).
2. **4 Differentiators:** Gamified Learning (*Engagement*), Story-Driven Concepts (*Understanding*), Interactive Simulations (*Exploration*), Multilingual Support (*Accessibility*).
3. **MedhaLab™ + MedhaGames™ + KathāVatika:** Hands-on experiments, gamified challenges, and story-first curiosity.
4. **NCERT-Aligned Clarity:** Rooted in Indian curriculum context without rote memorization.

---

## 5. Observed Gaps & Console Notes
- **Authentication/Paywall Gaps:** No individual Grade 7 Science lesson internals could be viewed without login (`medhavatika.com`) or paid Razorpay membership (`rdpa.in`). All internal lesson layouts proposed in `PRD.md` are therefore **original designs** faithful to the observed brand system and workspace shell—not copied from unseen pages.
- **Technical Issues Noted on Live Sites (Avoided in Our Build):**
  - `medhavatika.com/pricing` & `rdpa.in/` logged CORS font loading errors referencing `/wp-content/uploads/elementor/...`. Our build will load `Plus Jakarta Sans` and `Poppins` cleanly via standard Google Fonts CDN (with local system fallbacks).
  - `rdpa.in/subscribe-plan/` threw a jQuery selector error. Our build uses React 18 cleanly with zero jQuery.

---

## 6. Design & Architectural Recommendations for Chapter 1

1. **Adopt the Flagship `/learn` Shell:** Use MedhāVatika's dark teal left sidebar (`#173B50`, collapsible drawer on mobile/tablet) + warm cream `#F8F7F2` canvas + white bordered cards (`#D7E5E9`) + emerald `#2E9B70` & mint `#A8E6C3` accents.
2. **Do NOT Impose Intellia360's Flow:** Avoid `INTRO / WONDER / STORY / SIMULATE / PRACTICE / REFLECT`. Instead, organize the chapter into **6 original MedhaLab™ Expedition Stages** grouped naturally under MedhāVatika's own **Learn · Understand · Apply · Grow** framework, alongside quick-access sidebar tabs for **EduNotes**, **Progress & Badges**, and **Narrated Audio Controls**.
3. **Elevate Beyond Static Cards:** Keep surfaces bright, clean, and uncluttered while placing genuinely working interactive simulations (physics trajectory lab, node-link science web, chronological evolution sequencer, fair-test investigation workbench, budgeted future-science challenge simulator) at the center of each stage.
4. **Subtle Science Texture & Chapter 1 Motif:** Incorporate low-opacity background geometry (atoms, orbit rings, leaf veins) and an animated subtle butterfly/paper-plane flight trail honoring NCERT *Curiosity* Ch. 1 without visual noise.
5. **Multilingual-Ready Data Layer:** Mirror the header's language selector affordance cleanly (`src/data/` decoupled content strings), clearly labeling English as the active v1 language with architecture ready for Hindi/Marathi expansion later.
