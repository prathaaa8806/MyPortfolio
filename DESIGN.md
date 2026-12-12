# DESIGN.md — Pratha Vaibhav More Portfolio

> **Source note:** External UXKIN MCP tools are not connected in this workspace. This design system documents and standardizes the portfolio's existing visual identity from `tailwind.config.js`, `src/styles/index.css`, `index.html`, and active components.

---

## 1. Direction & Aesthetic

- **Identity:** Editorial parchment & charcoal paired with controlled crimson and champagne-beige accents ("Dark Rose Parchment" in dark mode, warm off-white editorial paper in light mode).
- **Primary audience:** Engineering recruiters, AI/ML researchers, collaborators, and clients evaluating full-stack and computer vision work.
- **Strict color rule:** No unrelated purple, pink, cyan, or bright yellow-gold neons.

---

## 2. Color Tokens & Roles

| Role | Light Value | Dark Value | CSS Variable / Tailwind Token | Usage |
|---|---|---|---|---|
| **Background (Primary)** | `#F5F2ED` | `#0B0B0E` | `--color-background` (`lightTheme.bg` / `darkTheme.bg`) | Page canvas |
| **Background (Secondary)** | `#ECE7E0` | `#16161B` | `--color-background-secondary` (`lightTheme.secondary` / `darkTheme.secondary`) | Subtle bands, pill fills, glass headers |
| **Surface (Card)** | `#FFFFFF` | `#1E1E24` | `--color-surface` (`lightTheme.surface` / `darkTheme.surface`) | Cards, modal bodies, pill controls |
| **Surface (Elevated)** | `#ECE7E0` | `#26262E` | `--color-surface-elevated` (`lightTheme.surfaceElevated` / `darkTheme.surfaceElevated`) | Hover states, nested panels |
| **Text Primary** | `#201B1C` | `#F8F8F8` | `--color-text-primary` | Headings, primary copy, active labels |
| **Text Secondary** | `#6E6665` | `#A0A0A8` | `--color-text-secondary` | Body descriptions, metadata |
| **Text Muted** | `#8E8685` | `#737380` | `--color-text-muted` | Captions, placeholders, subtle labels |
| **Primary Action** | `#C92336` | `#D72638` | `--color-primary` | Primary CTA fills, active indicators, links |
| **Deep Crimson** | `#7E1C2A` | `#8B1E2D` | `--color-primary-hover` / `--color-secondary` | Gradient ends, wax seals, hover contrast |
| **Champagne Accent** | `#D8C7AD` | `#E8DCC6` | `--color-accent` | Metallic highlights, subtle rules, warm accents |
| **Border** | `#DED6CE` | `#2A2A34` | `--color-border` | Card borders, dividers, input outlines |

### Contrast Guardrails
- Body copy (`#201B1C` / `#6E6665` on `#F5F2ED` or `#FFFFFF`; `#F8F8F8` / `#A0A0A8` on `#0B0B0E` or `#1E1E24`) must maintain **>= 4.5:1**.
- Muted grey (`#8E8685` / `#737380`) is reserved for decorative markers and non-essential captions, never required instructions or form labels.
- Large display headings and white text on `#C92336` / `#D72638` gradients must maintain **>= 4.5:1** (`#7E1C2A` / `#8B1E2D` anchor darker stops for button contrast).

---

## 3. Typography

- **Display:** `Kanit`, `Space Grotesk`, `Plus Jakarta Sans`, sans-serif (`font-display`) — Hero H1, section H2s, primary action buttons.
- **Body / UI:** `Plus Jakarta Sans`, `Inter`, system-ui, sans-serif (`font-sans`) — Paragraphs, descriptions, navigation.
- **Technical / Metadata:** `JetBrains Mono`, `Fira Code`, monospace (`font-mono`) — Section badges (`01 // ...`), terminal, status chips, form labels.

