import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, MapPin, ExternalLink, Code2, CheckCircle2, 
  Gamepad2, Award, Download, Eye, X, ZoomIn, ZoomOut, RotateCcw, 
  ChevronDown, ChevronUp, Sparkles, ShieldCheck, 
  Radio, Cpu, Hexagon, Layers, Clock, Train
} from 'lucide-react';
import { experienceData, certificatesData } from '../data/portfolioData';

/**
 * Precision Futuristic Train Component
 * Aerodynamic mechanical maglev transit capsule with illuminated nose-lamp,
 * metallic hull detailing, and maglev track runners.
 */
function FuturisticMaglevTrain({ isDark, isPaused, onClick }) {
  const hullBg = isDark ? '#1E1E24' : '#FFFFFF';
  const hullBorder = isDark ? '#D72638' : '#C92336';
  const headlightColor = isDark ? '#D72638' : '#C92336';
  const windowColor = isDark ? '#E8DCC6' : '#7E1C2A';

  return (
    <motion.div 
      className="relative flex items-center select-none cursor-pointer group"
      onClick={onClick}
      animate={isPaused ? { y: 0 } : { y: [0, -2, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      title="Click train to open station dossier"
    >
      {/* Front Nose Projector Beam */}
      <div 
        className="absolute -right-8 top-1/2 -translate-y-1/2 w-9 h-4 pointer-events-none transition-opacity"
        style={{
          background: `radial-gradient(ellipse at left, ${headlightColor} 0%, transparent 80%)`,
          opacity: isPaused ? 0.95 : 0.75
        }}
      />

      {/* Train Hull */}
      <div 
        className="relative h-8 px-3.5 flex items-center gap-1.5 rounded-l-md rounded-r-2xl border shadow-md transition-transform group-hover:scale-105"
        style={{
          backgroundColor: hullBg,
          borderColor: hullBorder,
          boxShadow: `0 3px 12px ${isDark ? 'rgba(215, 38, 56, 0.4)' : 'rgba(201, 35, 54, 0.3)'}`
        }}
      >
        {/* Rear Engine Thruster */}
        <div 
          className="w-1.5 h-3.5 rounded-l-xs"
          style={{ backgroundColor: isDark ? '#8B1E2D' : '#7E1C2A' }}
        />

        {/* Train ID Tag */}
        <span 
          className="text-[9px] font-mono font-extrabold tracking-wider uppercase mr-1"
          style={{ color: isDark ? '#E8DCC6' : '#201B1C' }}
        >
          EXP-01
        </span>

        {/* Cabin Window Slits */}
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((w) => (
            <div 
              key={w} 
              className="w-2.5 h-1.5 rounded-xs"
              style={{ backgroundColor: windowColor, opacity: 0.9 }}
            />
          ))}
        </div>

        {/* Cockpit Window */}
        <div 
          className="w-3.5 h-2 rounded-r-md ml-0.5"
          style={{ backgroundColor: headlightColor }}
        />

        {/* Headlight Node */}
        <div 
          className="w-1.5 h-1.5 rounded-full shadow-sm animate-pulse"
          style={{ backgroundColor: headlightColor }}
        />
      </div>

      {/* Maglev Track Runner (Undercarriage) */}
      <div 
        className="absolute -bottom-1 left-2 right-2 h-0.5 rounded-full"
        style={{ backgroundColor: isDark ? '#D72638' : '#C92336' }}
      />
    </motion.div>
  );
}

export default function ExperienceSection({ onSelectCertificate, theme: propTheme }) {
  // Theme Detection: detects class 'dark' on html element
  const [isDark, setIsDark] = useState(() => {
    if (propTheme) return propTheme === 'dark';
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  useEffect(() => {
    if (propTheme) {
      setIsDark(propTheme === 'dark');
      return;
    }
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [propTheme]);

  // Floating Window / Modal Open State (Hidden initially by default)
  const [isDossierOpen, setIsDossierOpen] = useState(false);

  // Accordion State: only one panel expanded at a time; all 3 COLLAPSED initially (null)
  const [expandedAccordion, setExpandedAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setExpandedAccordion((prev) => (prev === id ? null : id));
  };

  const exp = experienceData[0] || {};
  const project = exp.project || {
    name: "Loop of Legends",
    tagline: "Web-Based RPG Gaming Project",
    description: "A web-based RPG gaming project developed during the 12-week Web Development Training Internship at CSISM Technologies.",
    technologies: ["JavaScript", "HTML5 Canvas", "CSS3", "LocalStorage"],
    githubUrl: "https://github.com/prathaaa8806/loop-of-legends"
  };

  const certificate = exp.certificate || {
    title: "Web Development Internship Certificate",
    issuer: "CSISM Technologies",
    referenceNumber: "Ref: Int/100/2025",
    date: "1st September 2025",
    previewImage: "/certificates/csism-internship-certificate.jpg",
    pdfUrl: "/certificates/CSISM_Technologies_Internship_Certificate.pdf",
    downloadFilename: "CSISM_Technologies_Internship_Certificate.pdf"
  };

  // Open the floating window when train or Station 01 is clicked
  const handleOpenDossier = () => {
    setIsDossierOpen(true);
    setExpandedAccordion(null); // Keep all accordions collapsed initially
  };

  // Close floating window: resumes train animation
  const handleCloseDossier = () => {
    setIsDossierOpen(false);
    setExpandedAccordion(null);
  };

  // ESC Key support for closing floating window
  useEffect(() => {
    if (!isDossierOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDossierOpen(false);
        setExpandedAccordion(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDossierOpen]);

  // Exact theme palette tokens
  const primaryRed = isDark ? '#D72638' : '#C92336';
  const deepCrimson = isDark ? '#8B1E2D' : '#7E1C2A';
  const cardBg = isDark ? '#1E1E24' : '#FFFFFF';
  const surfaceBg = isDark ? '#16161B' : '#ECE7E0';
  const borderColor = isDark ? '#D72638' : '#C92336';
  const subtleBorder = isDark ? '#2A2A34' : '#DED6CE';
  const primaryText = isDark ? '#F8F8F8' : '#201B1C';
  const secondaryText = isDark ? '#A0A0A8' : '#6E6665';
  const beigeAccent = isDark ? '#E8DCC6' : '#D8C7AD';

  return (
    <section 
      id="experience" 
      className="relative pt-6 pb-12 sm:pt-8 sm:pb-16 scroll-mt-20 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-5 sm:mb-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECE7E0] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#D72638]/40 text-[#7E1C2A] dark:text-[#E8DCC6] font-mono text-xs font-bold mb-2 shadow-sm">
            <Radio className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638] animate-pulse" />
            <span>05 // TRANSIT CORRIDOR: EXPERIENCE ROUTE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-display text-[#201B1C] dark:text-[#F8F8F8]">
            WHERE I GAINED EXPERIENCE
          </h2>
          <p className="mt-1 text-sm sm:text-base text-[#6E6665] dark:text-[#A0A0A8] max-w-2xl font-medium">
            Interactive transit route detailing confirmed industry internships, technical training stations, and software deliverables.
          </p>
        </div>

        {/* ==================================================== */}
        {/* MAIN VISUAL: FUTURISTIC RAILWAY ROUTE-MAP            */}
        {/* Only the route, stations & train visible initially  */}
        {/* ==================================================== */}
        <div 
          className="relative rounded-3xl backdrop-blur-2xl border shadow-lg transition-colors duration-300 overflow-hidden"
          style={{
            backgroundColor: isDark ? 'rgba(22, 22, 27, 0.94)' : 'rgba(255, 255, 255, 0.96)',
            borderColor: borderColor,
            boxShadow: isDark 
              ? '0 16px 48px rgba(0, 0, 0, 0.6), 0 0 20px rgba(215, 38, 56, 0.2)' 
              : '0 12px 36px rgba(0, 0, 0, 0.08), 0 0 16px rgba(201, 35, 54, 0.12)'
          }}
        >
          {/* Top Route Rail Bus Bar */}
          <div 
            className="h-[3px] w-full"
            style={{
              background: `linear-gradient(90deg, ${deepCrimson} 0%, ${primaryRed} 50%, ${deepCrimson} 100%)`
            }}
          />

          {/* Precision HUD Corner Ticks */}
          <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 pointer-events-none" style={{ borderColor: primaryRed }} />
          <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 pointer-events-none" style={{ borderColor: primaryRed }} />
          <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 pointer-events-none" style={{ borderColor: primaryRed }} />
          <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 pointer-events-none" style={{ borderColor: primaryRed }} />

          {/* Route Telemetry Bar */}
          <div 
            className="px-5 sm:px-7 py-3 border-b flex flex-wrap items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono"
            style={{ borderColor: subtleBorder }}
          >
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-widest flex items-center gap-1.5" style={{ color: primaryRed }}>
                <Train className="w-3.5 h-3.5" />
                <span>EXPERIENCE TRANSIT LINE // SECTOR 01</span>
              </span>
              <span style={{ color: secondaryText }}>•</span>
              <span style={{ color: secondaryText }}>TRACK ID: TR-2025</span>
            </div>

            <div 
              className="flex items-center gap-2 px-3 py-1 rounded-full border cursor-pointer hover:scale-102 transition-transform"
              onClick={handleOpenDossier}
              style={{
                backgroundColor: surfaceBg,
                borderColor: primaryRed,
                color: primaryText
              }}
            >
              <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: primaryRed }} />
              <span className="font-bold text-[10px] sm:text-[11px]">
                CLICK TRAIN TO OPEN DOSSIER
              </span>
            </div>
          </div>

          {/* Railway Canvas Section */}
          <div className="p-6 sm:p-10 relative">
            <div className="relative w-full h-36 sm:h-44 flex items-center justify-center">
              
              {/* SVG Rails and Sleepers */}
              <svg className="w-full h-full absolute inset-0 overflow-visible" preserveAspectRatio="none">
                {/* Track Bed Base Line */}
                <line 
                  x1="4%" y1="50%" x2="96%" y2="50%" 
                  stroke={subtleBorder} 
                  strokeWidth="8" 
                  strokeLinecap="round" 
                />

                {/* Dual Steel Rails */}
                <line 
                  x1="4%" y1="46%" x2="96%" y2="46%" 
                  stroke={isDark ? '#2A2A34' : '#DED6CE'} 
                  strokeWidth="2" 
                />
                <line 
                  x1="4%" y1="54%" x2="96%" y2="54%" 
                  stroke={isDark ? '#2A2A34' : '#DED6CE'} 
                  strokeWidth="2" 
                />

                {/* Mechanical Cross-Ties (Railway Sleepers) */}
                {Array.from({ length: 34 }).map((_, i) => {
                  const pos = 4.5 + i * 2.75;
                  return (
                    <line 
                      key={i} 
                      x1={`${pos}%`} y1="42%" 
                      x2={`${pos}%`} y2="58%" 
                      stroke={isDark ? '#1E1E24' : '#ECE7E0'} 
                      strokeWidth="2.5" 
                    />
                  );
                })}

                {/* Active Illuminated Maglev Rail Beam (Origin to Station 1) */}
                <motion.line 
                  x1="8%" y1="50%" x2="50%" y2="50%" 
                  stroke={primaryRed} 
                  strokeWidth="3.5" 
                  strokeLinecap="round"
                  animate={{ opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Signal Conduits (Forward Route to Station 2) */}
                <line 
                  x1="50%" y1="50%" x2="92%" y2="50%" 
                  stroke={primaryRed} 
                  strokeWidth="1.5" 
                  strokeDasharray="4 6"
                  opacity="0.45"
                />
              </svg>

              {/* STATION 00: ORIGIN / ACADEMIC FOUNDATION */}
              <div className="absolute left-[8%] -translate-x-1/2 flex flex-col items-center z-10">
                <div 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center shadow-sm"
                  style={{
                    backgroundColor: cardBg,
                    borderColor: subtleBorder
                  }}
                >
                  <div 
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: secondaryText }}
                  />
                </div>
                <div className="text-center mt-2.5">
                  <span className="block text-[9px] font-mono font-bold uppercase tracking-wider" style={{ color: secondaryText }}>
                    STATION 00
                  </span>
                  <span className="block text-[11px] font-extrabold whitespace-nowrap" style={{ color: primaryText }}>
                    FOUNDATION
                  </span>
                </div>
              </div>

              {/* STATION 01: CSISM TECHNOLOGIES (Active Internship Station) */}
              <div 
                className="absolute left-[50%] -translate-x-1/2 flex flex-col items-center z-10 cursor-pointer group"
                onClick={handleOpenDossier}
                title="Click station to access CSISM Technologies details"
              >
                {/* Outer Mechanical Reactor Ring */}
                <div className="relative flex items-center justify-center">
                  <motion.div 
                    className="absolute -inset-3 rounded-full border border-dashed pointer-events-none"
                    style={{ borderColor: primaryRed }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                  />
                  <div 
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all shadow-md group-hover:scale-110"
                    style={{
                      backgroundColor: cardBg,
                      borderColor: primaryRed,
                      boxShadow: `0 0 18px ${primaryRed}45`
                    }}
                  >
                    <div 
                      className="w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-inner"
                      style={{ backgroundColor: primaryRed }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                    </div>
                  </div>
                </div>

                <div className="text-center mt-3">
                  <span 
                    className="inline-block px-2 py-0.5 rounded text-[8px] sm:text-[9px] font-mono font-bold uppercase tracking-wider mb-0.5 shadow-sm"
                    style={{ backgroundColor: isDark ? '#8B1E2D' : '#7E1C2A', color: '#FFFFFF' }}
                  >
                    CONFIRMED STATION
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold whitespace-nowrap group-hover:underline" style={{ color: primaryText }}>
                    CSISM TECHNOLOGIES
                  </span>
                  <span className="block text-[10px] font-mono font-semibold" style={{ color: secondaryText }}>
                    Virar, Maharashtra
                  </span>
                </div>
              </div>

              {/* STATION 02: FUTURE TRAJECTORY / PRODUCTION FRONTIER */}
              <div className="absolute left-[92%] -translate-x-1/2 flex flex-col items-center z-10">
                <div 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-dashed flex items-center justify-center shadow-sm"
                  style={{
                    backgroundColor: cardBg,
                    borderColor: subtleBorder
                  }}
                >
                  <div 
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: subtleBorder }}
                  />
                </div>
                <div className="text-center mt-2.5">
                  <span className="block text-[9px] font-mono font-bold uppercase tracking-wider" style={{ color: secondaryText }}>
                    NEXT TERMINAL
                  </span>
                  <span className="block text-[11px] font-extrabold whitespace-nowrap" style={{ color: primaryText }}>
                    AI/ML FRONTIER
                  </span>
                </div>
              </div>

              {/* THE MOVING MECHANICAL MAGLEV TRAIN (Docked at Station 01) */}
              <div 
                className="absolute z-20"
                style={{
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  top: '50%'
                }}
              >
                {/* Floating Interactive Callout Badge */}
                <motion.div
                  className="absolute -top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold whitespace-nowrap border shadow-lg flex items-center gap-1.5 cursor-pointer"
                  onClick={handleOpenDossier}
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    backgroundColor: isDark ? '#16161B' : '#FFFFFF',
                    borderColor: primaryRed,
                    color: primaryRed,
                    boxShadow: `0 4px 14px ${isDark ? 'rgba(215, 38, 56, 0.35)' : 'rgba(201, 35, 54, 0.25)'}`
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: primaryRed }} />
                  <span>CLICK TRAIN FOR DETAILS</span>
                </motion.div>

                {/* Train Component */}
                <FuturisticMaglevTrain 
                  isDark={isDark} 
                  isPaused={isDossierOpen} 
                  onClick={handleOpenDossier}
                />
              </div>

            </div>
          </div>

          {/* Bottom Railway Status Footer */}
          <div 
            className="px-5 sm:px-7 py-2.5 border-t flex items-center justify-between text-[10px] font-mono"
            style={{ borderColor: subtleBorder, backgroundColor: surfaceBg }}
          >
            <span style={{ color: secondaryText }}>
              SECTOR: 01 // STATION: CSISM TECHNOLOGIES
            </span>
            <button
              type="button"
              onClick={handleOpenDossier}
              className="font-bold underline hover:opacity-80 transition-opacity"
              style={{ color: primaryRed }}
            >
              ACCESS EXPERIENCE DOSSIER →
            </button>
          </div>

        </div>

      </div>

      {/* ==================================================== */}
      {/* FLOATING HOLOGRAPHIC EXPERIENCE WINDOW (MODAL OVERLAY)*/}
      {/* Positioned strictly BELOW fixed navbar (pt-[76px])   */}
      {/* Compact layout with 3 interactive accordions         */}
      {/* ==================================================== */}
      <AnimatePresence>
        {isDossierOpen && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 pt-[76px] sm:pt-[84px] pb-4 overflow-y-auto"
          >
            {/* Backdrop: Clicking outside closes window */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseDossier}
              className="fixed inset-0 backdrop-blur-md transition-opacity"
              style={{ backgroundColor: 'rgba(11, 11, 14, 0.88)' }}
            />

            {/* Floating Holographic Window Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative w-full max-w-3xl max-h-[calc(100vh-6.5rem)] sm:max-h-[calc(100vh-7.5rem)] flex flex-col rounded-2xl sm:rounded-3xl z-10 overflow-hidden shadow-2xl border"
              style={{
                backgroundColor: cardBg,
                borderColor: borderColor,
                boxShadow: isDark 
                  ? '0 24px 60px rgba(0, 0, 0, 0.85), 0 0 20px rgba(215, 38, 56, 0.35)' 
                  : '0 20px 50px rgba(0, 0, 0, 0.15), 0 0 16px rgba(201, 35, 54, 0.2)'
              }}
            >
              {/* Window Header */}
              <div 
                className="flex items-center justify-between px-4 sm:px-6 py-3 border-b shrink-0"
                style={{
                  backgroundColor: surfaceBg,
                  borderColor: subtleBorder
                }}
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div 
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm"
                    style={{ backgroundColor: primaryRed }}
                  >
                    <Train className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono">
                      <span className="font-bold uppercase tracking-wider" style={{ color: primaryRed }}>
                        STATION 01 // DOSSIER
                      </span>
                      <span style={{ color: secondaryText }}>•</span>
                      <span style={{ color: secondaryText }}>
                        CSISM Technologies
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold truncate" style={{ color: primaryText }}>
                      Web Development Training Internship
                    </h3>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={handleCloseDossier}
                  className="p-1.5 rounded-lg border transition-all hover:scale-105"
                  style={{
                    backgroundColor: cardBg,
                    borderColor: subtleBorder,
                    color: secondaryText
                  }}
                  aria-label="Close dossier"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Window Body (Compact & Scrollable when needed) */}
              <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
                
                {/* 1. Primary Internship Identity & Telemetry */}
                <div 
                  className="p-3.5 sm:p-4 rounded-xl border space-y-3"
                  style={{
                    backgroundColor: surfaceBg,
                    borderColor: subtleBorder
                  }}
                >
                  {/* Organization & Role */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xl sm:text-2xl font-extrabold tracking-tight" style={{ color: primaryText }}>
                        {exp.company || "CSISM TECHNOLOGIES"}
                      </h4>
                      <div className="text-xs sm:text-sm font-bold font-mono" style={{ color: primaryRed }}>
                        {exp.role || "Web Development Training Internship"}
                      </div>
                    </div>

                    <div 
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold self-start sm:self-auto border"
                      style={{
                        backgroundColor: cardBg,
                        borderColor: primaryRed,
                        color: primaryRed
                      }}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>COMPLETED TERM</span>
                    </div>
                  </div>

                  {/* Telemetry Triad: Duration, Period, Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                    <div 
                      className="p-2.5 rounded-lg border flex items-center gap-2"
                      style={{ backgroundColor: cardBg, borderColor: subtleBorder }}
                    >
                      <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: primaryRed }} />
                      <div>
                        <div className="text-[9px] uppercase tracking-wider font-bold" style={{ color: secondaryText }}>Duration</div>
                        <div className="font-extrabold" style={{ color: primaryText }}>12 WEEKS</div>
                      </div>
                    </div>

                    <div 
                      className="p-2.5 rounded-lg border flex items-center gap-2"
                      style={{ backgroundColor: cardBg, borderColor: subtleBorder }}
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: primaryRed }} />
                      <div>
                        <div className="text-[9px] uppercase tracking-wider font-bold" style={{ color: secondaryText }}>Period</div>
                        <div className="font-bold text-[11px]" style={{ color: primaryText }}>02 JUNE – 02 SEPT 2025</div>
                      </div>
                    </div>

                    <div 
                      className="p-2.5 rounded-lg border flex items-center gap-2"
                      style={{ backgroundColor: cardBg, borderColor: subtleBorder }}
                    >
                      <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: primaryRed }} />
                      <div>
                        <div className="text-[9px] uppercase tracking-wider font-bold" style={{ color: secondaryText }}>Location</div>
                        <div className="font-bold text-[11px]" style={{ color: primaryText }}>VIRAR, MAHARASHTRA</div>
                      </div>
                    </div>
                  </div>

                  {/* Technologies Chips */}
                  <div 
                    className="pt-2 border-t flex flex-wrap items-center gap-1.5 text-xs font-mono"
                    style={{ borderColor: subtleBorder }}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider mr-1 flex items-center gap-1" style={{ color: secondaryText }}>
                      <Code2 className="w-3 h-3" style={{ color: primaryRed }} />
                      <span>Stack:</span>
                    </span>
                    {(exp.technologies || ["HTML", "CSS", "JavaScript", "SQL", "PHP"]).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono font-bold border"
                        style={{
                          backgroundColor: cardBg,
                          borderColor: isDark ? '#D72638' : '#C92336',
                          color: primaryText
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 2. Three Interactive Content Accordions (Only 1 open at a time; all 3 collapsed initially) */}
                <div className="space-y-2">
                  
                  {/* ACCORDION 01: TRAINING & LEARNING */}
                  <div 
                    className="rounded-xl border transition-all overflow-hidden"
                    style={{
                      backgroundColor: surfaceBg,
                      borderColor: expandedAccordion === 'training' ? primaryRed : subtleBorder
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion('training')}
                      className="w-full flex items-center justify-between p-3 text-left transition-colors"
                      aria-expanded={expandedAccordion === 'training'}
                    >
                      <div className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 shrink-0" style={{ color: primaryRed }} />
                        <span className="text-xs font-mono font-bold tracking-wider" style={{ color: primaryText }}>
                          01. TRAINING & LEARNING
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5" style={{ color: secondaryText }}>
                        <span className="text-[10px] font-mono font-bold">
                          {expandedAccordion === 'training' ? "COLLAPSE" : "EXPAND"}
                        </span>
                        <motion.div
                          animate={{ rotate: expandedAccordion === 'training' ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </button>

                    <AnimatePresence>
                      {expandedAccordion === 'training' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="p-3 pt-0 border-t space-y-1.5" style={{ borderColor: subtleBorder }}>
                            {[
                              "HTML, CSS, JavaScript, SQL and PHP fundamentals.",
                              "Practical web development training.",
                              "Responsive interface development.",
                              "JavaScript interactions and functionality.",
                              "PHP and SQL fundamentals for backend logic and database operations.",
                              "Project-based learning, debugging and collaborative problem solving."
                            ].map((point, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-2 p-2 rounded-lg border text-[11px] font-medium leading-relaxed"
                                style={{
                                  backgroundColor: cardBg,
                                  borderColor: subtleBorder,
                                  color: primaryText
                                }}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: primaryRed }} />
                                <span>{point}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* ACCORDION 02: LOOP OF LEGENDS */}
                  <div 
                    className="rounded-xl border transition-all overflow-hidden"
                    style={{
                      backgroundColor: surfaceBg,
                      borderColor: expandedAccordion === 'project' ? primaryRed : subtleBorder
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion('project')}
                      className="w-full flex items-center justify-between p-3 text-left transition-colors"
                      aria-expanded={expandedAccordion === 'project'}
                    >
                      <div className="flex items-center gap-2">
                        <Gamepad2 className="w-4 h-4 shrink-0" style={{ color: primaryRed }} />
                        <span className="text-xs font-mono font-bold tracking-wider" style={{ color: primaryText }}>
                          02. LOOP OF LEGENDS (PROJECT)
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5" style={{ color: secondaryText }}>
                        <span className="text-[10px] font-mono font-bold">
                          {expandedAccordion === 'project' ? "COLLAPSE" : "EXPAND"}
                        </span>
                        <motion.div
                          animate={{ rotate: expandedAccordion === 'project' ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </button>

                    <AnimatePresence>
                      {expandedAccordion === 'project' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="p-3 pt-0 border-t space-y-2.5" style={{ borderColor: subtleBorder }}>
                            <div className="flex items-center gap-2 pt-1">
                              <span 
                                className="px-2 py-0.5 rounded text-[10px] font-mono font-bold"
                                style={{ backgroundColor: isDark ? '#8B1E2D' : '#7E1C2A', color: '#FFFFFF' }}
                              >
                                Internship Project
                              </span>
                              <span className="text-xs font-mono font-bold" style={{ color: primaryText }}>
                                {project.name || "Loop of Legends"}
                              </span>
                            </div>

                            <p className="text-[11px] leading-relaxed" style={{ color: secondaryText }}>
                              {project.description || "A web-based RPG gaming project developed during the 12-week Web Development Training Internship at CSISM Technologies."}
                            </p>

                            <div className="flex flex-wrap items-center gap-1">
                              {(project.technologies || ["JavaScript", "HTML5 Canvas", "CSS3", "LocalStorage"]).map((tech, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold border"
                                  style={{
                                    backgroundColor: cardBg,
                                    borderColor: subtleBorder,
                                    color: primaryText
                                  }}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="pt-2 border-t" style={{ borderColor: subtleBorder }}>
                              <a
                                href={project.githubUrl || "https://github.com/prathaaa8806/loop-of-legends"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-mono font-bold shadow-sm transition-all hover:scale-102"
                                style={{ backgroundColor: primaryRed }}
                              >
                                <span>View on GitHub</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* ACCORDION 03: INTERNSHIP CERTIFICATE */}
                  <div 
                    className="rounded-xl border transition-all overflow-hidden"
                    style={{
                      backgroundColor: surfaceBg,
                      borderColor: expandedAccordion === 'certificate' ? primaryRed : subtleBorder
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion('certificate')}
                      className="w-full flex items-center justify-between p-3 text-left transition-colors"
                      aria-expanded={expandedAccordion === 'certificate'}
                    >
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 shrink-0" style={{ color: primaryRed }} />
                        <span className="text-xs font-mono font-bold tracking-wider" style={{ color: primaryText }}>
                          03. INTERNSHIP CERTIFICATE
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5" style={{ color: secondaryText }}>
                        <span className="text-[10px] font-mono font-bold">
                          {expandedAccordion === 'certificate' ? "COLLAPSE" : "EXPAND"}
                        </span>
                        <motion.div
                          animate={{ rotate: expandedAccordion === 'certificate' ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </button>

                    <AnimatePresence>
                      {expandedAccordion === 'certificate' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="p-3 pt-0 border-t space-y-3" style={{ borderColor: subtleBorder }}>
                            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                              {/* Thumbnail preview */}
                              <div 
                                className="relative w-full sm:w-36 h-24 rounded-lg overflow-hidden border shrink-0 flex items-center justify-center p-1"
                                style={{
                                  backgroundColor: cardBg,
                                  borderColor: subtleBorder
                                }}
                              >
                                <img
                                  src={certificate.previewImage || "/certificates/csism-internship-certificate.jpg"}
                                  alt={certificate.title}
                                  className="w-full h-full object-contain"
                                />
                              </div>

                              <div className="flex-1 space-y-1 w-full text-xs font-mono">
                                <div className="font-extrabold" style={{ color: primaryText }}>
                                  {certificate.title || "Web Development Internship Certificate"}
                                </div>
                                <div style={{ color: secondaryText }}>
                                  Issuer: <strong style={{ color: primaryText }}>{certificate.issuer || "CSISM Technologies"}</strong>
                                </div>
                                <div className="text-[11px]" style={{ color: secondaryText }}>
                                  {certificate.referenceNumber || "Ref: Int/100/2025"} • {certificate.date || "1st September 2025"}
                                </div>

                                {/* Preview & Download Buttons */}
                                <div className="flex flex-wrap items-center gap-2 pt-1.5">
                                  <a
                                    href={certificate.pdfUrl || "/certificates/CSISM_Technologies_Internship_Certificate.pdf"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-mono font-bold shadow-sm transition-all"
                                    style={{
                                      backgroundColor: cardBg,
                                      borderColor: subtleBorder,
                                      color: primaryText
                                    }}
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" style={{ color: primaryRed }} />
                                    <span>Preview PDF</span>
                                  </a>

                                  <a
                                    href={certificate.pdfUrl || "/certificates/CSISM_Technologies_Internship_Certificate.pdf"}
                                    download={certificate.downloadFilename || "CSISM_Technologies_Internship_Certificate.pdf"}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-white text-xs font-mono font-bold shadow-sm transition-all"
                                    style={{ backgroundColor: primaryRed }}
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                    <span>Download PDF</span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

              </div>

              {/* Window Footer */}
              <div 
                className="px-4 sm:px-6 py-2.5 border-t flex items-center justify-between text-[10px] font-mono shrink-0"
                style={{
                  backgroundColor: surfaceBg,
                  borderColor: subtleBorder,
                  color: secondaryText
                }}
              >
                <span>CSISM-2025 // STATUS: ARCHIVED & VERIFIED</span>
                <button
                  type="button"
                  onClick={handleCloseDossier}
                  className="font-bold underline hover:opacity-80"
                  style={{ color: primaryRed }}
                >
                  Close Window (Esc)
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
