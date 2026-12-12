import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Brain,
  Code2,
  Layers,
  Eye,
  Database,
  Cpu,
  DoorOpen,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpRight,
  Github,
  Compass,
  Sparkles,
  FolderGit2
} from 'lucide-react';
import { TechMuseumEngine } from '../components/TechMuseumEngine';
import MysticGuardian from '../components/MysticGuardian';
import { skillsData, projectsData } from '../data/portfolioData';

const EXHIBITION_ZONES = [
  {
    id: 'ai-intelligence',
    number: '01',
    title: 'AI & INTELLIGENCE',
    shortLabel: 'AI & Intelligence',
    icon: Brain,
    installation: 'Suspended Neural Network Installation',
    summary:
      'Interconnected reasoning systems, predictive models, and language architectures built for real-world intelligence.',
    technologies: [
      {
        name: 'Artificial Intelligence',
        note: 'Designing autonomous decision pipelines, heuristic reasoning workflows, and applied intelligent agents.'
      },
      {
        name: 'Machine Learning',
        note: 'Predictive regression, time-series forecasting, and adaptive model pipelines (used in QAdapt & AcreMatrix).'
      },
      {
        name: 'Large Language Models',
        note: 'Prompt orchestration and local LLM explainability pipelines powered by Ollama (integrated in AcreMatrix).'
      },
      {
        name: 'Intelligent Systems',
        note: 'End-to-end cognitive software pairing perception, forecasting, and natural-language interfaces.'
      }
    ],
    relatedProjectIds: ['qadapt', 'acrematrix']
  },
  {
    id: 'programming-lab',
    number: '02',
    title: 'PROGRAMMING LAB',
    shortLabel: 'Programming Lab',
    icon: Code2,
    installation: 'Holographic Multi-Terminal Workstation',
    summary:
      'Core languages powering algorithmic problem solving, real-time vision scripts, interactive UIs, and relational queries.',
    technologies: [
      {
        name: 'Python',
        note: 'Primary language for AI/ML models, MediaPipe/OpenCV pipelines, and Streamlit dashboards (Aurevix, QAdapt).'
      },
      {
        name: 'C++',
        note: 'Strong foundation in memory-conscious logic, object-oriented design, and performance-critical algorithms.'
      },
      {
        name: 'JavaScript',
        note: 'Dynamic frontend interactivity, state engines, and real-time Canvas mechanics (Loop of Legends, React).'
      },
      {
        name: 'SQL',
        note: 'Structured relational querying, schema architecture, joins, and transactional data management.'
      }
    ],
    relatedProjectIds: ['aurevix', 'qadapt', 'loop-of-legends']
  },
  {
    id: 'digital-architecture',
    number: '03',
    title: 'DIGITAL ARCHITECTURE',
    shortLabel: 'Digital Architecture',
    icon: Layers,
    installation: 'Layered Holographic Stack Monolith',
    summary:
      'Connected client interfaces, reactive state layers, and backend APIs engineered as cohesive web systems.',
    technologies: [
      {
        name: 'HTML',
        note: 'Semantic document structure, accessible landmarks, and structured web foundations.'
      },
      {
        name: 'CSS',
        note: 'Responsive design systems, Tailwind workflows, fluid typography, and hardware-accelerated motion.'
      },
      {
        name: 'React.js',
        note: 'Modular component architectures, custom hooks, and interactive data-driven UIs (AcreMatrix).'
      },
      {
        name: 'Node.js',
        note: 'Event-driven REST APIs and Express service orchestration bridging frontends with databases and ML models.'
      },
      {
        name: 'Full-Stack Development',
        note: 'End-to-end delivery from responsive frontend views down to API endpoints and persistent databases.'
      }
    ],
    relatedProjectIds: ['acrematrix', 'loop-of-legends']
  },
  {
    id: 'vision-perception',
    number: '04',
    title: 'VISION & PERCEPTION',
    shortLabel: 'Vision & Perception',
    icon: Eye,
    installation: 'Optical Gimbal & Recognition Chamber',
    summary:
      'Real-time visual tracking, hand landmark recognition, and touchless human-computer automation systems.',
    technologies: [
      {
        name: 'OpenCV',
        note: 'Real-time frame capture, matrix transforms, filtering, and visual pipeline preprocessing (Aurevix).'
      },
      {
        name: 'MediaPipe',
        note: 'Low-latency 21-point 3D hand landmark detection powering touchless spatial interaction (Aurevix).'
      },
      {
        name: 'Computer Vision',
        note: 'Extracting actionable spatial gestures and visual signals from live camera streams.'
      },
      {
        name: 'Automation',
        note: 'Translating recognized gestures and voice triggers into hands-free OS navigation and control.'
      }
    ],
    relatedProjectIds: ['aurevix']
  },
  {
    id: 'data-infrastructure',
    number: '05',
    title: 'DATA & INFRASTRUCTURE',
    shortLabel: 'Data & Infrastructure',
    icon: Database,
    installation: 'Layered Glass Data Vault',
    summary:
      'Document stores, relational engines, and version-controlled toolchains keeping engineering workflows reliable.',
    technologies: [
      {
        name: 'MongoDB',
        note: 'Flexible NoSQL document storage for property metrics, analytics, and full-stack MERN schemas (AcreMatrix).'
      },
      {
        name: 'MySQL',
        note: 'Structured relational database modeling, indexing, and reliable transactional persistence.'
      },
      {
        name: 'SQLite',
        note: 'Lightweight embedded relational storage ideal for local prototypes and standalone utilities.'
      },
      {
        name: 'Git and Development Tools',
        note: 'Distributed version control, GitHub collaboration, VS Code workflows, Streamlit, and local Ollama tooling.'
      }
    ],
    relatedProjectIds: ['acrematrix', 'qadapt']
  }
];

