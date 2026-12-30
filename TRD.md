# Technical Requirements Document (TRD)

**Product:** MedhāVatika · MedhaLab™ · Grade 7 Science — Chapter 1  
**Chapter:** *The Ever-Evolving World of Science*  
**Developer:** Tanvi Beer  
**Version:** 1.0 (Pre-Build Architecture — Awaiting Approval)  
**Date:** December 30, 2026

---

## 1. Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Frontend Framework | **React 18** (`JSX` / JavaScript ES2022) | Matches developer's established stack and `medhavatika.com`'s React ecosystem |
| Build Tool | **Vite 5+** | Fast HMR, clean static bundling, native `/api` compatibility on Vercel |
| Styling | **Tailwind CSS 3+** | Mirrors `medhavatika.com` styling system and custom design tokens |
| Animation | **Framer Motion** | Smooth stage transitions, node highlights, flight paths, reduced-motion support |
| Icons | **Lucide React** | Clean, lightweight, consistent iconography aligned with MedhaLab™ UI |
| State Management | **React Context + `useReducer` + `localStorage`** | Zero extra bloat; cleanly persists progress, labs, quiz, badges, and journal |
| Audio / TTS | **ElevenLabs REST API via Vercel Serverless Function (`/api/tts.js`)** + **Web Speech API fallback** | Natural voice narration with strict server-side secret isolation |
| Deployment | **Vercel** (static SPA + Node serverless API route) | First-class support for Vite + `/api/*.js` |

*(No TypeScript migration, no jQuery, no Redux, no heavy 3D bundle required—keeps load times fast for classroom devices and mobile phones.)*

---

## 2. Project Folder Structure

Located directly inside workspace root `C:/Users/Tanvi/OneDrive/Desktop/medhavatika-G7-The Ever-Evolving World of Science/` (no nested project folder):