| Token | Size / Line-Height | Weight | Usage |
|---|---|---|---|
| **Hero H1** | `clamp(2.75rem, 6.5vw, 5.75rem)` / `1.02` | `900` | Page title (`HI, I'M PRATHA.`) |
| **Section H2** | `1.875rem–3rem` (`text-3xl sm:text-5xl`) / `1.1` | `800` | Major section headings |
| **Subsection H3** | `1.25rem–1.5rem` (`text-xl sm:text-2xl`) / `1.25` | `700–800` | Card titles, modal titles |
| **Body Lead** | `1rem–1.125rem` (`16px–18px`) / `1.6` | `500` | Section intro summaries |
| **Body Default** | `0.875rem–1rem` (`14px–16px`) / `1.6` | `400–500` | Card body copy (`max-w-2xl` / 60–75ch) |
| **UI / Nav** | `0.75rem–0.875rem` (`12px–14px`) / `1.3` | `600–700` | Buttons, nav pills, links |
| **Micro Label** | `0.6875rem–0.75rem` (`11px–12px`) / `1.2` | `700` | Mono badges, timestamps |

---

## 4. Spacing & Layout

- **Base unit:** `4px` / `8px` Tailwind spacing scale.
- **Container:** `max-w-7xl` (`1280px`) centered with `px-4 sm:px-6 lg:px-8`.
- **Section vertical rhythm:** `pt-10 pb-16 sm:pt-14 sm:pb-20` with `scroll-mt-20` to clear the fixed navbar.
- **Card padding:** `p-5 sm:p-6` (compact cards) or `p-6 sm:p-8` (featured panels/modals).

---

## 5. Shape & Depth

- **Radii:**
  - `rounded-full`: Section pill badges, floating glass navbar, email capsules.
  - `rounded-2xl` (`16px`): Feature cards, glass containers, hover tooltips.
  - `rounded-xl` (`12px`): Buttons, form inputs, icon buttons.
  - `rounded-3xl` (`24px`): Modals (`ProjectModal`, `ResumeModal`, `CertificateViewerModal`).
- **Shadows:**
  - `shadow-pantone-sm`: Subtle resting controls & pills.
  - `shadow-pantone-md`: Primary buttons & elevated cards.
  - `shadow-pantone-lg`: Active hover elevation & primary modals.
- **Glass panel (`.pantone-glass-panel`):** `rgba(255,255,255,0.90)` / `rgba(22,22,27,0.88)` with `blur(14px)` and 1px token border.

---

## 6. Components

- **Primary Button:** Crimson gradient (`from-[#C92336] to-[#7E1C2A]` dark `#D72638` to `#8B1E2D`), `text-white`, `rounded-xl`, `px-6 py-3.5`, subtle `scale-[1.02]` hover, `disabled:opacity-70`.
- **Secondary Button:** Surface fill (`bg-white dark:bg-[#1E1E24]`), 1px `#DED6CE` / `#2A2A34` border, crimson hover border & text transition.
- **Icon / Quiet Control:** `p-2` or `p-2.5` `rounded-xl` / `rounded-full` surface control with accessible `aria-label` and visible focus ring.
- **Navbar:** Fixed glass header with `SignatureCoreLogo`, floating pill navigation (`activeNavIndicator` layout pill), theme toggle, terminal trigger, and mobile drawer.
- **Inputs:** `rounded-xl`, `px-4 py-3`, token border, `#C92336` focus border + `ring-2 ring-[#C92336]/20`, explicit `<label>`, inline error text below input.
- **Modals:** Fullscreen `#0B0B0E/85` blurred backdrop, `max-h-[92vh]` scrollable content container, Escape-to-close support.

---

## 7. Imagery, 3D & Icons

- **Icon set:** `lucide-react` exclusively (no raw emoji as UI icons).
- **Brand Mark:** `SignatureCoreLogo` (`public/brand/pm-signature-core-compact.svg` & `master.svg`, `public/favicon.svg`).
- **Identity & Character Assets:** Real personal portrait (`public/images/pratha-portrait.webp`) inside Cognitive Harmony capsule; Mystic Guardian sticker (`public/images/mystic-guardian.webp`) with transparent compositing.
- **Interactive 3D Engines:** Three.js scenes (`GenesisSceneEngine`, `Hero3DOrb`, `TechMuseumEngine`, `TrolleySceneEngine`) that pause when offscreen and respect `prefers-reduced-motion`.
