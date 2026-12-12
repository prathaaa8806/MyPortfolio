import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Award, RotateCcw, Move3d, Eye, FileText } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import { TrolleySceneEngine } from '../components/TrolleySceneEngine';

export default function CertificatesSection({ onSelectCertificate }) {
  const prefersReducedMotion = useReducedMotion();
  const mountRef = useRef(null);
  const engineRef = useRef(null);

  const [hoveredCert, setHoveredCert] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isDarkMode = () => document.documentElement.classList.contains('dark');

    const engine = new TrolleySceneEngine(container, certificatesData, {
      isReducedMotion: !!prefersReducedMotion,
      isDark: isDarkMode(),
      onHoverCertificate: (cert) => setHoveredCert(cert),
      onSelectCertificate: (cert) => onSelectCertificate(cert),
      onExtractionStateChange: (active) => setIsExtracting(active),
      onWebGLError: () => setWebglFailed(true)
    });
    engineRef.current = engine;

    // Adapt lighting & holographic accents to portfolio theme toggle
    const themeObserver = new MutationObserver(() => {
      engine.setTheme(isDarkMode());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    // Pause rendering when outside viewport
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        engine.setInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    intersectionObserver.observe(container);

    // Responsive camera & canvas resize
    const resizeObserver = new ResizeObserver(() => {
      engine.handleResize();
    });
    resizeObserver.observe(container);

    return () => {
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      engine.dispose();
      engineRef.current = null;
    };
  }, [prefersReducedMotion, onSelectCertificate]);

  const handleResetView = () => {
    engineRef.current?.resetView();
  };

  const statusLabel = isExtracting
    ? 'SELECTION ACTIVE'
    : hoveredCert
      ? 'DOCUMENT INSPECT'
      : 'ARCHIVE READY';

  return (
    <section
      id="certificates"
      className="relative pt-8 pb-16 sm:pt-10 sm:pb-20 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#E8DCC6] font-mono text-xs font-bold mb-2.5 shadow-pantone-sm">
            <Award className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
            <span>06 // CREDENTIALS & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-[#201B1C] dark:text-[#F8F8F8]">
            CREDENTIALS & RECOGNITION
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[#6E6665] dark:text-[#A0A0A8] max-w-2xl font-medium">
            Every certificate represents a milestone in my learning journey, research and professional development.
          </p>
        </div>

        {/* ============================================================ */}
        {/* TRANSPARENT 3D TROLLEY STAGE (NO BOXED BACKGROUND PANEL)     */}
        {/* ============================================================ */}
        {!webglFailed ? (
          <div className="relative w-full">
            {/* Minimal Top HUD Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-wider text-[#6E6665] dark:text-[#A0A0A8]">
                <Move3d className="w-3.5 h-3.5 text-[#8B1E2D] dark:text-[#D8C7AD]" />
                <span>DRAG TO ROTATE • SELECT CERTIFICATE TO OPEN</span>
              </div>

              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-[#1A1314]/85 border border-[#D8C7AD]/70 dark:border-[#D8C7AD]/30 hover:border-[#8B1E2D] dark:hover:border-[#D8C7AD] text-[11px] font-mono font-bold text-[#201B1C] dark:text-[#E8DCC6] hover:text-[#7E1C2A] dark:hover:text-[#F5EFE6] transition-colors cursor-pointer backdrop-blur-sm"
                title="Reset 3D viewing angle"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RESET VIEW</span>
              </button>
            </div>

            {/* 3D WebGL Canvas (Transparent over portfolio background) */}
            <div className="relative w-full h-[380px] sm:h-[450px] lg:h-[510px] touch-pan-y">
              <div
                ref={mountRef}
                className="w-full h-full"
                aria-label="Interactive 3D royal artifact trolley holding verified parchment certificates"
              />

              {/* Floating Hover Certificate Information Label */}
              <AnimatePresence>
                {hoveredCert && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16 }}
                    className="pointer-events-none absolute top-3 inset-x-0 mx-auto w-fit max-w-[92%] z-20 px-4 py-2.5 rounded-2xl bg-[#F5EFE6]/95 dark:bg-[#1A1314]/95 border border-[#D8C7AD] dark:border-[#D8C7AD]/55 shadow-xl backdrop-blur-md flex items-center gap-3"
                  >
                    <span className="px-2 py-0.5 rounded-md bg-[#8B1E2D] dark:bg-[#7E1C2A] text-[#F5EDE0] border border-[#D8C7AD]/40 font-mono text-[10px] font-bold shrink-0">
                      {hoveredCert.badgeNumber}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-extrabold text-[#201B1C] dark:text-[#F5EFE6] truncate">
                        {hoveredCert.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#6E6665] dark:text-[#D8C7AD]/85 truncate">
                        {hoveredCert.category} • Click to extract &amp; view
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Minimal Bottom HUD Micro-Interface */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] font-mono">
              <div className="flex items-center gap-2.5 text-[#6E6665] dark:text-[#A0A0A8]">
                <span className="font-bold tracking-wider uppercase">CREDENTIALS ON BOARD</span>
                <span className="px-2 py-0.5 rounded-md bg-white/80 dark:bg-[#1A1314]/85 border border-[#D8C7AD]/70 dark:border-[#D8C7AD]/30 font-extrabold text-[#7E1C2A] dark:text-[#E8DCC6]">
                  {certificatesData.length}
                </span>
              </div>

              <div className="inline-flex items-center gap-2 text-[#6E6665] dark:text-[#A0A0A8]">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    hoveredCert || isExtracting
                      ? 'bg-[#8B1E2D] dark:bg-[#D8C7AD] animate-ping'
                      : 'bg-[#8B1E2D] dark:bg-[#D8C7AD]'
                  }`}
                />
                <span className="font-bold tracking-widest text-[#7E1C2A] dark:text-[#E8DCC6]">
                  {statusLabel}
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Graceful Fallback if WebGL is Unavailable */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
            {certificatesData.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => onSelectCertificate(cert)}
                className="text-left p-5 rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] transition-colors space-y-2 cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#C92336] dark:text-[#E8DCC6] font-bold">
                  <span>{cert.category}</span>
                  <span>{cert.badgeNumber}</span>
                </div>
                <div className="text-base font-extrabold text-[#201B1C] dark:text-[#F8F8F8]">
                  {cert.title}
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6E6665] dark:text-[#A0A0A8]">
                  <Eye className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" />
                  <span>Open Original {(cert.fileType || 'PDF').toUpperCase()}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