```text
/
├── api/
│   └── tts.js                     # Secure Vercel serverless endpoint for ElevenLabs TTS
├── public/
│   ├── images/                    # Optional static visual assets (SVG/PNG)
│   └── favicon.svg                # MedhāVatika-inspired science emblem
├── src/
│   ├── animations/
│   │   └── motionPresets.js       # Reusable Framer Motion variants (reduced-motion aware)
│   ├── components/
│   │   ├── Sidebar.jsx            # MedhaLab dark-teal workspace sidebar + mobile drawer
│   │   ├── TopBar.jsx             # Sticky white MedhāVatika topbar (breadcrumbs, audio, progress, language cue)
│   │   ├── StageHeader.jsx        # Dark navy/teal hero banner with mint highlight & objective pill
│   │   ├── StageFooterNav.jsx     # Prev / Next stage progression controls
│   │   ├── AudioNarratorBar.jsx   # Synchronized Play/Pause/Stop/Speed bar + status badge
│   │   ├── BadgeToast.jsx         # Subtle achievement unlock notification
│   │   ├── EduNotesModal.jsx      # Visual scannable recap drawer/view
│   │   ├── ProgressOverview.jsx   # Dedicated MedhaLab "My progress" view
│   │   ├── ErrorBoundary.jsx      # Graceful React error fallback
│   │   └── FlightTrailMotif.jsx   # Subtle animated paper-plane / butterfly progress SVG
│   ├── data/
│   │   ├── chapterConfig.js       # Stage metadata, pillars, badges, XP rules
│   │   ├── sparkData.js           # Stage 1 curiosity mysteries & narration scripts
│   │   ├── webData.js             # Stage 2 branches, phenomena, Grade 7 chapter roadmap previews
│   │   ├── timelineData.js        # Stage 3 historical tracks & sequencing challenges
│   │   ├── workbenchData.js       # Stage 4 turmeric, torch circuit, & cooling tea experiment definitions
│   │   ├── futureData.js          # Stage 5 scenarios, upgrade components, & Frontiers cards
│   │   ├── masteryData.js         # Stage 6 EduNotes, 8-question Knowledge Check, journal prompts
│   │   └── narrationScripts.js    # Centralized clean voice scripts indexed by narration key
│   ├── hooks/
│   │   ├── useChapterState.jsx    # Context provider + reducer + localStorage persistence
│   │   └── useNarration.js        # Unified ElevenLabs + Web Speech fallback audio hook
│   ├── pages/
│   │   └── ChapterWorkspace.jsx   # Main MedhaLab shell orchestrating stages & utility views
│   ├── sections/
│   │   ├── OverviewHero.jsx       # Landing/home card inside the chapter workspace
│   │   ├── SparkOfFlightStage.jsx # Stage 1 view
│   │   ├── WebOfScienceStage.jsx  # Stage 2 view
│   │   ├── ShiftingHorizonsStage.jsx # Stage 3 view
│   │   ├── InquiryWorkbenchStage.jsx # Stage 4 view
│   │   ├── FutureBuildersStage.jsx # Stage 5 view
│   │   └── ExplorersLogStage.jsx  # Stage 6 view (Knowledge Check + Curiosity Journal + Certificate)
│   ├── simulations/
│   │   ├── FlightTrailSim.jsx     # Interactive projectile/glide SVG+Canvas physics simulator
│   │   ├── ScienceWebSim.jsx      # Interactive SVG node-link discipline connector
│   │   ├── EvolutionTimelineSim.jsx # Interactive track explorer + chronological sequencer
│   │   ├── TurmericLabSim.jsx     # Interactive pH indicator virtual strip lab
│   │   ├── TorchCircuitSim.jsx    # Interactive fault-finding circuit simulator (fair-test enforced)
│   │   ├── CoolingTeaLabSim.jsx   # Interactive live temperature-vs-time cooling curve lab
│   │   └── InnovationChallengeSim.jsx # Budgeted multi-constraint scenario simulator
│   ├── services/
│   │   └── ttsService.js          # Client wrapper calling /api/tts + Blob cache + fallback detection
│   ├── styles/
│   │   └── index.css              # Tailwind directives + MedhāVatika CSS tokens + font setup
│   ├── utils/
│   │   └── storage.js             # Safe localStorage read/write + JSON export helpers
│   ├── App.jsx
│   └── main.jsx
├── .env.example                   # Placeholder ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID, etc.
├── .gitignore
├── index.html                     # Google Fonts (Plus Jakarta Sans, Poppins) + metadata
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json                    # SPA rewrite (excluding /api/*) + security headers
├── vite.config.js
├── MEDHAVATIKA_UI_RESEARCH.md
├── PRD.md
├── TRD.md
├── DEVELOPMENT_REPORT.md
└── README.md
```

---

## 3. Visual Tokens & Tailwind Design Configuration

Configured directly in `tailwind.config.js` and `src/styles/index.css` from observed `medhavatika.com` tokens:

```js
colors: {
  mv: {
    navy: '#071D36',
    tealDeep: '#173B50',
    tealDark: '#173F50',
    tealMid: '#176B87',
    emerald: '#2E9B70',
    emeraldDark: '#247D5A',
    mint: '#A8E6C3',
    mintSoft: '#EFF8F4',
    cream: '#F8F7F2',
    surface: '#FFFFFF',
    mist: '#F5FAFC',
    border: '#D7E5E9',
    ink: '#252525',
    slate: '#455B68',
    muted: '#647580',
    amber: '#D9911E',
  }
},
fontFamily: {
  display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
  sans: ['"Poppins"', 'system-ui', 'sans-serif'],
}
```

- Subtle low-opacity background geometry (SVG pattern) on light cream sections echoes `medhavatika.com/pricing`.
- Clean focus rings (`focus-visible:ring-2 focus-visible:ring-mv-emerald focus-visible:ring-offset-2`).

---

