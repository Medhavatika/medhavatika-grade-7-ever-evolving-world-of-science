# Product Requirements Document (PRD)

**Product:** MedhāVatika · MedhaLab™ · Grade 7 Science — Chapter 1  
**Chapter Title:** *The Ever-Evolving World of Science*  
**Developer:** Tanvi Beer  
**Version:** 1.0 (Pre-Build Proposal — Awaiting Approval)  
**Date:** December 30, 2026  
**Curriculum Alignment:** NCERT Class 7 Science (*Curiosity*, NEP 2020 / NCF-SE 2023)

---

## 1. Project Overview
Build an original, interactive, simulation-rich web learning module for **Grade 7 Science Chapter 1: *The Ever-Evolving World of Science*** designed to sit naturally inside the **MedhāVatika (`medhavatika.com`)** MedhaLab™ ecosystem.

Rather than treating Chapter 1 as a passive 8-page textbook introduction, this module turns students (ages 11–13) into active **Science Explorers** who test ideas, connect scientific disciplines, trace how knowledge evolves, run fair experiments, solve sustainability challenges, and formulate their own testable questions.

---

## 2. Problem Statement
Traditional digital versions of introductory science chapters read like static PDFs or generic slide decks. Students memorize slogans like *"science is curiosity"* without ever **experiencing** how observation leads to questions, how branches interlock, how past discoveries enable future ones, or why controlled experiments separate evidence from guesses.

At the same time, reusing an unrelated platform's template (such as Intellia360's `INTRO / WONDER / STORY / SIMULATE / PRACTICE / REFLECT` flow) would break brand coherence with MedhāVatika's actual `Learn · Understand · Apply · Grow` ecosystem and MedhaLab™ workspace shell.

---

## 3. Target Audience
- **Primary:** Grade 7 students (11–13 years old), CBSE/NCERT & NEP 2020 learners across India and global classrooms.
- **Secondary:** Teachers demonstrating inquiry-based science in smart classrooms, parents reviewing interactive STEM progress, and MedhāVatika's product/education review team.

---

## 4. Educational Objectives & Chapter Scope
Grounded directly in NCERT Class 7 *Curiosity* Chapter 1 (*The Ever-Evolving World of Science*, pp. 1–8) and extended with authentic, age-appropriate scientific inquiry:

1. **Science as a Living Process:** Move from viewing science as static facts to experiencing it as questioning, observing, testing, and revising ideas.
2. **Everyday Curiosity & Flight Motif:** Connect familiar observations (paper planes, bird wings, sour fruits, turmeric/haldi stains with soap, plant water uptake, clock gears) to scientific inquiry.
3. **Interconnected Branches (Roadmap to Grade 7 *Curiosity*):** Show how Physics, Chemistry, Biology, and Earth/Space Science interlock across upcoming Grade 7 chapters (Acids/Bases/Neutral, Electricity & Circuits, Metals & Non-Metals, Physical & Chemical Changes, Heat Transfer, Time & Motion, Life Processes, Light & Shadows, Earth–Moon–Sun).
4. **Evolution of Scientific Knowledge:** Trace how tools and evidence transform understanding across eras (including Indian Knowledge Systems like sundials/Jantar Mantar alongside global breakthroughs).
5. **Fair Testing & Scientific Reasoning:** Practice turning observations into hypotheses, controlling variables, reading evidence, and accepting when data contradicts a guess.
6. **Science, Responsibility & Future Frontiers:** Connect Grade 7 science fundamentals to sustainability, environmental care, and modern fields (AI, Robotics, Space Exploration, Biotechnology, Green Energy).

---

## 5. Expected Learning Outcomes
Upon completing the chapter, a Grade 7 student will be able to:
- Explain why science is called *ever-evolving* using at least two real historical or everyday examples.
- Identify how a single everyday phenomenon involves **two or more** connected branches of science.
- Arrange major milestones in timekeeping, flight, vision/microscopy, or energy in chronological order and explain what earlier innovation enabled the next.
- Design and execute a **fair test** (changing only one variable while keeping others constant) and evaluate whether evidence supports a hypothesis.
- Compare engineering/scientific solutions against real-world constraints (cost, energy, sustainability, impact).
- Write one original, testable *"I wonder..."* scientific question inspired by their surroundings.

---

## 6. Original Learning Architecture (MedhāVatika-Native)

> **Important:** This architecture intentionally avoids Intellia360's stage template (`INTRO / WONDER / STORY / SIMULATE / PRACTICE / REFLECT`). It is anchored in MedhāVatika's observed **Learn → Understand → Apply → Grow** framework and MedhaLab™'s sidebar essentials (**Lesson architecture · Narrated Audio · EduNotes · Practice & Quizzes · Assessments**).

