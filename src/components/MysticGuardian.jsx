import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

const HAND_MOTES = [
  // Left outstretched hand cluster (~21%, 38%)
  { id: 'l1', x: '19%', y: '34%', size: 5, delay: 0, dur: 2.8, dx: -8, dy: -14, color: '#FF263F' },
  { id: 'l2', x: '24%', y: '41%', size: 4, delay: 0.7, dur: 3.2, dx: 6, dy: -18, color: '#E8DCC6' },
  { id: 'l3', x: '16%', y: '40%', size: 3.5, delay: 1.4, dur: 2.6, dx: -5, dy: -12, color: '#C92336' },
  // Right raised hand cluster (~70%, 38%)
  { id: 'r1', x: '70%', y: '35%', size: 5, delay: 0.3, dur: 3.0, dx: 8, dy: -16, color: '#FF263F' },
  { id: 'r2', x: '74%', y: '42%', size: 4, delay: 1.1, dur: 2.7, dx: -6, dy: -14, color: '#E8DCC6' },
  { id: 'r3', x: '66%', y: '41%', size: 3.5, delay: 1.8, dur: 3.3, dx: 5, dy: -12, color: '#C92336' }
];

const GATHER_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Reusable Mystic Guardian Interactive Character
 * Preserves the original 768x1024 transparent PNG while adding:
 *  - Gentle levitation, soft atmospheric floor shadow, and pointer depth parallax
 *  - Crimson/champagne magical hand lighting & restrained floating motes
 *  - Museum door-opening gesture state (`isCasting`, `auraBoost`)
 *  - Secret discoverable Easter egg rune sigil ("Some things are better discovered than explained.")
 */
