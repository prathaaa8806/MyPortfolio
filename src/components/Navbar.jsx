import React, { useState, useEffect, useRef, useId } from 'react';
import { Sun, Moon, Zap } from 'lucide-react';
import { personalProfile } from '../data/portfolioData';
import SignatureCoreLogo from './SignatureCoreLogo';
import { navigateToSection } from '../utils/sectionNavigation';

export const EXPRESS_STATIONS = [
  { label: 'Origin', href: '#about', id: 'about' },
  { label: 'Learning', href: '#education', id: 'education' },
  { label: 'Tech Museum', href: '#skills', id: 'skills' },
  { label: 'Workshop', href: '#projects', id: 'projects' },
  { label: 'First Job', href: '#experience', id: 'experience' },
  { label: 'Trophy Stop', href: '#certificates', id: 'certificates' },
  { label: 'Last Stop', href: '#contact', id: 'contact' }
];

function TrainWheel({ cx, cy = 40, r = 4.6, uid }) {
  return (
    <g
      style={{
        transform: 'rotate(var(--wheel-angle, 0deg))',
        transformBox: 'fill-box',
        transformOrigin: 'center'
      }}
    >
      <circle cx={cx} cy={cy} r={r} fill={`url(#wheel-rim-${uid})`} stroke="#101116" strokeWidth="0.9" />
      <circle cx={cx} cy={cy} r={r - 1.5} fill="#181920" />
      <line x1={cx - (r - 1.7)} y1={cy} x2={cx + (r - 1.7)} y2={cy} stroke="#D8C7AD" strokeWidth="0.85" />
      <line x1={cx} y1={cy - (r - 1.7)} x2={cx} y2={cy + (r - 1.7)} stroke="#D8C7AD" strokeWidth="0.85" />
      <circle cx={cx} cy={cy} r="1.2" fill="#C92336" />
    </g>
  );
}

