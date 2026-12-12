import React, { useState, useEffect, useRef } from 'react';
import { 
  Code2, Cpu, Layers, Database, Eye, Terminal, 
  Sparkles, Brain, Radio, GitBranch, Server, Zap,
  Flame, HardDrive, ArrowRight, ArrowLeft
} from 'lucide-react';

// Technologies strictly from portfolioData.js distributed across two lanes
const lane1Technologies = [
  { name: "Python", category: "LANG", icon: Code2, code: "PY" },
  { name: "React", category: "FRONTEND", icon: Layers, code: "RE" },
  { name: "Node.js", category: "RUNTIME", icon: Cpu, code: "ND" },
  { name: "PyTorch", category: "FRAMEWORK", icon: Flame, code: "PT" },
  { name: "OpenCV", category: "VISION", icon: Eye, code: "CV" },
  { name: "SQL", category: "DATABASE", icon: Database, code: "SQL" },
  { name: "Git", category: "VCS", icon: GitBranch, code: "GIT" },
  { name: "Linux", category: "SYSTEMS", icon: Terminal, code: "LNX" },
  { name: "JavaScript", category: "LANG", icon: Code2, code: "JS" },
  { name: "Express", category: "BACKEND", icon: Server, code: "EX" },
  { name: "HTML5", category: "CORE", icon: Code2, code: "H5" },
  { name: "Vite", category: "TOOLING", icon: Zap, code: "VT" },
];

const lane2Technologies = [
  { name: "Machine Learning", category: "NEURAL", icon: Cpu, code: "ML" },
  { name: "Deep Learning", category: "MODELS", icon: Brain, code: "DL" },
  { name: "LLMs", category: "NLP", icon: Radio, code: "LLM" },
  { name: "MediaPipe", category: "TRACKING", icon: Eye, code: "MP" },
  { name: "MongoDB", category: "NO-SQL", icon: Database, code: "MDB" },
  { name: "Generative AI", category: "GENAI", icon: Sparkles, code: "GAI" },
  { name: "NLP", category: "LINGUISTICS", icon: Radio, code: "NLP" },
  { name: "Tailwind CSS", category: "STYLING", icon: Layers, code: "TW" },
  { name: "Streamlit", category: "ANALYTICS", icon: Zap, code: "ST" },
  { name: "Ollama", category: "LOCAL AI", icon: Terminal, code: "OLA" },
  { name: "MySQL", category: "RDBMS", icon: HardDrive, code: "MYS" },
  { name: "Data Structures", category: "ALGORITHMS", icon: Code2, code: "DSA" },
];

