# Pratha Vaibhav More — Portfolio

Personal AI/ML Developer & Full-Stack Developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, Three.js, and EmailJS.

## Highlights

- **Project Genesis 3D Intro (`GenesisIntro`)** — Interactive Three.js cinematic intro sequence with toggleable replay from the terminal or footer.
- **Hero & Identity Showcase (`HeroSection`, `AboutSection`)** — Personal introduction, Mystic Guardian presence, and holographic Cognitive Harmony identity capsule.
- **Interactive Technical Museum (`SkillsSection`, `TechMuseumEngine`)** — 3D museum entrance opening into five technical exhibition zones (AI & Intelligence, Programming Lab, Digital Architecture, Vision & Perception, Data & Infrastructure).
- **Projects & Experience (`ProjectsSection`, `ExperienceSection`)** — Interactive detail modal for flagship projects (`Aurevix`, `QAdapt`, `AcreMatrix`, `Loop of Legends`) and internship experience at CSISM Technologies.
- **Credentials & Recognition (`CertificatesSection`, `TrolleySceneEngine`, `CertificateViewerModal`)** — Interactive 3D royal walnut-and-champagne-gold artifact trolley holding parchment certificate plaques with crimson wax seals and full PDF/image preview controls.
- **Enchanted Letter Contact & Direct Channels (`ContactSection`)** — Interactive 3D crimson envelope contact form powered by `@emailjs/browser`, plus direct Gmail compose links and copy-to-clipboard email support.
- **ATS Resume Preview & PDF Generator (`ResumeModal`, `scripts/generateResumePdf.cjs`)** — Printable single-column ATS resume modal paired with an automated PDF generator outputting `public/Pratha_Vaibhav_More_Resume.pdf`.
- **Developer Terminal & Custom Cursor (`DeveloperTerminal`, `CrimsonCursor`)** — Built-in command terminal and GPU-accelerated crimson cursor effect with dark/light theme support.

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 3, Framer Motion, Three.js, Lucide React
- **Email Delivery:** `@emailjs/browser`
- **Build & Tooling:** Node.js, PostCSS, Autoprefixer

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Regenerate the ATS PDF resume
npm run build:resume
```

## Project Structure

```text
├── public/                 # Static assets, certificates, brand SVGs, resume PDF
├── scripts/                # PDF generator and asset/utility scripts
├── src/
│   ├── components/         # Modals, 3D scene engines, navbar, cursor, terminal
│   ├── data/               # Portfolio content and metadata (portfolioData.js)
│   ├── hooks/              # Theme and active section hooks
│   ├── sections/           # Page sections (Hero, About, Education, Skills, etc.)
│   ├── styles/             # Global CSS and theme tokens
│   ├── App.jsx             # Root application layout
│   └── main.jsx            # React entry point
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Contact

- **Email:** [prathamore8806@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=prathamore8806@gmail.com)
- **GitHub:** [github.com/prathaaa8806](https://github.com/prathaaa8806)
- **LinkedIn:** [linkedin.com/in/pratha-more-9598a931a](https://www.linkedin.com/in/pratha-more-9598a931a/)
