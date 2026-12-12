# Pratha Vaibhav More — Portfolio

An interactive 3D developer portfolio showcasing my AI/ML and full-stack work, built with React, Three.js and Framer Motion.

**🔗 Live demo:** [pratha.runs-on.dev](https://pratha.runs-on.dev)

![Portfolio preview](./public/preview.png)
<!-- Add a screenshot or short GIF here -->

## Features

- **Cinematic 3D intro** — Three.js intro sequence, replayable from the terminal or footer.
- **Technical Museum** — a 3D museum whose five zones present my skills: AI & Intelligence, Programming Lab, Digital Architecture, Vision & Perception, Data & Infrastructure.
- **Projects & experience** — detail modals for each project, plus my internship at CSISM Technologies.
- **3D certificates viewer** — certificates on an interactive 3D trolley with PDF/image preview.
- **3D contact form** — an envelope-style form powered by EmailJS, with direct email and copy-to-clipboard options.
- **ATS-friendly resume** — in-site preview and an auto-generated PDF.
- **Developer terminal & custom cursor** — built-in command terminal, GPU-accelerated cursor, dark/light theme.

## Featured Projects

| Project | Description | Links |
| --- | --- | --- |
| **Aurevix** | <one-line description> | [Repo](#) |
| **QAdapt** | <one-line description> | [Repo](#) |
| **AcreMatrix** | <one-line description> | [Repo](#) |
| **Loop of Legends** | <one-line description> | [Repo](#) |

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 3, Framer Motion, Three.js, Lucide React
- **Email:** `@emailjs/browser`
- **Tooling:** Node.js, PostCSS, Autoprefixer

## Getting Started

**Prerequisites:** Node.js 18+ and npm

```bash
git clone https://github.com/prathaaa8806/MyPortfolio.git
cd MyPortfolio
npm install
```

### Environment variables

The contact form needs EmailJS credentials. Create a `.env` file in the root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Scripts

```bash
npm run dev           # start dev server
npm run build         # production build
npm run build:resume  # regenerate the ATS PDF resume
```

## Project Structure

```
├── public/        # Static assets, certificates, brand SVGs, resume PDF
├── scripts/       # Resume PDF generator and utility scripts
├── src/
│   ├── components/  # Modals, 3D scene engines (TechMuseumEngine, TrolleySceneEngine), navbar, cursor, terminal
│   ├── data/        # Portfolio content (portfolioData.js)
│   ├── hooks/       # Theme and active-section hooks
│   ├── sections/    # Hero, About, Education, Skills, Projects, Experience, Certificates, Contact
│   ├── styles/      # Global CSS and theme tokens
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── vite.config.js
```

## Contact

- Email: prathamore8806@gmail.com
- GitHub: [github.com/prathaaa8806](https://github.com/prathaaa8806)
- LinkedIn: [linkedin.com/in/pratha-more-9598a931a](https://www.linkedin.com/in/pratha-more-9598a931a/)

## License

MIT (add a `LICENSE` file)