## 4. Navigation & Routing Strategy
- Single-page stateful navigation inside `ChapterWorkspace.jsx` synced cleanly to **URL hash** (e.g., `#/stage/spark-of-flight`, `#/notes`, `#/progress`) so browser Back/Forward works without needing server catch-all breakage during static preview.
- Sidebar groups match observed MedhāVatika `/learn` terminology:
  - **YOUR CLASS**: `Grade 7 · Science · Ch. 1` card with live `%` ring.
  - **EXPLORE CHAPTER**: Chapter Overview + 6 Expedition Stages (live checkmarks + lock-free exploration so teachers can jump to any stage during a live demo!).
  - **LEARNING ESSENTIALS**: `Lesson architecture`, `Narrated audio`, `EduNotes`, `Practice & quizzes`, `My progress & badges`.
- Mobile (`< 1024px`): Sidebar collapses to an accessible slide-over drawer triggered from the sticky topbar.

---

## 5. State Management Schema (`useChapterState`)
Persisted under `localStorage` key `medhavatika_g7_ch1_state_v1`:

```js
{
  activeView: 'overview', // 'overview' | stage id | 'notes' | 'progress'
  completedStages: [],    // e.g. ['spark-of-flight', ...]
  xp: 0,
  badges: [],             // badge IDs unlocked
  spark: {
    curiosityViewed: [],
    flightRuns: [],       // summary of tested configs
    bestDistance: 0,
    reflectionPicked: null,
  },
  web: {
    solvedPhenomena: [],
  },
  timeline: {
    exploredTracks: [],
    solvedSequences: [],
  },
  workbench: {
    completedLabs: [],    // 'turmeric' | 'torch' | 'cooling'
    labAttempts: {},
  },
  future: {
    completedChallenges: [],
    bestScores: {},
  },
  mastery: {
    quizAnswers: {},
    quizScore: null,
    quizSubmitted: false,
    journalEntry: { question: '', branches: [], variable: '', savedAt: null },
  },
  audio: {
    muted: false,
    rate: 1.0,
    preferFallback: false,
  }
}
```
Includes safe schema guard (`try/catch` + version check) so corrupted/old storage never crashes the app.

---

## 6. Simulation Implementation Strategy
All simulations use **deterministic, scientifically grounded JavaScript models** with zero fake interactions:

1. **FlightTrailSim (Stage 1):** Simplified 2D aerodynamic step integrator computing glide lift vs. gravity vs. drag from `wingAngle`, `noseWeight`, and `launchAngle`. Flags *Stall (too steep)*, *Nose-Dive (too heavy)*, and *Balanced Glide*. Renders live animated SVG trajectory + trail dots + side-by-side comparison of previous vs. current launch + butterfly/bird reference note.
2. **ScienceWebSim (Stage 2):** Interactive SVG graph connecting 4 discipline hubs (*Physics, Chemistry, Biology, Earth & Space*) to the active phenomenon card. Tracks selected nodes, renders live glowing cubic-bezier connectors, validates pairs, provides targeted hints for partial matches, and opens the corresponding Grade 7 *Curiosity* chapter preview card.
3. **EvolutionTimelineSim (Stage 3):** Horizontal accessible scrollable timeline + interactive milestone cards. In *Sequence Challenge* mode, students reorder 4 shuffled cards via accessible Left/Right/Select buttons (keyboard & touch friendly), check chronology, see green/amber slot feedback, and unlock the *"What enabled what?"* causal link.
4. **TurmericLabSim (Stage 4A):** Virtual chemistry bench with 4 dropper bottles (*Lemon Juice*, *Soap Water*, *Baking Soda*, *Salt Water*) + prediction selector + animated strip immersion transitioning fill color smoothly based on real pH indicator behavior (acid/neutral yellow → base reddish-brown `#9B3B2B`).
5. **TorchCircuitSim (Stage 4B):** Interactive schematic SVG circuit with real electrical continuity solver checking battery orientation, wire junctions, switch state, and bulb filament integrity. Picks a scenario fault (or lets student cycle 3 faults), enforces **fair-test discipline** (warns if changing 2+ parts without testing), and animates current flow dashes when closed.
6. **CoolingTeaLabSim (Stage 4C):** Implements Newton's Law of Cooling (`T(t) = T_env + (T_0 - T_env) * e^(-k*t)`) where `k` varies realistically by container material (steel vs. ceramic vs. vacuum flask) and lid status (`open` vs. `covered`). Plots **Control Curve** vs. **Your Test Curve** live in an SVG chart over 0–15 minutes, enforcing single-variable comparison!
7. **InnovationChallengeSim (Stage 5):** Pure deterministic systems model scoring selected upgrades against a **100-credit budget** and two weather/stress conditions (*Standard* vs. *Extreme Event*). Computes weighted `Impact`, `Sustainability`, and `Reliability` percentages, explains the exact bottleneck if a metric falls short (e.g., *high sensor spend with zero backup storage*), and lets students iterate freely.