export default function TechMarquee() {
  const [hoveredTech, setHoveredTech] = useState(null);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef(null);

  // Pause animations when section is outside viewport for peak GPU efficiency
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Duplicated arrays for 100% seamless infinite loops
  const lane1Items = [...lane1Technologies, ...lane1Technologies];
  const lane2Items = [...lane2Technologies, ...lane2Technologies];

  return (
    <section 
      ref={sectionRef}
      id="tech-highway"
      aria-label="Two-Lane Kinetic Tech Highway"
      className="relative w-full h-[208px] sm:h-[216px] lg:h-[220px] overflow-hidden border-y border-[#DED6CE] dark:border-[#2A2A34] bg-[#F5F2ED] dark:bg-[#0B0B0E] transition-colors select-none flex flex-col justify-between py-2 sm:py-2.5"
    >
      {/* Scoped High-Performance CSS Animations */}
      <style>{`
        @keyframes techHighwayScrollLeftToRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        @keyframes techHighwayScrollRightToLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes railPulseLight {
          0% { transform: translateX(-100%); opacity: 0; }
          15% { opacity: 0.9; }
          85% { opacity: 0.9; }
          100% { transform: translateX(1100%); opacity: 0; }
        }
        @keyframes railPulseLightReverse {
          0% { transform: translateX(1100%); opacity: 0; }
          15% { opacity: 0.9; }
          85% { opacity: 0.9; }
          100% { transform: translateX(-100%); opacity: 0; }
        }
        .highway-track-l2r {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: techHighwayScrollLeftToRight 36s linear infinite;
        }
        .highway-track-r2l {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: techHighwayScrollRightToLeft 38s linear infinite;
        }
        .highway-lane-container:hover .highway-track-l2r,
        .highway-lane-container:hover .highway-track-r2l {
          animation-play-state: paused !important;
        }
        .highway-paused {
          animation-play-state: paused !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .highway-track-l2r, .highway-track-r2l {
            animation: none !important;
          }
        }
        /* Chamfered Beveled Futuristic Module Geometry */
        .futuristic-beveled-module {
          clip-path: polygon(
            6px 0%, 
            calc(100% - 6px) 0%, 
            100% 6px, 
            100% calc(100% - 6px), 
            calc(100% - 6px) 100%, 
            6px 100%, 
            0% calc(100% - 6px), 
            0% 6px
          );
        }
      `}</style>

      {/* Background Micro Circuit Grid & Depth Lines */}
      <div 
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.045] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #D72638 1px, transparent 1px),
            linear-gradient(to bottom, #D72638 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Top & Bottom Subtle Energy Conduits */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C92336]/60 dark:via-[#D72638]/70 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#7E1C2A]/60 dark:via-[#8B1E2D]/70 to-transparent pointer-events-none" />

      {/* Optical Edge Gradient Masks (Allows seamless infinite arrival and departure) */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to right, var(--color-background) 0%, transparent 6%, transparent 94%, var(--color-background) 100%)'
        }}
      />

      {/* ======================================================== */}
      {/* 1. TOP TELEMETRY PROTOCOL READOUT                        */}
      {/* ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full shrink-0 relative z-10 flex items-center justify-between text-[10px] font-mono leading-none">
        {/* Left: Section Identity & System Status */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C92336] dark:bg-[#D72638] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C92336] dark:bg-[#D72638]" />
          </span>
          <span className="font-extrabold uppercase tracking-widest text-[#201B1C] dark:text-[#F8F8F8]">
            KINETIC TECH HIGHWAY
          </span>
          <span className="hidden sm:inline text-[#6E6665] dark:text-[#A0A0A8]">•</span>
          <span className="hidden sm:inline font-semibold text-[#6E6665] dark:text-[#A0A0A8] tracking-wider uppercase">
            DUAL-LANE KINETIC STREAM
          </span>
        </div>

        {/* Center: Live Hover Inspection Readout */}
        <div className="hidden md:flex items-center gap-2 text-[#6E6665] dark:text-[#A0A0A8]">
          {hoveredTech ? (
            <span className="text-[#C92336] dark:text-[#E8DCC6] font-bold tracking-wider animate-pulse">
              [INSPECTING]: {hoveredTech.toUpperCase()} // ACTIVE PROTOCOL
            </span>
          ) : (
            <span className="tracking-wider">
              LANE 1: EASTBOUND (L→R) // LANE 2: WESTBOUND (R←L)
            </span>
          )}
        </div>

        {/* Right: Technical Node Status */}
        <div className="flex items-center gap-1.5 font-bold text-[#C92336] dark:text-[#E8DCC6] tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C92336] dark:bg-[#D72638]" />
          <span>24 ILLUMINATED MODULES</span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. DUAL-LANE KINETIC HIGHWAY                             */}
      {/* ======================================================== */}
      <div className="relative w-full flex-1 flex flex-col justify-center gap-1.5 sm:gap-2 overflow-hidden py-0.5">
        
        {/* ====================================================== */}
        {/* LANE 1: LEFT TO RIGHT (Eastbound)                      */}
        {/* ====================================================== */}
        <div className="highway-lane-container relative w-full overflow-hidden flex items-center py-0.5">
          {/* Subtle Track Rail Guide */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#DED6CE]/40 dark:via-[#2A2A34]/60 to-transparent pointer-events-none" />

          <div className={`highway-track-l2r ${!isInView ? 'highway-paused' : ''} gap-2.5 sm:gap-3 px-3`}>
            {lane1Items.map((item, idx) => {
              const Icon = item.icon;
              const isHovered = hoveredTech === item.name;
              return (
                <div
                  key={`lane1-${item.name}-${idx}`}
                  onMouseEnter={() => setHoveredTech(item.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                  className={`group/module relative flex items-center gap-2 h-8 sm:h-9 px-3 sm:px-3.5 futuristic-beveled-module border transition-all duration-200 cursor-pointer shrink-0 select-none ${
                    isHovered
                      ? 'bg-white dark:bg-[#1E1E24] border-[#C92336] dark:border-[#D72638] shadow-md shadow-[#C92336]/20 dark:shadow-[#D72638]/30 scale-[1.04] z-30'
                      : 'bg-white/90 dark:bg-[#16161B]/95 hover:bg-white dark:hover:bg-[#1E1E24] border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] shadow-2xs'
                  }`}
                  style={{
                    boxShadow: isHovered 
                      ? '0 0 14px rgba(215, 38, 56, 0.28)' 
                      : 'none'
                  }}
                >
                  {/* Left Technical Corner Accent */}
                  <span className={`w-1 h-3 rounded-full transition-colors ${
                    isHovered 
                      ? 'bg-[#C92336] dark:bg-[#D72638]' 
                      : 'bg-[#C92336]/60 dark:bg-[#D72638]/60 group-hover/module:bg-[#C92336] dark:group-hover/module:bg-[#D72638]'
                  }`} />

                  {/* Icon */}
                  <Icon className={`w-3.5 h-3.5 transition-colors ${
                    isHovered 
                      ? 'text-[#C92336] dark:text-[#D72638]' 
                      : 'text-[#6E6665] dark:text-[#A0A0A8] group-hover/module:text-[#201B1C] dark:group-hover/module:text-[#F8F8F8]'
                  }`} />

                  {/* Technology Name */}
                  <span className="text-[11px] sm:text-xs font-mono font-bold tracking-tight text-[#201B1C] dark:text-[#F8F8F8] whitespace-nowrap">
                    {item.name}
                  </span>

                  {/* Micro Category Tag */}
                  <span className="text-[8.5px] font-mono px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 text-[#8E8685] dark:text-[#A0A0A8] border border-black/5 dark:border-white/5 uppercase font-semibold">
                    {item.category}
                  </span>

                  {/* Directional Velocity Ticks (L->R) */}
                  <ArrowRight className="w-2.5 h-2.5 text-[#C92336]/40 dark:text-[#D72638]/40 group-hover/module:text-[#C92336] dark:group-hover/module:text-[#D72638] transition-colors" />
                </div>
              );
            })}
          </div>
        </div>

        {/* ====================================================== */}
        {/* CENTER ILLUMINATED TECH RAIL SYSTEM                    */}
        {/* ====================================================== */}
        <div className="relative w-full h-[18px] sm:h-[20px] flex items-center justify-between px-4 sm:px-8 pointer-events-none">
          {/* Main Continuous Center Laser Rail */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] bg-gradient-to-r from-transparent via-[#C92336]/60 dark:via-[#D72638]/70 to-transparent" />

          {/* Secondary Circuit Line */}
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-[1px] border-t border-dashed border-[#C92336]/30 dark:border-[#D72638]/40" />

          {/* Traveling Energy Pulse Beacon (L to R along center rail) */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#C92336] dark:via-[#D72638] to-transparent shadow-[0_0_8px_#D72638]"
            style={{
              animation: 'railPulseLight 6s linear infinite'
            }}
          />

          {/* Traveling Energy Pulse Beacon (R to L along center rail) */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#7E1C2A] dark:via-[#8B1E2D] to-transparent shadow-[0_0_8px_#8B1E2D]"
            style={{
              animation: 'railPulseLightReverse 7.5s linear infinite'
            }}
          />

          {/* Left Technical Track Anchor */}
          <div className="relative z-10 hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#F5F2ED] dark:bg-[#0B0B0E] border border-[#DED6CE] dark:border-[#2A2A34] text-[9px] font-mono text-[#6E6665] dark:text-[#A0A0A8]">
            <span className="w-1 h-1 rounded-full bg-[#C92336] dark:bg-[#D72638]" />
            <span>TRACK 01 // EAST</span>
            <ArrowRight className="w-2.5 h-2.5 text-[#C92336] dark:text-[#D72638]" />
          </div>

          {/* Center Synchronization Node */}
          <div className="relative z-10 flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#F5F2ED] dark:bg-[#0B0B0E] border border-[#C92336]/30 dark:border-[#D72638]/40 shadow-xs text-[9px] font-mono font-bold text-[#C92336] dark:text-[#E8DCC6]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C92336] dark:bg-[#D72638] animate-ping" />
            <span>KINETIC FLOW SYNCHRONIZED</span>
          </div>

          {/* Right Technical Track Anchor */}
          <div className="relative z-10 hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#F5F2ED] dark:bg-[#0B0B0E] border border-[#DED6CE] dark:border-[#2A2A34] text-[9px] font-mono text-[#6E6665] dark:text-[#A0A0A8]">
            <ArrowLeft className="w-2.5 h-2.5 text-[#7E1C2A] dark:text-[#8B1E2D]" />
            <span>TRACK 02 // WEST</span>
            <span className="w-1 h-1 rounded-full bg-[#7E1C2A] dark:bg-[#8B1E2D]" />
          </div>
        </div>

        {/* ====================================================== */}
        {/* LANE 2: RIGHT TO LEFT (Westbound)                      */}
        {/* ====================================================== */}
        <div className="highway-lane-container relative w-full overflow-hidden flex items-center py-0.5">
          {/* Subtle Track Rail Guide */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#DED6CE]/40 dark:via-[#2A2A34]/60 to-transparent pointer-events-none" />

          <div className={`highway-track-r2l ${!isInView ? 'highway-paused' : ''} gap-2.5 sm:gap-3 px-3`}>
            {lane2Items.map((item, idx) => {
              const Icon = item.icon;
              const isHovered = hoveredTech === item.name;
              return (
                <div
                  key={`lane2-${item.name}-${idx}`}
                  onMouseEnter={() => setHoveredTech(item.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                  className={`group/module relative flex items-center gap-2 h-8 sm:h-9 px-3 sm:px-3.5 futuristic-beveled-module border transition-all duration-200 cursor-pointer shrink-0 select-none ${
                    isHovered
                      ? 'bg-white dark:bg-[#1E1E24] border-[#C92336] dark:border-[#D72638] shadow-md shadow-[#C92336]/20 dark:shadow-[#D72638]/30 scale-[1.04] z-30'
                      : 'bg-white/90 dark:bg-[#16161B]/95 hover:bg-white dark:hover:bg-[#1E1E24] border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] shadow-2xs'
                  }`}
                  style={{
                    boxShadow: isHovered 
                      ? '0 0 14px rgba(215, 38, 56, 0.28)' 
                      : 'none'
                  }}
                >
                  {/* Left Technical Corner Accent */}
                  <span className={`w-1 h-3 rounded-full transition-colors ${
                    isHovered 
                      ? 'bg-[#C92336] dark:bg-[#D72638]' 
                      : 'bg-[#7E1C2A]/70 dark:bg-[#8B1E2D]/70 group-hover/module:bg-[#C92336] dark:group-hover/module:bg-[#D72638]'
                  }`} />

                  {/* Directional Velocity Ticks (R<-L) */}
                  <ArrowLeft className="w-2.5 h-2.5 text-[#7E1C2A]/40 dark:text-[#8B1E2D]/40 group-hover/module:text-[#C92336] dark:group-hover/module:text-[#D72638] transition-colors" />

                  {/* Icon */}
                  <Icon className={`w-3.5 h-3.5 transition-colors ${
                    isHovered 
                      ? 'text-[#C92336] dark:text-[#D72638]' 
                      : 'text-[#6E6665] dark:text-[#A0A0A8] group-hover/module:text-[#201B1C] dark:group-hover/module:text-[#F8F8F8]'
                  }`} />

                  {/* Technology Name */}
                  <span className="text-[11px] sm:text-xs font-mono font-bold tracking-tight text-[#201B1C] dark:text-[#F8F8F8] whitespace-nowrap">
                    {item.name}
                  </span>

                  {/* Micro Category Tag */}
                  <span className="text-[8.5px] font-mono px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 text-[#8E8685] dark:text-[#A0A0A8] border border-black/5 dark:border-white/5 uppercase font-semibold">
                    {item.category}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 3. BOTTOM TELEMETRY FOOTER                               */}
      {/* ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full shrink-0 relative z-10 flex items-center justify-between text-[9px] font-mono text-[#8E8685] dark:text-[#737380] leading-none pt-0.5">
        <div className="flex items-center gap-3">
          <span>HIGHWAY: CONTINUOUS 60FPS GPU</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">VELOCITY: CONSTANT SEAMLESS</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">HOVER TO PAUSE & INSPECT</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#C92336] dark:text-[#D72638] font-bold">
          <span className="w-1 h-1 rounded-full bg-[#C92336] dark:bg-[#D72638] animate-ping" />
          <span>SYSTEMS OPERATIONAL</span>
        </div>
      </div>

    </section>
  );
}