### Learning Journey Overview

| Stage | MedhāVatika Pillar | Stage Name | Core Simulation / Activity | Badge Unlocked |
|---|---|---|---|---|
| **1** | **Learn** | **Spark of Flight** | Paper-Plane & Wing Aerodynamics Flight Simulator + Everyday Curiosity Board | *Curiosity Spark* |
| **2** | **Understand** | **Web of Science** | Interactive Node-Link Discipline Connector (4 everyday mysteries linked to upcoming Ch. 2–12 previews) | *Web Connector* |
| **3** | **Understand** | **Shifting Horizons** | Discovery Evolution Timeline Explorer (4 tracks) + Chronological Sequencing Challenge | *Time Explorer* |
| **4** | **Apply** | **Inquiry Workbench** | 3-Lab Hypothesis & Fair-Test Simulator (Turmeric Acid/Base Lab · Silent Torch Circuit Lab · Cooling Tea Heat Lab) | *Field Investigator* |
| **5** | **Apply** | **Future Builders** | Budgeted Real-World Innovation Challenge Simulator (Smart Farm · Clean Village Power · Coastal Flood Alert) + Frontiers Explorer | *Future Innovator* |
| **6** | **Grow** | **Explorer's Log & Mastery** | Visual EduNotes · Adaptive Knowledge Check (8 questions) · Personal Curiosity Journal · Completion Certificate | *Ever-Evolving Explorer* |

---

## 7. Detailed Stage Specifications