export default function SkillsSection({ onSelectProject }) {
  const prefersReducedMotion = useReducedMotion();
  const mountRef = useRef(null);
  const engineRef = useRef(null);
  const pendingEnterRef = useRef(false);

  const [museumMode, setMuseumMode] = useState('entrance'); // 'entrance' | 'opening' | 'atrium' | 'zone'
  const [activeZoneId, setActiveZoneId] = useState(null);
  const [hoveredZoneId, setHoveredZoneId] = useState(null);
  const [selectedTechName, setSelectedTechName] = useState(null);
  const [isProjectsDrawerOpen, setIsProjectsDrawerOpen] = useState(false);
  const [isEntranceHovered, setIsEntranceHovered] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);

  const activeZone = EXHIBITION_ZONES.find((z) => z.id === activeZoneId) || null;
  const hoveredZone = EXHIBITION_ZONES.find((z) => z.id === hoveredZoneId) || null;
  const activeTechObj =
    activeZone?.technologies.find((t) => t.name === selectedTechName) ||
    activeZone?.technologies[0] ||
    null;

  // Defer constructing the 3D museum scene until the container approaches the viewport (~300px)
  useEffect(() => {
    const container = mountRef.current;
    if (!container || isNearViewport) return undefined;

    const checkBoundsNear = () => {
      const el = mountRef.current;
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      if (rect.top <= vh + 320 && rect.bottom >= -320) {
        setIsNearViewport(true);
        return true;
      }
      return false;
    };

    if (checkBoundsNear() || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return undefined;
    }

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) || checkBoundsNear()) {
          setIsNearViewport(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: '300px 0px', threshold: 0 }
    );
    nearObserver.observe(container);

    const onViewportChange = () => {
      if (checkBoundsNear()) {
        nearObserver.disconnect();
        window.removeEventListener('scroll', onViewportChange);
        window.removeEventListener('resize', onViewportChange);
      }
    };
    window.addEventListener('scroll', onViewportChange, { passive: true });
    window.addEventListener('resize', onViewportChange, { passive: true });

    return () => {
      nearObserver.disconnect();
      window.removeEventListener('scroll', onViewportChange);
      window.removeEventListener('resize', onViewportChange);
    };
  }, [isNearViewport]);

  useEffect(() => {
    const container = mountRef.current;
    if (!isNearViewport || !container) return undefined;

    const isDarkMode = () => document.documentElement.classList.contains('dark');

    const engine = new TechMuseumEngine(container, {
      isReducedMotion: !!prefersReducedMotion,
      isDark: isDarkMode(),
      onStateChange: (mode, zoneId) => {
        setMuseumMode(mode);
        setActiveZoneId(zoneId || null);
        if (zoneId) {
          const z = EXHIBITION_ZONES.find((item) => item.id === zoneId);
          setSelectedTechName(z?.technologies[0]?.name || null);
          setIsProjectsDrawerOpen(false);
        } else {
          setSelectedTechName(null);
        }
      },
      onHoverZone: (zoneId) => setHoveredZoneId(zoneId),
      onSelectZone: (zoneId) => {
        setActiveZoneId(zoneId);
        const z = EXHIBITION_ZONES.find((item) => item.id === zoneId);
        setSelectedTechName(z?.technologies[0]?.name || null);
      },
      onWebGLError: () => setWebglFailed(true)
    });
    engineRef.current = engine;
    if (pendingEnterRef.current) {
      pendingEnterRef.current = false;
      engine.enterMuseum();
    }

    const themeObserver = new MutationObserver(() => {
      engine.setTheme(isDarkMode());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry) engine.setInView(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    let lastWidth = container.clientWidth;
    let lastHeight = container.clientHeight;
    let resizeTimer = null;

    const resizeObserver = new ResizeObserver(() => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!mountRef.current || !engineRef.current) return;
        const nextWidth = mountRef.current.clientWidth;
        const nextHeight = mountRef.current.clientHeight;
        // Ignore small height-only shifts (e.g. mobile browser address bar show/hide)
        if (nextWidth === lastWidth && Math.abs(nextHeight - lastHeight) < 120) {
          return;
        }
        lastWidth = nextWidth;
        lastHeight = nextHeight;
        engineRef.current.handleResize();
      }, 150);
    });
    resizeObserver.observe(container);

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      engine.dispose();
      engineRef.current = null;
    };
  }, [isNearViewport, prefersReducedMotion]);

  // Esc key navigation inside the museum
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (isProjectsDrawerOpen) {
        setIsProjectsDrawerOpen(false);
      } else if (museumMode === 'zone') {
        handleBackToAtrium();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [museumMode, isProjectsDrawerOpen]);

  const handleEnterMuseum = () => {
    if (webglFailed) {
      setMuseumMode('atrium');
      return;
    }
    if (engineRef.current) {
      engineRef.current.enterMuseum();
      return;
    }
    pendingEnterRef.current = true;
    setIsNearViewport(true);
  };

  const handleReturnEntrance = () => {
    setIsProjectsDrawerOpen(false);
    setSelectedTechName(null);
    if (webglFailed) {
      setMuseumMode('entrance');
      setActiveZoneId(null);
      return;
    }
    engineRef.current?.returnToEntrance();
  };

  const handleBackToAtrium = () => {
    setIsProjectsDrawerOpen(false);
    setSelectedTechName(null);
    if (webglFailed) {
      setMuseumMode('atrium');
      setActiveZoneId(null);
      return;
    }
    engineRef.current?.focusAtrium();
  };

  const handleSelectZone = (zoneId) => {
    setIsProjectsDrawerOpen(false);
    const z = EXHIBITION_ZONES.find((item) => item.id === zoneId);
    setSelectedTechName(z?.technologies[0]?.name || null);
    if (webglFailed) {
      setMuseumMode('zone');
      setActiveZoneId(zoneId);
      return;
    }
    engineRef.current?.focusZone(zoneId);
  };

  const handleStepZone = (dir) => {
    const currentIdx = EXHIBITION_ZONES.findIndex((z) => z.id === activeZoneId);
    const nextIdx =
      currentIdx === -1
        ? 0
        : (currentIdx + dir + EXHIBITION_ZONES.length) % EXHIBITION_ZONES.length;
    handleSelectZone(EXHIBITION_ZONES[nextIdx].id);
  };

  const handleOpenProject = (proj) => {
    if (onSelectProject) {
      onSelectProject(proj);
      return;
    }
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isInsideMuseum = museumMode === 'atrium' || museumMode === 'zone';

  return (
    <section
      id="skills"
      className="relative pt-8 pb-20 sm:pt-12 sm:pb-24 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#E8DCC6] font-mono text-xs font-bold mb-2.5 shadow-brand-sm">
              <Cpu className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
              <span>03 // 3D TECHNOLOGY MUSEUM</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-[#201B1C] dark:text-[#F8F8F8]">
              {skillsData.heading}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-[#6E6665] dark:text-[#A0A0A8] max-w-2xl font-medium">
              {skillsData.subheading}
            </p>
          </div>

          {/* Museum Status & Navigation Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {isInsideMuseum && (
              <>
                <button
                  type="button"
                  onClick={handleBackToAtrium}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all shadow-brand-sm ${
                    museumMode === 'atrium' && !isProjectsDrawerOpen
                      ? 'bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white border-transparent'
                      : 'bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638]'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Atrium Overview</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsProjectsDrawerOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all shadow-brand-sm ${
                    isProjectsDrawerOpen
                      ? 'bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white border-transparent'
                      : 'bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638]'
                  }`}
                >
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>Projects Archive</span>
                </button>

                <button
                  type="button"
                  onClick={handleReturnEntrance}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold bg-white dark:bg-[#1E1E24] text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] border border-[#DED6CE] dark:border-[#2A2A34] transition-colors shadow-brand-sm"
                  title="Exit to Museum Entrance"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Entrance</span>
                </button>
              </>
            )}

            {museumMode === 'entrance' && (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-xs font-mono font-bold text-[#6E6665] dark:text-[#A0A0A8] shadow-brand-sm">
                <span className="w-2 h-2 rounded-full bg-[#C92336] dark:bg-[#D72638] animate-pulse" />
                <span>5 EXHIBITION ZONES READY</span>
              </div>
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* MAIN 3D TECHNOLOGY MUSEUM STAGE                              */}
        {/* ============================================================ */}
        {!webglFailed ? (
          <div
            onMouseEnter={() => {
              if (museumMode === 'entrance') setIsEntranceHovered(true);
            }}
            onMouseLeave={() => setIsEntranceHovered(false)}
            className="relative w-full h-[540px] sm:h-[620px] lg:h-[690px] rounded-3xl overflow-hidden border border-[#DED6CE] dark:border-[#2A2A34] bg-[#0E0E13] shadow-brand-lg"
          >
            {/* Three.js Architectural Scene Canvas */}
            <div ref={mountRef} className="absolute inset-0 w-full h-full" />

            {/* Subtle Top Architectural Frame Gradient for HUD Readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B0B0E]/70 to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0B0E]/85 via-[#0B0B0E]/35 to-transparent z-10"
            />

            {/* -------------------------------------------------------- */}
            {/* MYSTIC GUARDIAN — MUSEUM ENTRANCE GUARDIAN               */}
            {/* Stands beside closed doors; fades out once inside        */}
            {/* -------------------------------------------------------- */}
            <AnimatePresence>
              {(museumMode === 'entrance' || museumMode === 'opening') && (
                <motion.div
                  key="museum-guardian"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="pointer-events-none absolute bottom-3 right-1 sm:bottom-5 sm:right-6 lg:right-12 w-[125px] sm:w-[190px] lg:w-[235px] aspect-[3/4] z-20"
                >
                  <MysticGuardian
                    mode="museum"
                    auraBoost={isEntranceHovered}
                    isCasting={museumMode === 'opening'}
                    className="w-full h-full"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Crimson Energy Surge Accompanying Door Opening */}
            <AnimatePresence>
              {museumMode === 'opening' && !prefersReducedMotion && (
                <motion.div
                  key="door-opening-surge"
                  initial={{ opacity: 0, scale: 0.65 }}
                  animate={{ opacity: [0, 0.55, 0], scale: [0.65, 1.35, 1.8] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full blur-2xl z-10"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 38, 63, 0.42) 0%, rgba(201, 35, 54, 0.18) 45%, transparent 72%)'
                  }}
                />
              )}
            </AnimatePresence>

            {/* -------------------------------------------------------- */}
            {/* ENTRANCE INVITATION OVERLAY (DOORS CLOSED)               */}
            {/* -------------------------------------------------------- */}
            <AnimatePresence>
              {museumMode === 'entrance' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.45 } }}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-10 sm:pb-14 px-4 pointer-events-none"
                >
                  <div className="pointer-events-auto flex flex-col items-center text-center gap-3">
                    <span className="text-xs font-mono font-bold tracking-[0.26em] text-[#E8DCC6] uppercase bg-[#111116]/95 sm:bg-[#0B0B0E]/65 sm:backdrop-blur-md px-3.5 py-1 rounded-full border border-[#D8C7AD]/30">
                      ARCHITECTURAL GALLERY ENTRANCE
                    </span>

                    <button
                      type="button"
                      onMouseEnter={() => setIsEntranceHovered(true)}
                      onMouseLeave={() => setIsEntranceHovered(false)}
                      onClick={handleEnterMuseum}
                      className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#C92336] via-[#9E1C2B] to-[#7E1C2A] hover:from-[#D72638] hover:to-[#8B1E2D] text-white font-display font-extrabold text-xs sm:text-sm tracking-[0.16em] uppercase border border-[#E8DCC6]/40 shadow-[0_14px_38px_-6px_rgba(201,35,54,0.65)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                    >
                      <DoorOpen className="w-4 h-4 text-[#E8DCC6] group-hover:translate-x-0.5 transition-transform" />
                      <span>ENTER THE TECHNICAL UNIVERSE</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* -------------------------------------------------------- */}
            {/* TRANSITION STATUS DURING DOOR OPENING                    */}
            {/* -------------------------------------------------------- */}
            <AnimatePresence>
              {museumMode === 'opening' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                >
                  <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#111116]/95 sm:bg-[#0B0B0E]/75 sm:backdrop-blur-md border border-[#E8DCC6]/30 text-xs font-mono font-bold tracking-[0.2em] text-[#E8DCC6] uppercase whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5 text-[#D72638] animate-pulse" />
                    <span>ENTERING EXHIBITION HALL...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* -------------------------------------------------------- */}
            {/* TOP ORIENTATION BAR & HOVER LABEL (INSIDE MUSEUM)        */}
            {/* -------------------------------------------------------- */}
            {isInsideMuseum && (
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-3 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#111116]/95 sm:bg-[#0B0B0E]/75 sm:backdrop-blur-md border border-[#E8DCC6]/20 text-xs font-mono text-[#E8DCC6]">
                  <span className="w-2 h-2 rounded-full bg-[#D72638] animate-pulse" />
                  <span className="font-bold tracking-wider">
                    {activeZone
                      ? `ZONE ${activeZone.number} // ${activeZone.title}`
                      : 'MAIN ATRIUM // SELECT AN EXHIBIT TO EXPLORE'}
                  </span>
                </div>

                {hoveredZone && hoveredZone.id !== activeZoneId && (
                  <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#C92336]/90 sm:backdrop-blur-md border border-[#E8DCC6]/35 text-xs font-mono font-bold text-white shadow-lg">
                    <span>ZONE {hoveredZone.number}: {hoveredZone.title}</span>
                    <span className="opacity-80">• Click to Inspect</span>
                  </div>
                )}
              </div>
            )}

            {/* -------------------------------------------------------- */}
            {/* COMPACT EXHIBIT INFORMATION PLAQUE (ON ZONE SELECT)      */}
            {/* -------------------------------------------------------- */}
            <AnimatePresence>
              {museumMode === 'zone' && activeZone && !isProjectsDrawerOpen && (
                <motion.div
                  key={activeZone.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 20, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 16, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-14 right-3 left-3 sm:left-auto sm:right-5 sm:w-[360px] z-30 rounded-2xl bg-[#111116]/95 sm:bg-[#111116]/90 sm:backdrop-blur-xl border border-[#E8DCC6]/25 shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden"
                >
                  {/* Top Crimson/Champagne Accent Hairline */}
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#D72638] via-[#8B1E2D] to-[#E8DCC6]" />

                  <div className="p-4 sm:p-5 space-y-3.5">
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#D72638]/20 border border-[#D72638]/40 text-[#E8DCC6] flex items-center justify-center shrink-0">
                          {React.createElement(activeZone.icon, { className: 'w-4 h-4 text-[#D72638]' })}
                        </div>
                        <div>
                          <div className="text-xs font-mono font-bold tracking-widest text-[#D8C7AD]">
                            ZONE {activeZone.number} // {activeZone.installation.toUpperCase()}
                          </div>
                          <h3 className="text-base sm:text-lg font-extrabold font-display text-white tracking-tight">
                            {activeZone.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleBackToAtrium}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-[#A0A0A8] hover:text-white border border-white/10 transition-colors cursor-pointer"
                        aria-label="Close exhibit plaque"
                        title="Back to Atrium (Esc)"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Concise Plaque Summary */}
                    <p className="text-xs text-[#D5D0CE] leading-relaxed">
                      {activeZone.summary}
                    </p>

                    {/* Interactive Tech Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {activeZone.technologies.map((tech) => {
                        const isSelected = activeTechObj?.name === tech.name;
                        return (
                          <button
                            key={tech.name}
                            type="button"
                            onClick={() => setSelectedTechName(tech.name)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-[#C92336] text-white border-[#E8DCC6]/50 shadow-sm'
                                : 'bg-[#1E1E24] text-[#E8DCC6] border-[#2A2A34] hover:border-[#D72638]/60'
                            }`}
                          >
                            {tech.name}
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected Technology Concise Spec */}
                    {activeTechObj && (
                      <div className="p-3 rounded-xl bg-[#0B0B0E]/80 border border-[#2A2A34] space-y-1">
                        <div className="text-xs font-mono font-bold text-[#D72638]">
                          {activeTechObj.name}
                        </div>
                        <p className="text-xs text-[#A0A0A8] leading-relaxed">
                          {activeTechObj.note}
                        </p>
                      </div>
                    )}

                    {/* Zone Step Navigation */}
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={handleBackToAtrium}
                        className="text-xs font-mono font-bold text-[#D8C7AD] hover:text-white transition-colors cursor-pointer"
                      >
                        ← All Zones
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStepZone(-1)}
                          className="p-1.5 rounded-lg bg-[#1E1E24] hover:bg-[#C92336] text-[#E8DCC6] hover:text-white border border-[#2A2A34] transition-colors cursor-pointer"
                          aria-label="Previous Exhibition Zone"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStepZone(1)}
                          className="p-1.5 rounded-lg bg-[#1E1E24] hover:bg-[#C92336] text-[#E8DCC6] hover:text-white border border-[#2A2A34] transition-colors cursor-pointer"
                          aria-label="Next Exhibition Zone"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* -------------------------------------------------------- */}
            {/* COMPACT PROJECTS EXHIBITION ARCHIVE PANEL (PRESERVED)    */}
            {/* Uses existing projectsData & triggers existing modal     */}
            {/* -------------------------------------------------------- */}
            <AnimatePresence>
              {isInsideMuseum && isProjectsDrawerOpen && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-x-3 sm:inset-x-6 top-14 bottom-20 z-30 rounded-2xl bg-[#111116]/95 sm:bg-[#111116]/92 sm:backdrop-blur-xl border border-[#E8DCC6]/25 p-4 sm:p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
                >
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div>
                      <div className="text-xs font-mono font-bold tracking-widest text-[#D8C7AD] uppercase">
                        DEDICATED EXHIBITION WING // VERIFIED PORTFOLIO WORKS
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold font-display text-white">
                        Projects Collection Archive
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsProjectsDrawerOpen(false)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-[#A0A0A8] hover:text-white border border-white/10 cursor-pointer"
                      aria-label="Close Projects Archive"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
                    {projectsData.map((proj) => (
                      <div
                        key={proj.id}
                        onClick={() => handleOpenProject(proj)}
                        className="group p-4 rounded-2xl bg-[#1A1A21]/90 hover:bg-[#211A1E] border border-[#2A2A34] hover:border-[#D72638] transition-all cursor-pointer flex flex-col justify-between space-y-3"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs font-mono text-[#D8C7AD] mb-1">
                            <span>{proj.badgeNumber}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#D72638] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                          <h4 className="text-sm font-extrabold text-white group-hover:text-[#D72638] transition-colors">
                            {proj.title}
                          </h4>
                          <p className="text-xs text-[#A0A0A8] mt-1 line-clamp-2">
                            {proj.shortDescription}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-mono">
                          <span className="text-[#E8DCC6] font-bold">Open Details</span>
                          {proj.modalData?.githubUrl && (
                            <a
                              href={proj.modalData.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-[#A0A0A8] hover:text-white"
                            >
                              <Github className="w-3 h-3" />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-[#A0A0A8]">
                    <span>Synced directly with Things I've Built (#projects)</span>
                    <a
                      href="#projects"
                      onClick={() => setIsProjectsDrawerOpen(false)}
                      className="text-[#D8C7AD] hover:text-white font-bold inline-flex items-center gap-1"
                    >
                      <span>Jump to Full Projects Section</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* -------------------------------------------------------- */}
            {/* BOTTOM FIVE EXHIBITION ZONES DOCK (INSIDE MUSEUM)        */}
            {/* -------------------------------------------------------- */}
            {isInsideMuseum && (
              <div className="absolute bottom-3.5 left-3 right-3 sm:left-5 sm:right-5 z-20 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {EXHIBITION_ZONES.map((zone) => {
                  const Icon = zone.icon;
                  const isActive = activeZoneId === zone.id && !isProjectsDrawerOpen;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => handleSelectZone(zone.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold shrink-0 sm:backdrop-blur-md border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#C92336] to-[#7E1C2A] text-white border-[#E8DCC6]/50 shadow-lg'
                          : 'bg-[#121218]/95 sm:bg-[#121218]/80 text-[#E8DCC6] border-white/15 hover:border-[#D72638]/70 hover:bg-[#1B1B24]/90'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-[#D8C7AD]" />
                      <span className="opacity-70">{zone.number}</span>
                      <span>{zone.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* ============================================================ */
          /* GRACEFUL WEBGL FALLBACK: ARCHITECTURAL ENTRANCE & 5 ZONES    */
          /* ============================================================ */
          <div className="rounded-3xl border border-[#DED6CE] dark:border-[#2A2A34] bg-[#14141A] p-6 sm:p-10 text-white space-y-6 shadow-brand-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="text-xs font-mono font-bold tracking-widest text-[#D8C7AD]">
                  TECHNOLOGY MUSEUM // INTERACTIVE GALLERY
                </div>
                <h3 className="text-2xl font-extrabold font-display mt-1">
                  Five Exhibition Wings
                </h3>
              </div>
              {museumMode === 'entrance' && (
                <button
                  type="button"
                  onClick={handleEnterMuseum}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C92336] text-white text-xs font-mono font-bold uppercase tracking-wider"
                >
                  <DoorOpen className="w-4 h-4" />
                  <span>ENTER THE TECHNICAL UNIVERSE</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXHIBITION_ZONES.map((zone) => {
                const Icon = zone.icon;
                return (
                  <div
                    key={zone.id}
                    className="p-5 rounded-2xl bg-[#1B1B23] border border-[#2A2A34] space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#D72638]" />
                      <span className="text-xs font-mono text-[#D8C7AD] font-bold">
                        ZONE {zone.number}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold font-display">{zone.title}</h4>
                    <p className="text-xs text-[#A0A0A8]">{zone.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {zone.technologies.map((t) => (
                        <span
                          key={t.name}
                          className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-[#0E0E13] text-[#E8DCC6] border border-[#2A2A34]"
                        >
                          {t.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