function SvgEngine({ isActive, onClick, coachRef, uid }) {
  return (
    <a
      href="#home"
      ref={coachRef}
      onClick={onClick}
      title="Start — Pratha Express Engine"
      className="group relative snap-start shrink-0 block focus:outline-none cursor-pointer"
    >
      <svg
        width="82"
        height="46"
        viewBox="0 0 82 46"
        className="block overflow-visible"
        aria-label="Start — Engine"
      >
        <defs>
          <linearGradient id={`eng-roof-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A4D58" />
            <stop offset="55%" stopColor="#262830" />
            <stop offset="100%" stopColor="#14151A" />
          </linearGradient>
          <linearGradient id={`eng-body-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#24262E" />
            <stop offset="50%" stopColor="#16171D" />
            <stop offset="100%" stopColor="#0C0D11" />
          </linearGradient>
          <linearGradient id={`crimson-livery-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7E1C2A" />
            <stop offset="50%" stopColor="#C92336" />
            <stop offset="100%" stopColor="#8B1E2D" />
          </linearGradient>
          <linearGradient id={`wheel-rim-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8DCC6" />
            <stop offset="50%" stopColor="#8E929E" />
            <stop offset="100%" stopColor="#3B3D47" />
          </linearGradient>
          <radialGradient id={`headlight-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4E0" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FF5A6B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C92336" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Headlight Glow */}
        <circle
          cx="6"
          cy="25"
          r={isActive ? 11 : 7}
          fill={`url(#headlight-${uid})`}
          opacity={isActive ? 0.95 : 0.65}
        />

        {/* Rounded Roof Cap + Pantograph Accent */}
        <path
          d="M 22 6 C 22 3, 28 2, 42 2 L 74 2 C 77 2, 79 4, 79 7 L 79 11 L 18 11 Z"
          fill={`url(#eng-roof-${uid})`}
          stroke="#565A68"
          strokeWidth="0.7"
        />
        <rect x="44" y="1" width="16" height="2" rx="1" fill="#D8C7AD" opacity="0.75" />

        {/* Aerodynamic Locomotive Body */}
        <path
          d="M 18 10 L 79 10 C 80 10, 81 11, 81 12.5 L 81 33 C 81 34.5, 80 35.5, 78.5 35.5 L 6 35.5 C 4 35.5, 3 34, 3.8 32 L 12 14 C 13.4 11.2, 15.5 10, 18 10 Z"
          fill={`url(#eng-body-${uid})`}
          stroke={isActive ? '#D72638' : '#3B3D47'}
          strokeWidth="1"
        />

        {/* Crimson Steel Waist Livery Band */}
        <path
          d="M 8 24 L 80.5 24 L 80.5 33.5 L 5.5 33.5 Z"
          fill={`url(#crimson-livery-${uid})`}
        />
        <line x1="11" y1="23.2" x2="80" y2="23.2" stroke="#D8C7AD" strokeWidth="0.75" opacity="0.85" />

        {/* Cab Windshield + Side Windows */}
        <path
          d="M 15.5 13 L 28 13 L 28 20.5 L 11.5 20.5 Z"
          fill={isActive ? '#FF4D5E' : '#2E303B'}
          stroke="#D8C7AD"
          strokeOpacity={isActive ? 0.8 : 0.35}
          strokeWidth="0.7"
        />
        <rect
          x="32"
          y="13.5"
          width="11"
          height="6.5"
          rx="1.5"
          fill={isActive ? '#FF3B4E' : '#2A2C36'}
          stroke="#D8C7AD"
          strokeOpacity={isActive ? 0.65 : 0.25}
          strokeWidth="0.6"
        />

        {/* Soft Headlight Lens */}
        <circle cx="7.2" cy="25" r="2.2" fill="#FFF3DC" />

        {/* Readable Engine Label */}
        <text
          x="52"
          y="30.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.3"
        >
          Start
        </text>

        {/* Bogie Beam & Rotating Wheels */}
        <rect x="13" y="35.5" width="58" height="2.4" rx="1" fill="#0B0B0E" />
        <TrainWheel cx={20} cy={40.5} uid={uid} />
        <TrainWheel cx={34} cy={40.5} uid={uid} />
        <TrainWheel cx={60} cy={40.5} uid={uid} />
        <TrainWheel cx={73} cy={40.5} uid={uid} />
      </svg>
    </a>
  );
}

function SvgCoach({ station, isActive, onClick, coachRef, uid }) {
  const width = Math.max(76, station.label.length * 7.2 + 24);

  return (
    <a
      href={station.href}
      ref={coachRef}
      onClick={onClick}
      className="group relative snap-center shrink-0 block focus:outline-none cursor-pointer"
    >
      <svg
        width={width}
        height="46"
        viewBox={`0 0 ${width} 46`}
        className="block overflow-visible"
        aria-label={station.label}
      >
        <defs>
          <linearGradient id={`coach-roof-${uid}-${station.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A4D58" />
            <stop offset="60%" stopColor="#262830" />
            <stop offset="100%" stopColor="#14151A" />
          </linearGradient>
          <linearGradient id={`coach-body-${uid}-${station.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isActive ? '#261318' : '#22242C'} />
            <stop offset="100%" stopColor={isActive ? '#12090C' : '#131419'} />
          </linearGradient>
          <linearGradient id={`coach-crimson-${uid}-${station.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={isActive ? '#C92336' : '#6A1723'} />
            <stop offset="50%" stopColor={isActive ? '#E23346' : '#8B1E2D'} />
            <stop offset="100%" stopColor={isActive ? '#C92336' : '#6A1723'} />
          </linearGradient>
          <filter id={`win-glow-${uid}-${station.id}`} x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="0" stdDeviation="2.2" floodColor="#FF3B4E" floodOpacity="0.95" />
          </filter>
        </defs>

        {/* Rounded Metallic Roof */}
        <path
          d={`M 4 10 C 4 5, 7 3, 12 3 L ${width - 12} 3 C ${width - 7} 3, ${width - 4} 5, ${width - 4} 10 Z`}
          fill={`url(#coach-roof-${uid}-${station.id})`}
          stroke={isActive ? '#D72638' : '#4E5260'}
          strokeWidth="0.7"
        />

        {/* Coach Steel Shell */}
        <rect
          x="1.5"
          y="9.5"
          width={width - 3}
          height="26"
          rx="3"
          fill={`url(#coach-body-${uid}-${station.id})`}
          stroke={isActive ? '#D72638' : '#3A3D48'}
          strokeWidth={isActive ? '1.1' : '0.85'}
        />

        {/* Lower Crimson Livery Band + Champagne Trim */}
        <rect
          x="2"
          y="22.5"
          width={width - 4}
          height="12.5"
          rx="2"
          fill={`url(#coach-crimson-${uid}-${station.id})`}
        />
        <line
          x1="2.5"
          y1="22"
          x2={width - 2.5}
          y2="22"
          stroke={isActive ? '#E8DCC6' : '#B8A890'}
          strokeWidth="0.75"
          opacity={isActive ? 0.95 : 0.6}
        />

        {/* 3 Lit / Active-Glowing Coach Windows */}
        {[-1, 0, 1].map((offset) => {
          const winW = Math.min(14, (width - 24) / 3);
          const wx = width / 2 + offset * (winW + 4) - winW / 2;
          return (
            <rect
              key={offset}
              x={wx}
              y="12.5"
              width={winW}
              height="7"
              rx="1.5"
              fill={isActive ? '#FF5263' : '#2D303B'}
              stroke={isActive ? '#FFE6E9' : '#555A6B'}
              strokeWidth="0.6"
              filter={isActive ? `url(#win-glow-${uid}-${station.id})` : undefined}
            />
          );
        })}

        {/* Readable Station Label */}
        <text
          x={width / 2}
          y="31.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {station.label}
        </text>

        {/* Bogie Beam & Rotating Wheels */}
        <rect x="7" y="35.5" width={width - 14} height="2.4" rx="1" fill="#0B0B0E" />
        <TrainWheel cx={14} cy={40.5} uid={uid} />
        <TrainWheel cx={width - 14} cy={40.5} uid={uid} />
      </svg>
    </a>
  );
}

function TrainConsist({
  activeSection,
  onSelectStation,
  scrollProgress,
  compact = false
}) {
  const uid = useId().replace(/:/g, '');
  const trackRef = useRef(null);
  const consistRef = useRef(null);
  const coachRefs = useRef({});

  // Rotate wheels ONLY while the page scrolls
  useEffect(() => {
    const el = consistRef.current;
    if (!el || typeof window === 'undefined') return undefined;

    const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateAngle = () => {
      if (reducedMQ.matches) {
        el.style.setProperty('--wheel-angle', '0deg');
        return;
      }
      const angle = (window.scrollY * 1.6) % 360;
      el.style.setProperty('--wheel-angle', `${angle.toFixed(1)}deg`);
    };

    updateAngle();
    window.addEventListener('scroll', updateAngle, { passive: true });
    return () => window.removeEventListener('scroll', updateAngle);
  }, []);

  // Keep active coach centered in compact swipeable mobile train
  useEffect(() => {
    if (!compact) return;
    const container = trackRef.current;
    const activeEl = coachRefs.current[activeSection];
    if (!container || !activeEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targetLeft =
      activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  }, [activeSection, compact]);

  const isStartActive = activeSection === 'home' || !activeSection;

  return (
    <div className="relative w-full">
      <div
        ref={trackRef}
        className={`relative flex items-end ${
          compact
            ? 'overflow-x-auto snap-x snap-mandatory scrollbar-none px-1'
            : 'justify-center'
        }`}
      >
        <div ref={consistRef} className="relative flex items-end shrink-0">
          <SvgEngine
            isActive={isStartActive}
            onClick={(e) => onSelectStation(e, 'home')}
            coachRef={(el) => {
              coachRefs.current.home = el;
            }}
            uid={uid}
          />

          {EXPRESS_STATIONS.map((station) => (
            <React.Fragment key={station.id}>
              {/* Steel Coupler */}
              <svg width="8" height="46" viewBox="0 0 8 46" className="shrink-0 block" aria-hidden="true">
                <rect x="0" y="29" width="8" height="3" rx="0.8" fill="#5A5E6C" />
                <rect x="2.5" y="27.5" width="3" height="6" rx="0.8" fill="#D8C7AD" opacity="0.7" />
              </svg>

              <SvgCoach
                station={station}
                isActive={activeSection === station.id}
                onClick={(e) => onSelectStation(e, station.id)}
                coachRef={(el) => {
                  coachRefs.current[station.id] = el;
                }}
                uid={uid}
              />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Steel Rail + Scroll Progress Fill Directly Beneath Wheels */}
      <div
        aria-hidden="true"
        className="relative -mt-[1.5px] w-full h-[3px] rounded-full bg-[#3A3D47]/50 dark:bg-[#2A2A34] overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#7E1C2A] via-[#C92336] to-[#D8C7AD] dark:from-[#8B1E2D] dark:via-[#D72638] dark:to-[#E8DCC6] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.max(4, scrollProgress * 100)}%` }}
        />
      </div>
    </div>
  );
}

export default function Navbar({ activeSection, onOpenQuickView, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleStationClick = (e, sectionId) => {
    e.preventDefault();
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigateToSection(sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F5F2ED]/95 dark:bg-[#0B0B0E]/95 backdrop-blur-xl border-b border-[#DED6CE] dark:border-[#2A2A34] shadow-sm'
          : 'bg-[#F5F2ED]/85 dark:bg-[#0B0B0E]/85 backdrop-blur-md border-b border-[#DED6CE]/50 dark:border-[#2A2A34]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2">
        {/* Desktop (~72px total height) & Mobile Top Row */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 min-h-[40px] xl:min-h-[54px]">
          {/* Brand: Pratha Express */}
          <a
            href="#home"
            onClick={(e) => handleStationClick(e, 'home')}
            className="flex items-center gap-2 group cursor-pointer shrink-0"
          >
            <SignatureCoreLogo
              variant="compact"
              size={34}
              interactive
              className="w-8 h-8 drop-shadow-[0_2px_6px_rgba(201,35,54,0.22)] dark:drop-shadow-[0_2px_8px_rgba(215,38,56,0.35)]"
              alt="Pratha Express — Signature Core Logo"
            />
            <div className="flex flex-col whitespace-nowrap">
              <span className="text-sm font-extrabold tracking-tight text-[#201B1C] dark:text-[#F8F8F8] group-hover:text-[#C92336] dark:group-hover:text-[#D72638] transition-colors">
                Pratha Express
              </span>
              <span className="hidden sm:block text-xs font-semibold text-[#6E6665] dark:text-[#A0A0A8]">
                {personalProfile.name}
              </span>
            </div>
          </a>

          {/* Desktop Detailed SVG Train */}
          <nav
            aria-label="Pratha Express Train Navigation"
            className="hidden xl:block flex-1 max-w-4xl"
          >
            <TrainConsist
              activeSection={activeSection}
              onSelectStation={handleStationClick}
              scrollProgress={scrollProgress}
            />
          </nav>

          {/* Right Actions: Quick View + Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenQuickView}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-xs sm:text-sm font-semibold shadow-brand-sm hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span>Quick View</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleTheme();
              }}
              className="p-2 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] shadow-sm transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#E8DCC6] pointer-events-none" />
              ) : (
                <Moon className="w-4 h-4 text-[#C92336] pointer-events-none" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Compact Horizontally Swipeable SVG Train */}
        <nav
          aria-label="Pratha Express Mobile Train Navigation"
          className="xl:hidden mt-1"
        >
          <TrainConsist
            activeSection={activeSection}
            onSelectStation={handleStationClick}
            scrollProgress={scrollProgress}
            compact
          />
        </nav>
      </div>
    </header>
  );
}