export default function MysticGuardian({
  mode = 'hero', // 'hero' | 'museum'
  auraBoost = false,
  isCasting = false,
  className = '',
  imgClassName = ''
}) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const easterTimerRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isEasterActive, setIsEasterActive] = useState(false);

  // Smooth pointer parallax for subtle 3D depth
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 22 });
  const sy = useSpring(my, { stiffness: 120, damping: 22 });

  const parallaxX = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const parallaxY = useTransform(sy, [-0.5, 0.5], [-5, 5]);
  const parallaxRotateY = useTransform(sx, [-0.5, 0.5], [-3.5, 3.5]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return undefined;

    const handleWindowMove = (e) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Only compute parallax if Guardian is visible near viewport
      if (rect.width === 0 || rect.bottom < -100 || rect.top > window.innerHeight + 100) {
        return;
      }
      const inside =
        e.clientX >= rect.left - 40 &&
        e.clientX <= rect.right + 40 &&
        e.clientY >= rect.top - 40 &&
        e.clientY <= rect.bottom + 40;

      if (inside) {
        setIsHovered(true);
        const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
        const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
        mx.set(nx);
        my.set(ny);
      } else {
        setIsHovered(false);
        mx.set(0);
        my.set(0);
      }
    };

    window.addEventListener('mousemove', handleWindowMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleWindowMove);
      if (easterTimerRef.current) clearTimeout(easterTimerRef.current);
    };
  }, [prefersReducedMotion, mx, my]);

  const triggerEasterEgg = (e) => {
    e.stopPropagation();
    if (isEasterActive) {
      setIsEasterActive(false);
      if (easterTimerRef.current) clearTimeout(easterTimerRef.current);
      return;
    }

    setIsEasterActive(true);
    if (easterTimerRef.current) clearTimeout(easterTimerRef.current);
    easterTimerRef.current = setTimeout(() => {
      setIsEasterActive(false);
    }, 4400);
  };

  const enhancedAura = auraBoost || isHovered || isCasting || isEasterActive;

  return (
    <div
      ref={containerRef}
      style={{ perspective: 900 }}
      className={`relative select-none pointer-events-none ${className}`}
    >
      {/* Atmospheric Ground Shadow & Crimson Resonance Pool */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? { opacity: 0.45 }
            : {
                scaleX: [1, 0.92, 1],
                opacity: enhancedAura ? [0.55, 0.72, 0.55] : [0.32, 0.46, 0.32]
              }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-[66%] h-6 rounded-full blur-md"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(201, 35, 54, 0.42) 0%, rgba(126, 28, 42, 0.22) 55%, transparent 80%)'
        }}
      />

      {/* Ambient Back Aura Behind Guardian Silhouette */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? { opacity: 0.25 }
            : {
                opacity: isCasting || isEasterActive ? 0.65 : enhancedAura ? 0.42 : 0.24,
                scale: isCasting || isEasterActive ? 1.08 : 1
              }
        }
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-[12%] top-[14%] bottom-[12%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(201, 35, 54, 0.36) 0%, rgba(126, 28, 42, 0.18) 52%, transparent 78%)'
        }}
      />

      {/* Pointer-Parallax + Levitation Wrapper */}
      <motion.div
        style={
          prefersReducedMotion
            ? {}
            : {
                x: parallaxX,
                y: parallaxY,
                rotateY: parallaxRotateY,
                transformStyle: 'preserve-3d'
              }
        }
        className="relative w-full h-full flex items-center justify-center"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? {}
              : isCasting
              ? { y: [0, -14, -4], scale: [1, 1.035, 1.01] }
              : { y: [0, -7, 0], rotateZ: [-0.35, 0.35, -0.35] }
          }
          transition={
            isCasting
              ? { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
              : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* Exact Supplied Transparent Character Sticker (Aspect 3:4 / 768x1024 Preserved) */}
          <img
            src="/images/mystic-guardian.png"
            alt="Mystic Guardian — Royal Crimson Sorceress"
            className={`relative z-10 w-full h-full object-contain pointer-events-none drop-shadow-[0_12px_24px_rgba(11,11,14,0.55)] ${imgClassName}`}
            draggable={false}
          />

          {/* Subtle Left & Right Hand Crimson Magical Energy Glows */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? { opacity: 0.35 }
                : {
                    opacity: isCasting || isEasterActive ? 0.95 : enhancedAura ? 0.72 : [0.35, 0.62, 0.35],
                    scale: isCasting || isEasterActive ? 1.45 : [0.92, 1.12, 0.92]
                  }
            }
            transition={{ duration: 2.6, repeat: isCasting ? 0 : Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute z-20 left-[17%] top-[34%] w-12 h-12 rounded-full blur-md"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 38, 63, 0.65) 0%, rgba(201, 35, 54, 0.32) 48%, transparent 75%)'
            }}
          />
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? { opacity: 0.35 }
                : {
                    opacity: isCasting || isEasterActive ? 0.95 : enhancedAura ? 0.72 : [0.38, 0.65, 0.38],
                    scale: isCasting || isEasterActive ? 1.45 : [0.95, 1.15, 0.95]
                  }
            }
            transition={{ duration: 2.8, repeat: isCasting ? 0 : Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="pointer-events-none absolute z-20 left-[66%] top-[36%] w-11 h-11 rounded-full blur-md"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 38, 63, 0.65) 0%, rgba(216, 199, 173, 0.25) 52%, transparent 75%)'
            }}
          />

          {/* Restrained Floating Magical Motes Around Hands */}
          {!prefersReducedMotion &&
            HAND_MOTES.map((m) => (
              <motion.span
                key={m.id}
                aria-hidden="true"
                style={{
                  left: m.x,
                  top: m.y,
                  width: m.size,
                  height: m.size,
                  backgroundColor: m.color,
                  boxShadow: `0 0 8px ${m.color}`
                }}
                animate={{
                  x: [0, m.dx, 0],
                  y: [0, m.dy, 0],
                  opacity: enhancedAura ? [0.2, 0.95, 0.2] : [0.1, 0.65, 0.1],
                  scale: [0.7, 1.15, 0.7]
                }}
                transition={{
                  duration: m.dur,
                  repeat: Infinity,
                  delay: m.delay,
                  ease: 'easeInOut'
                }}
                className="pointer-events-none absolute z-20 rounded-full"
              />
            ))}

          {/* Casting Burst Ring (Museum Door Opening Surge) */}
          <AnimatePresence>
            {isCasting && !prefersReducedMotion && (
              <motion.div
                key="casting-flare"
                initial={{ scale: 0.35, opacity: 0.85 }}
                animate={{ scale: 1.55, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="pointer-events-none absolute z-20 left-[44%] top-[38%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-2 border-[#FF263F]/80 shadow-[0_0_24px_rgba(201,35,54,0.65)]"
              />
            )}
          </AnimatePresence>

          {/* Secret Easter Egg Gathering Particles */}
          <AnimatePresence>
            {isEasterActive && !prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 1.65, opacity: 0 }}
                  animate={{ scale: 0.85, opacity: [0, 0.85, 0.35] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                  className="w-40 h-40 rounded-full border border-[#D8C7AD]/60 shadow-[0_0_28px_rgba(201,35,54,0.5)]"
                />
                {GATHER_ANGLES.map((deg, idx) => {
                  const rad = (deg * Math.PI) / 180;
                  const sx0 = Math.cos(rad) * 95;
                  const sy0 = Math.sin(rad) * 95;
                  return (
                    <motion.span
                      key={deg}
                      initial={{ x: sx0, y: sy0, opacity: 0, scale: 0.6 }}
                      animate={{ x: sx0 * 0.25, y: sy0 * 0.25, opacity: [0, 1, 0], scale: [0.8, 1.3, 0.5] }}
                      transition={{ duration: 1.4, delay: idx * 0.05, ease: 'easeOut' }}
                      className="absolute w-2 h-2 rounded-full bg-[#FF263F] shadow-[0_0_10px_#C92336]"
                    />
                  );
                })}
              </div>
            )}
          </AnimatePresence>

          {/* Subtle Hidden Easter Egg Rune Hotspot (Discoverable, Unobtrusive, Non-Blocking) */}
          <button
            type="button"
            onClick={triggerEasterEgg}
            aria-label="Mystic Guardian Hidden Rune"
            title="Inspect Mystic Rune"
            className={`group/rune absolute z-30 ${
              mode === 'museum' ? 'left-[48%] top-[53%]' : 'left-[47%] top-[52%]'
            } -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer pointer-events-auto opacity-35 hover:opacity-100 focus-visible:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C92336] dark:focus-visible:ring-[#E8DCC6] focus-visible:ring-offset-2`}
          >
            <span
              className={`w-2.5 h-2.5 rotate-45 rounded-[2px] border transition-all duration-300 ${
                isEasterActive
                  ? 'bg-[#FF263F] border-[#E8DCC6] scale-125 shadow-[0_0_14px_#FF263F]'
                  : 'bg-[#C92336]/60 border-[#D8C7AD]/80 group-hover/rune:bg-[#FF263F] group-hover/rune:scale-125 group-hover/rune:shadow-[0_0_12px_rgba(255,38,63,0.8)]'
              }`}
            />
          </button>
        </motion.div>
      </motion.div>

      {/* Secret Easter Egg Revealed Message */}
      <AnimatePresence>
        {isEasterActive && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute left-1/2 -translate-x-1/2 bottom-8 sm:bottom-10 z-40 w-[235px] sm:w-[265px] pointer-events-auto"
          >
            <div className="relative rounded-2xl px-4 py-3 bg-[#141115]/95 backdrop-blur-xl border border-[#D8C7AD]/45 shadow-[0_14px_34px_rgba(0,0,0,0.65),0_0_24px_rgba(201,35,54,0.3)] text-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEasterActive(false);
                }}
                className="absolute top-2 right-2 text-[#A0A0A8] hover:text-white p-0.5 cursor-pointer"
                aria-label="Close hidden guardian message"
              >
                <X className="w-3 h-3" />
              </button>
              <div className="inline-flex items-center gap-1.5 text-[9px] font-mono font-bold tracking-[0.22em] text-[#D8C7AD] uppercase mb-1">
                <Sparkles className="w-3 h-3 text-[#C92336]" />
                <span>HIDDEN GUARDIAN SEAL</span>
              </div>
              <p className="text-xs sm:text-[13px] font-serif italic text-[#F8F8F8] leading-snug">
                "Some things are better discovered than explained."
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