### Stage 1: Spark of Flight *(Learn)*
- **Objective:** Discover that simple observations spark deep scientific questions and technological breakthroughs (mirroring *Curiosity* Ch. 1's butterfly & paper-plane flight motif).
- **Content Taught:** Science as an ongoing journey; why *how* and *why* questions drive discovery; four everyday mysteries from Ch. 1 (sour fruits, haldi stain + soap, underground/root water flow, gears inside a clock).
- **Student Interaction:** Explore the 4 clickable curiosity cards (with voice narration), then launch paper planes in the **Flight Trail Simulator**.
- **Simulation:** Interactive HTML5 Canvas/SVG projectile & lift simulator. Students tune **Wing Fold Angle**, **Nose Weight (paper clip)**, and **Launch Angle**, observe real-time flight path arc, distance, glide time, stall/nose-dive states, and compare glide stability to a **butterfly/bird wing mode**. Shows clear scientific explanations of *lift, drag, gravity, and balance*.
- **Outcome:** Student understands how tweaking one observation changes outcomes and connects everyday play to aerodynamics.
- **Completion Criteria:** Launch ≥ 2 distinct plane configurations + inspect ≥ 3 curiosity cards (or click *Mark Ready* after ≥ 2 launches & 1 reflection prompt).

### Stage 2: Web of Science *(Understand)*
- **Objective:** See that Physics, Chemistry, Biology, and Earth & Space Science work together as an interconnected web, previewing the Grade 7 *Curiosity* roadmap.
- **Content Taught:** Brief intro to each branch + 4 cross-disciplinary phenomena linked to Ch. 2–12 (e.g., *Haldi stain turns red with soap* → Chemistry + Everyday Materials; *Solar-powered garden lamp* → Physics/Electricity + Earth/Sun; *Tree roots lifting water during summer* → Biology + Heat/Physics; *Sundial & Moon phases* → Earth/Space + Light/Motion).
- **Student Interaction:** Select a phenomenon, then click/connect the **2 correct branches** on the interactive node-link canvas to complete the circuit. Wrong combinations show gentle scientific hints explaining why a branch isn't the primary match.
- **Simulation:** Dynamic SVG node-link map with animated energy pulses along valid connections, live Grade 7 chapter preview drawer, and reset/replay.
- **Outcome:** Recognizes science as a unified web rather than isolated subjects.
- **Completion Criteria:** Connect all 4 everyday phenomena correctly.

### Stage 3: Shifting Horizons *(Understand)*
- **Objective:** Trace how scientific knowledge builds layer upon layer as instruments, observations, and evidence improve.
- **Content Taught:** 4 concise historical evolution tracks blending **Indian Knowledge Systems (IKS)** and global discoveries:
  1. **Measuring Time:** Shadow stick / *Jantar Mantar* sundial → Water clock (*ghatika*) → Pendulum clock → Atomic clock & GPS.
  2. **Seeing the Unseen:** Naked eye → Polished glass lens → Compound microscope (cells) → Space telescopes (*James Webb / AstroSat*).
  3. **Quest for Flight:** Bird/butterfly observation → Kites & gliders → Wright Brothers powered flight → Drones & space launch vehicles.
  4. **Harnessing Energy & Signals:** Fire/wind → Voltaic cell & simple circuit → Electric bulb & radio → Solar panels & satellite communication.
- **Student Interaction:**
  - *Explore Track Mode:* Click any milestone card to expand *"What changed?"*, *"What tool enabled it?"*, and optional audio narration.
  - *Sequence Challenge Mode:* Reorder 4 shuffled milestones chronologically using accessible Move Left/Right buttons (plus click-to-slot) and answer *"Which earlier idea unlocked the next?"*
- **Outcome:** Explains how newer evidence refines or expands earlier knowledge.
- **Completion Criteria:** Explore ≥ 2 tracks + correctly sequence ≥ 2 tracks.

### Stage 4: Inquiry Workbench *(Apply)*
- **Objective:** Practice the 5-part scientific inquiry cycle: **Observe → Question & Predict → Fair Test → Read Evidence → Conclusion**.
- **Simulation (3 Distinct Mini-Labs):**
  1. **Lab A — The Kitchen Turmeric Clue** *(Chemistry preview, Ch. 2)*: Student predicts how turmeric (*haldi*) paper reacts with Lemon Juice, Soap Water, Baking Soda Solution, and Plain Salt Water. Dip virtual strips, observe **real-time color reactions** (yellow stays yellow for acid/neutral; turns reddish-brown for base), compare against hypothesis, and conclude why turmeric acts as a natural indicator.
  2. **Lab B — The Silent Torch** *(Physics/Circuits preview, Ch. 3)*: Interactive battery-switch-wire-bulb diagram with a hidden fault (e.g., *open switch*, *disconnected wire*, *reversed cell*, or *burnt filament*). Student forms a hypothesis, toggles/swaps **one component at a time** (enforced fair-test warning if they try changing two at once!), tests the circuit, and watches electron flow & bulb glow when solved.
  3. **Lab C — Cooling Tea Challenge** *(Heat Transfer preview, Ch. 7)*: Student tests whether a **lid** or **cup material** (steel vs. ceramic vs. insulated flask) keeps tea warmer longer. Real-time animated temperature-vs-time line graph plots **Control vs. Test** side by side over 15 simulated minutes! Changing both lid *and* material triggers a friendly *"Not a fair test!"* alert explaining why one variable must stay constant.
- **Outcome:** Distinguishes controlled fair tests from random guessing; updates beliefs when evidence disagrees with predictions.
- **Completion Criteria:** Complete at least 2 of 3 labs (all 3 recommended for Mastery bonus).

### Stage 5: Future Builders *(Apply)*
- **Objective:** Connect Grade 7 scientific thinking to real-world innovation, sustainability, and emerging frontiers.
- **Simulation (Budgeted Systems Challenge):** Student receives a **100-Credit Innovation Budget** to solve real-world scenarios by choosing upgrades across sensors, materials, power, and community design, then clicking **Run Scenario Simulation** to test performance under live conditions (e.g., *Normal Day* vs. *Extreme Heatwave / Monsoon*):
  1. **Smart School Garden (Robotics & Water Science):** Balance drip irrigation, moisture sensors, solar pump, and shade mulch to keep crops thriving with minimal water.
  2. **Village Clean Energy Microgrid (Heat, Circuits & Sustainability):** Combine solar panels, battery storage, LED lighting, and insulated roofs to stay powered through night & cloudy weather.
  3. **Coastal Storm & Crop Watch (AI & Space Observation):** Select satellite imaging, local rain sensors, early-warning alerts, and rainwater harvesting to protect a coastal town.
- **Live Feedback Meters:** Impact, Sustainability, Reliability, and Budget Remaining update dynamically with scientific *"Why this worked / why it struggled"* feedback. Includes **Reset & Try Better Design**!
- **Companion Explorer Deck:** 5 bite-sized **Frontiers of Tomorrow** cards (*AI*, *Robotics*, *Space / ISRO*, *Biotechnology*, *Green Chemistry*) linking each directly to a Grade 7 science concept.
- **Outcome:** Evaluates tradeoffs using scientific reasoning instead of picking everything at once.
- **Completion Criteria:** Run and achieve a balanced solution (Score ≥ 70%) on ≥ 2 challenges.

### Stage 6: Explorer's Log & Mastery *(Grow)*
- **Components (Matching MedhaLab™ Sidebar Essentials):**
  - **Visual EduNotes Drawer/View:** Printable/scannable recap sheet covering all chapter key ideas, vocabulary, and NCERT Grade 7 chapter roadmap preview.
  - **Knowledge Check (8 Interactive Questions):** Mix of MCQs, scenario-based fair-test reasoning, branch matching, and timeline ordering. Instant step-by-step feedback explaining *why* the answer is right or wrong. Score & retry supported.
  - **My Curiosity Journal:** Interactive prompt inviting students to write **1 real *"I wonder..."* question**, pick the science branches it might connect to, and suggest **1 variable** they could test. Saved in `localStorage` with a copy/download option.
  - **Achievement & Certificate View:** Displays earned badges (6 total), total XP, quiz accuracy, lab completion, and a downloadable/printable MedhaLab™ Explorer Summary Card.
- **Completion Criteria:** Achieve ≥ 70% on Knowledge Check + save 1 Curiosity Journal entry.

---

## 8. Functional Requirements
- **FR-1:** Full chapter navigation via MedhāVatika dark-teal sidebar + bottom Previous/Next stage bar + mobile slide-over drawer.
- **FR-2:** Real-time progress persistence in `localStorage` (stage status, lab results, quiz score, badges, XP, curiosity journal entry, audio preferences), plus a safe *Reset Progress* confirmation modal.
- **FR-3:** Five genuinely functional interactive simulations (zero placeholder buttons or fake sliders), each supporting Reset/Replay, Hints, clear Success/Error states, and scientific explanations.
- **FR-4:** **ElevenLabs Voice Narration Service** via secure Vercel serverless endpoint (`/api/tts`), supporting Play/Pause/Stop/Mute/Playback Speed (`0.85× / 1× / 1.15×`), loading indicator, client-side Blob caching, and automatic fallback to Web Speech API (`window.speechSynthesis`).
- **FR-5:** Accessible, keyboard-navigable controls for all simulations (including button-based sequencing instead of drag-only).
- **FR-6:** Responsive layout across desktop (1280px+), tablet (768px–1024px), and mobile (375px–767px) with zero horizontal overflow.
- **FR-7:** Subtle butterfly/paper-plane progress motif reflecting chapter journey completion without distracting from learning content.
- **FR-8:** Clean header language badge reflecting MedhāVatika's platform design (English active in v1; content externalized cleanly in `src/data/` for future localization).

---

## 9. Non-Functional Requirements
- **Performance:** Fast initial load (Vite code splitting per simulation where helpful), smooth 60fps Framer Motion transitions, Canvas/SVG animations respecting `prefers-reduced-motion`.
- **Security:** `ELEVENLABS_API_KEY` stored **only** in server-side environment variables; never prefixed with `VITE_`; strict input length validation, voice whitelist, error sanitization, and `.env.example` containing placeholders only.
- **Accessibility:** WCAG 2.1 AA color contrast (especially on `#173B50` dark teal sidebar & `#F8F7F2` cream canvas), `aria-label` / `aria-live` status feedback on simulation changes and quiz grading, visible focus rings.
- **Maintainability:** Strict separation of educational content (`src/data/`), simulation logic (`src/simulations/`), UI shell (`src/components/`), stage views (`src/sections/`), and audio service (`src/services/` + `api/`).
- **Reliability:** Zero runtime console errors, clean error boundaries, zero broken images/fonts, offline-resilient fallback narration.

---

## 10. Gamification Strategy (Purposeful, Not Distracting)
- **6 Meaningful Exploration Badges:** Earned purely by completing real scientific tasks (*Curiosity Spark, Web Connector, Time Explorer, Field Investigator, Future Innovator, Ever-Evolving Explorer*).
- **Explorer Points (XP):** Awarded for completing experiments, fair tests, balanced innovations, and mastery checks (transparent breakdown, no manipulative streaks or pay-to-win patterns).
- **Visual Progress Ribbon:** Both numeric (`X / 6 Stages`) and subtle animated flight path across the chapter workspace.

---

## 11. Acceptance Criteria
1. All 6 stages load smoothly inside a MedhāVatika-native workspace shell (`#173B50` sidebar + `#F8F7F2` canvas + `#2E9B70` / `#A8E6C3` accents + `Plus Jakarta Sans` & `Poppins`).
2. All 5 simulation families work interactively with genuine logic, real-time visual feedback, hints, explanations, and reset/replay.
3. No Intellia360 stage names (`INTRO / WONDER / STORY / SIMULATE / PRACTICE / REFLECT`) appear anywhere in UI or code.
4. No API key or secret is present in frontend code or `VITE_*` variables; `/api/tts` + Web Speech fallback work cleanly.
5. Zero console errors, zero horizontal overflow across 375px / 768px / 1440px viewports.
6. `npm install`, `npm run dev`, and `npm run build` succeed cleanly.
