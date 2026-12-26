import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Brain,
  Code2,
  Layers,
  Eye,
  Database,
  DoorOpen,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpRight,
  Github,
  Compass,
  Sparkles,
  FolderGit2,
  LayoutGrid
} from 'lucide-react';
import MysticGuardian from '../components/MysticGuardian';
import StationWrapper from '../components/StationWrapper';
import { projectsData, skillGroupsData } from '../data/portfolioData';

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
        name: 'C#',
        note: 'Object-oriented language powering Windows desktop services, speech pipelines, and Win32 telemetry (AETHER).'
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
    relatedProjectIds: ['aether', 'aurevix', 'qadapt', 'loop-of-legends']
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
        name: '.NET',
        note: 'Modular .NET 8 runtime powering WPF desktop interfaces and ASP.NET Core services (AETHER).'
      },
      {
        name: 'Full-Stack Development',
        note: 'End-to-end delivery from responsive frontend views down to API endpoints and persistent databases.'
      }
    ],
    relatedProjectIds: ['aether', 'acrematrix', 'loop-of-legends']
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
  const pendingZoneRef = useRef(null);
  const hasAutoOpenedRef = useRef(false);

  const [museumMode, setMuseumMode] = useState('entrance'); // 'entrance' | 'opening' | 'atrium' | 'zone'
  const [showAllSkillsGrid, setShowAllSkillsGrid] = useState(false);
  const [activeZoneId, setActiveZoneId] = useState(null);
  const [hoveredZoneId, setHoveredZoneId] = useState(null);
  const [selectedTechName, setSelectedTechName] = useState(null);
  const [isProjectsDrawerOpen, setIsProjectsDrawerOpen] = useState(false);
  const [isEntranceHovered, setIsEntranceHovered] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isPhoneViewport, setIsPhoneViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [force3DOnPhone, setForce3DOnPhone] = useState(false);

  useEffect(() => {
    const onResize = () => setIsPhoneViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showFallback = webglFailed || !!prefersReducedMotion || (isPhoneViewport && !force3DOnPhone);

  const activeZone = EXHIBITION_ZONES.find((z) => z.id === activeZoneId) || null;
  const hoveredZone = EXHIBITION_ZONES.find((z) => z.id === hoveredZoneId) || null;
  const activeTechObj =
    activeZone?.technologies.find((t) => t.name === selectedTechName) ||
    activeZone?.technologies[0] ||
    null;

  // Defer constructing the 3D museum scene until the container approaches the viewport (~300px)
  useEffect(() => {
    const container = mountRef.current;
    if (showFallback || showAllSkillsGrid || !container || isNearViewport) return undefined;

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
  }, [isNearViewport, showFallback, showAllSkillsGrid]);

  useEffect(() => {
    const container = mountRef.current;
    if (showFallback || showAllSkillsGrid || !isNearViewport || !container) return undefined;

    let disposed = false;
    let themeObserver;
    let intersectionObserver;
    let resizeObserver;
    let resizeTimer = null;
    const isDarkMode = () => document.documentElement.classList.contains('dark');

    import('../components/TechMuseumEngine').then(({ TechMuseumEngine }) => {
      if (disposed || !mountRef.current) return;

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

      if (pendingZoneRef.current) {
        const queuedZone = pendingZoneRef.current;
        pendingZoneRef.current = null;
        engine.focusZone(queuedZone);
      } else if (hasAutoOpenedRef.current) {
        engine.enterMuseum();
      }

      themeObserver = new MutationObserver(() => {
        engine.setTheme(isDarkMode());
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class']
      });

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry) return;
          engine.setInView(entry.isIntersecting);
          // Open doors automatically when section scrolls into view (no Enter click, no scroll hijacking)
          if (entry.isIntersecting && !hasAutoOpenedRef.current) {
            hasAutoOpenedRef.current = true;
            if (!pendingZoneRef.current) {
              engine.enterMuseum();
            }
          }
        },
        { threshold: 0.18 }
      );
      intersectionObserver.observe(container);

      let lastWidth = container.clientWidth;
      let lastHeight = container.clientHeight;

      resizeObserver = new ResizeObserver(() => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (!mountRef.current || !engineRef.current) return;
          const nextWidth = mountRef.current.clientWidth;
          const nextHeight = mountRef.current.clientHeight;
          if (nextWidth === lastWidth && Math.abs(nextHeight - lastHeight) < 120) {
            return;
          }
          lastWidth = nextWidth;
          lastHeight = nextHeight;
          engineRef.current.handleResize();
        }, 150);
      });
      resizeObserver.observe(container);
    });

    return () => {
      disposed = true;
      if (resizeTimer) clearTimeout(resizeTimer);
      themeObserver?.disconnect();
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      if (engineRef.current) {
        engineRef.current.dispose();
        engineRef.current = null;
      }
    };
  }, [showFallback, showAllSkillsGrid, isNearViewport, prefersReducedMotion]);

  // Esc key navigation inside the museum
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (showAllSkillsGrid) {
        setShowAllSkillsGrid(false);
      } else if (isProjectsDrawerOpen) {
        setIsProjectsDrawerOpen(false);
      } else if (museumMode === 'zone') {
        handleBackToAtrium();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [museumMode, isProjectsDrawerOpen, showAllSkillsGrid]);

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
    setShowAllSkillsGrid(false);
    const z = EXHIBITION_ZONES.find((item) => item.id === zoneId);
    setSelectedTechName(z?.technologies[0]?.name || null);
    hasAutoOpenedRef.current = true;
    if (webglFailed) {
      setMuseumMode('zone');
      setActiveZoneId(zoneId);
      return;
    }
    if (engineRef.current) {
      engineRef.current.focusZone(zoneId);
      return;
    }
    pendingZoneRef.current = zoneId;
    setIsNearViewport(true);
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

  const museumControls = (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => setShowAllSkillsGrid((prev) => !prev)}
        aria-pressed={showAllSkillsGrid}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[14px] font-bold border transition-colors shadow-brand-sm cursor-pointer ${
          showAllSkillsGrid
            ? 'bg-[#C92336] dark:bg-[#D72638] text-white border-transparent'
            : 'bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638]'
        }`}
      >
        <LayoutGrid className="w-4 h-4 shrink-0" />
        <span>{showAllSkillsGrid ? 'Back to Museum' : 'View all skills'}</span>
      </button>

      {!showFallback && !showAllSkillsGrid && isInsideMuseum && (
        <>
          <button
            type="button"
            onClick={handleBackToAtrium}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[14px] font-bold border transition-colors shadow-brand-sm cursor-pointer ${
              museumMode === 'atrium' && !isProjectsDrawerOpen
                ? 'bg-[#C92336] dark:bg-[#D72638] text-white border-transparent'
                : 'bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638]'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Atrium</span>
          </button>

          <button
            type="button"
            onClick={() => setIsProjectsDrawerOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[14px] font-bold border transition-colors shadow-brand-sm cursor-pointer ${
              isProjectsDrawerOpen
                ? 'bg-[#C92336] dark:bg-[#D72638] text-white border-transparent'
                : 'bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638]'
            }`}
          >
            <FolderGit2 className="w-4 h-4" />
            <span>Projects</span>
          </button>

          <button
            type="button"
            onClick={handleReturnEntrance}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[14px] font-bold bg-white dark:bg-[#1E1E24] text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] border border-[#DED6CE] dark:border-[#2A2A34] transition-colors shadow-brand-sm cursor-pointer"
            title="Replay Entrance Doors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Doors</span>
          </button>
        </>
      )}
    </div>
  );

  return (
    <StationWrapper
      id="skills"
      stationLabel="Station 03 · Tech Museum"
      title="Tech Museum"
      guardianLine="Five museum wings showcase my core engineering tools."
      rightSlot={museumControls}
    >
      {/* SIMPLE ALL-SKILLS GRID TOGGLE */}
      {showAllSkillsGrid ? (
        <div className="rounded-3xl border border-[#DED6CE] dark:border-[#2A2A34] bg-white dark:bg-[#1E1E24] p-5 sm:p-8 shadow-brand-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skillGroupsData.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] p-5 space-y-3"
              >
                <h3 className="text-base font-extrabold font-display text-[#C92336] dark:text-[#E8CF8F]">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-[14px] font-mono font-semibold bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border border-[#DED6CE] dark:border-[#2A2A34]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : !showFallback ? (
        <div className="space-y-4">
          {/* Clear Museum Wing Directory Sign (Always clickable to jump directly to any wing) */}
          <div
            aria-label="Museum Wing Directory Sign"
            className="rounded-2xl bg-[#17131A] border border-[#C9A45C]/70 px-4 py-3 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 text-[14px] font-mono font-bold text-[#E8CF8F] shrink-0">
              <Compass className="w-4 h-4 text-[#C9A45C] shrink-0" />
              <span className="uppercase tracking-wider">MUSEUM DIRECTORY · SELECT A WING</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {EXHIBITION_ZONES.map((zone) => {
                const Icon = zone.icon;
                const isActive = activeZoneId === zone.id && !isProjectsDrawerOpen;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleSelectZone(zone.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[14px] font-semibold border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#C92336] text-white border-[#E8CF8F]/60 shadow-sm'
                        : 'bg-[#221D27] text-[#E8CF8F] border-[#C9A45C]/35 hover:border-[#E8CF8F] hover:bg-[#2C2432]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="font-mono">{zone.number}</span>
                    <span>{zone.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MAIN 3D TECHNOLOGY MUSEUM STAGE */}
          <div
            onMouseEnter={() => {
              if (museumMode === 'entrance') setIsEntranceHovered(true);
            }}
            onMouseLeave={() => setIsEntranceHovered(false)}
            className="relative w-full h-[500px] sm:h-[580px] lg:h-[640px] rounded-3xl overflow-hidden border border-[#DED6CE] dark:border-[#2A2A34] bg-[#0E0E13] shadow-brand-lg"
          >
            {/* Three.js Architectural Scene Canvas */}
            <div ref={mountRef} className="absolute inset-0 w-full h-full" />

            {/* Subtle Top Architectural Frame Gradient for HUD Readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0B0B0E]/70 to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0B0E]/80 via-[#0B0B0E]/30 to-transparent z-10"
            />

            {/* MYSTIC GUARDIAN AT ENTRANCE (Fades smoothly as doors auto-open) */}
            <AnimatePresence>
              {(museumMode === 'entrance' || museumMode === 'opening') && (
                <motion.div
                  key="museum-guardian"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="pointer-events-none absolute bottom-3 right-1 sm:bottom-5 sm:right-6 lg:right-12 w-[125px] sm:w-[190px] lg:w-[225px] aspect-[3/4] z-20"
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

            {/* Crimson Energy Surge Accompanying Auto-Opening Doors */}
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

            {/* Subtle Auto-Opening Status Badge */}
            <AnimatePresence>
              {museumMode === 'opening' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                >
                  <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#111116]/95 sm:bg-[#0B0B0E]/75 border border-[#E8DCC6]/30 text-sm font-mono font-bold tracking-[0.14em] text-[#E8DCC6] uppercase whitespace-nowrap">
                    <Sparkles className="w-4 h-4 text-[#D72638] animate-pulse" />
                    <span>OPENING EXHIBITION HALL...</span>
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-4">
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

                  <div className="flex items-center justify-between text-xs text-[#A0A0A8]">
                    <span>Synced with Workshop (#projects)</span>
                    <a
                      href="#projects"
                      onClick={() => setIsProjectsDrawerOpen(false)}
                      className="text-[#D8C7AD] hover:text-white font-bold inline-flex items-center gap-1"
                    >
                      <span>Jump to Workshop</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* -------------------------------------------------------- */}
            {/* BOTTOM FIVE EXHIBITION ZONES DOCK REMOVED — DIRECTORY SIGN IS ALWAYS ABOVE */}
            {/* -------------------------------------------------------- */}
          </div>
        </div>
        ) : (
          /* FALLBACK: PHONE / REDUCED MOTION / WEBGL UNAVAILABLE */
          <div className="rounded-3xl border border-[#DED6CE] dark:border-[#2A2A34] bg-white dark:bg-[#1E1E24] p-5 sm:p-8 space-y-6 shadow-brand-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#DED6CE] dark:border-[#2A2A34]">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold font-display text-[#201B1C] dark:text-[#F8F8F8]">
                  Five Exhibition Wings
                </h3>
                <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8] mt-1">
                  {webglFailed
                    ? 'WebGL is unavailable on this device — showing interactive wing summary.'
                    : prefersReducedMotion
                    ? 'Reduced motion is active — showing lightweight wing cards.'
                    : 'Lightweight mobile view of all five technical zones.'}
                </p>
              </div>
              {isPhoneViewport && !webglFailed && !prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setForce3DOnPhone(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-sm font-semibold shadow-brand-sm cursor-pointer shrink-0"
                >
                  <DoorOpen className="w-4 h-4" />
                  <span>Open 3D Museum</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXHIBITION_ZONES.map((zone) => {
                const Icon = zone.icon;
                return (
                  <div
                    key={zone.id}
                    className="p-5 rounded-2xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                      <span className="text-xs font-bold text-[#C92336] dark:text-[#E8DCC6]">
                        Zone {zone.number}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold font-display text-[#201B1C] dark:text-[#F8F8F8]">
                      {zone.shortLabel}
                    </h4>
                    <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8] leading-relaxed">
                      {zone.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {zone.technologies.map((t) => (
                        <span
                          key={t.name}
                          className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border border-[#DED6CE] dark:border-[#2A2A34]"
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
    </StationWrapper>
  );
}
