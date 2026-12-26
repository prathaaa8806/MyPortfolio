import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { RotateCcw, Move3d, Eye, Calendar, Award } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import StationWrapper from '../components/StationWrapper';

export default function CertificatesSection({ onSelectCertificate }) {
  const prefersReducedMotion = useReducedMotion();
  const mountRef = useRef(null);
  const engineRef = useRef(null);

  const [hoveredCert, setHoveredCert] = useState(null);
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

  // Lazy-load 3D platform trolley only when container approaches viewport
  useEffect(() => {
    const container = mountRef.current;
    if (showFallback || !container || isNearViewport) return undefined;

    const checkNear = () => {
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

    if (checkNear() || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) || checkNear()) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px', threshold: 0 }
    );
    observer.observe(container);

    return () => observer.disconnect();
  }, [showFallback, isNearViewport]);

  useEffect(() => {
    const container = mountRef.current;
    if (showFallback || !isNearViewport || !container) return undefined;

    let disposed = false;
    let themeObserver;
    let intersectionObserver;
    let resizeObserver;
    const isDarkMode = () => document.documentElement.classList.contains('dark');

    import('../components/TrolleySceneEngine').then(({ TrolleySceneEngine }) => {
      if (disposed || !mountRef.current) return;

      const engine = new TrolleySceneEngine(container, certificatesData, {
        isReducedMotion: !!prefersReducedMotion,
        isDark: isDarkMode(),
        onHoverCertificate: (cert) => setHoveredCert(cert),
        onSelectCertificate: (cert) => onSelectCertificate(cert),
        onWebGLError: () => setWebglFailed(true)
      });
      engineRef.current = engine;

      themeObserver = new MutationObserver(() => {
        engine.setTheme(isDarkMode());
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class']
      });

      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          engine.setInView(entry.isIntersecting);
        },
        { threshold: 0.08 }
      );
      intersectionObserver.observe(container);

      resizeObserver = new ResizeObserver(() => {
        engine.handleResize();
      });
      resizeObserver.observe(container);
    });

    return () => {
      disposed = true;
      themeObserver?.disconnect();
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      if (engineRef.current) {
        engineRef.current.dispose();
        engineRef.current = null;
      }
    };
  }, [showFallback, isNearViewport, prefersReducedMotion, onSelectCertificate]);

  const handleResetView = () => {
    engineRef.current?.resetView();
  };

  return (
    <StationWrapper
      id="certificates"
      stationLabel="Station 06 · Trophy Stop"
      title="Trophy Stop"
      guardianLine="Certificates resting on the platform trolley—click any to inspect."
    >
      {!showFallback ? (
        <div className="space-y-4">
          {/* Open-Air Platform Stage Sitting Directly on Page Background */}
          <div className="relative">
            {/* Subtle Controls Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-2">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#6E6665] dark:text-[#A0A0A8]">
                <Move3d className="w-4 h-4 text-[#C92336] dark:text-[#D8C7AD] shrink-0" />
                <span>Drag platform to orbit · Hover &amp; click a framed certificate</span>
              </div>

              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-[#1E1E24]/90 border border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D8C7AD] text-sm font-semibold text-[#201B1C] dark:text-[#F5EFE6] transition-colors cursor-pointer"
                title="Reset 3D viewing angle"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D8C7AD]" />
                <span>Reset View</span>
              </button>
            </div>

            {/* Transparent 3D WebGL Trolley Canvas with Soft Feathered Platform & Lamp Fade */}
            <div className="relative w-full h-[340px] sm:h-[390px] lg:h-[420px] touch-pan-y">
              <div
                ref={mountRef}
                className="w-full h-full"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 94% 92% at 50% 50%, #000 70%, rgba(0,0,0,0.6) 87%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 94% 92% at 50% 50%, #000 70%, rgba(0,0,0,0.6) 87%, transparent 100%)'
                }}
                aria-label="Interactive 3D railway platform luggage trolley holding three framed certificates"
              />

              <AnimatePresence>
                {hoveredCert && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="pointer-events-none absolute bottom-4 inset-x-0 mx-auto w-fit max-w-[92%] z-20 px-4 py-2 rounded-xl bg-[#1A171C]/95 border border-[#C9A45C]/65 shadow-xl flex items-center gap-3"
                  >
                    <span className="px-2 py-0.5 rounded bg-[#7E1C2A] text-[#F8EDEB] text-sm font-mono font-bold shrink-0">
                      {hoveredCert.badgeNumber}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#F5EFE6] truncate">
                        {hoveredCert.title}
                      </div>
                      <div className="text-sm text-[#D8C7AD] truncate">
                        {hoveredCert.date} · Click to open
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* All 3 Certificate Names as Readable Buttons Below */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {certificatesData.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => onSelectCertificate(cert)}
                className="text-left px-4 py-3.5 rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] transition-colors flex items-start justify-between gap-3 cursor-pointer shadow-brand-sm group"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 text-sm font-mono font-bold text-[#C92336] dark:text-[#E8CF8F]">
                    <span>{cert.badgeNumber}</span>
                    <span>·</span>
                    <span className="truncate">{cert.date}</span>
                  </div>
                  <div className="text-[15px] font-bold text-[#201B1C] dark:text-[#F8F8F8] leading-snug group-hover:text-[#C92336] dark:group-hover:text-[#E8CF8F] transition-colors">
                    {cert.title}
                  </div>
                </div>
                <Eye className="w-4 h-4 text-[#C92336] dark:text-[#D72638] shrink-0 mt-1" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Graceful Fallback: Mobile / Reduced Motion / WebGL Unavailable */
        <div className="space-y-4">
          {isPhoneViewport && !webglFailed && !prefersReducedMotion && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setForce3DOnPhone(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-sm font-semibold text-[#C92336] dark:text-[#E8DCC6] cursor-pointer"
              >
                <Move3d className="w-4 h-4" />
                <span>Open 3D Trolley</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {certificatesData.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => onSelectCertificate(cert)}
                className="text-left p-5 rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] transition-colors space-y-2.5 cursor-pointer shadow-brand-sm"
              >
                <div className="flex items-center justify-between text-sm text-[#C92336] dark:text-[#E8DCC6] font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    {cert.category}
                  </span>
                  <span>{cert.badgeNumber}</span>
                </div>
                <div className="text-base font-extrabold text-[#201B1C] dark:text-[#F8F8F8]">
                  {cert.title}
                </div>
                <div className="text-sm text-[#6E6665] dark:text-[#A0A0A8] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                  <span>{cert.date}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C92336] dark:text-[#D72638] pt-1">
                  <Eye className="w-4 h-4" />
                  <span>Open Certificate</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </StationWrapper>
  );
}