---

## 7. ElevenLabs Voice Integration & API Security

### Architecture Flow
```text
Browser UI (AudioNarratorBar)
   └── useNarration hook
          ├── Check in-memory Map<cacheKey, objectURL>
          ├── POST /api/tts  { text, narrationId }  (same-origin; NO API key in browser)
          │       └── Vercel Serverless Function (api/tts.js)
          │              ├── Validate method (POST), content-type, payload length (<= 600 chars)
          │              ├── Optional whitelist check on narrationId / voiceId
          │              ├── Read process.env.ELEVENLABS_API_KEY (private server env var)
          │              ├── Fetch https://api.elevenlabs.io/v1/text-to-speech/{voiceId}
          │              └── Return audio/mpeg with Cache-Control header
          └── If /api/tts returns 503/not-configured/network error
                  └── Seamless fallback to window.speechSynthesis (natural available EN voice)
```

### Security Checklist
- **NEVER** use `VITE_ELEVENLABS_API_KEY` anywhere in code, `.env`, or documentation examples.
- **ONLY** use `ELEVENLABS_API_KEY` (and optional `ELEVENLABS_VOICE_ID`, `ELEVENLABS_MODEL_ID`) server-side in Vercel Environment Variables.
- Rotate any previously shared ElevenLabs credential before configuring Vercel.
- `.env.example` contains **only** placeholder values (`your_rotated_elevenlabs_api_key_here`).
- `.gitignore` explicitly ignores `.env`, `.env.local`, `.env.*.local`.
- Server route sanitizes errors (never returns upstream headers/secrets) and enforces input limits to prevent quota abuse.
- UI clearly indicates the active voice source (*"HD Voice"* when ElevenLabs responds vs. *"Device Voice"* during fallback) with graceful Stop/Pause/Mute/Speed controls.

---

## 8. Performance, Accessibility & Error Handling
- Wrap app root in `ErrorBoundary.jsx` with a friendly recovery screen.
- Wrap all Framer Motion root views in `<MotionConfig reducedMotion="user">`.
- Avoid heavy raster images; build crisp custom SVG illustrations, diagrams, and charts so every asset loads instantaneously and scales sharply on Retina screens.
- Use `aria-live="polite"` regions for quiz feedback, simulation outcomes, and badge unlocks.
- All interactive SVG nodes and buttons support `Enter` / `Space` keyboard activation and visible focus states.
- Zero horizontal scroll verified at `375px`, `768px`, `1024px`, and `1440px`.

---

## 9. Verification & Deployment Plan
1. **Build Verification:** `npm install` → `npm run build` (must exit 0 with zero bundler errors).
2. **Local Preview & QA:** Test every route, stage, simulation (win/error/hint/reset), quiz scoring, localStorage persistence, audio fallback, and responsive breakpoints in browser.
3. **Security Audit:** Confirm grep for `ELEVENLABS_API_KEY` finds zero occurrences inside `src/` or built `dist/` assets.
4. **Vercel Deployment:** Configure `vercel.json` SPA rewrites (keeping `/api/tts` mapped directly to the serverless function). Set `ELEVENLABS_API_KEY` (rotated) and `ELEVENLABS_VOICE_ID` in Vercel Project Settings → Environment Variables.
