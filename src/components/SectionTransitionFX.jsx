import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

// Selected sections where the Mystic Guardian briefly guides the transition
const GUARDIAN_CAMEO_SECTIONS = new Set(['about', 'skills', 'projects']);

/**
 * Restrained Magical Section Transitions
 * Listens for deliberate navigation clicks (`portfolio:section-transition`) and
 * plays a brief crimson/champagne horizontal wave + optional brief Mystic Guardian cameo
 * on selected sections without flashing or blocking interaction.
 */
export default function SectionTransitionFX() {
  const prefersReducedMotion = useReducedMotion();
  const [pulseState, setPulseState] = useState(null); // { id, showGuardian }
  const timerRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return undefined;

    const handleTransition = (e) => {
      const targetId = e?.detail?.targetId || '';
      const showGuardian = GUARDIAN_CAMEO_SECTIONS.has(targetId);

      if (timerRef.current) clearTimeout(timerRef.current);
      setPulseState({ id: Date.now(), showGuardian });

      timerRef.current = setTimeout(() => {
        setPulseState(null);
      }, 780);
    };

    window.addEventListener('portfolio:section-transition', handleTransition);
    return () => {
      window.removeEventListener('portfolio:section-transition', handleTransition);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none overflow-hidden select-none"
    >
      <AnimatePresence>
        {pulseState && (
          <React.Fragment key={pulseState.id}>
            {/* Subtle Crimson / Champagne Energy Sweep Ribbon */}
            <motion.div
              initial={{ x: '-110%', opacity: 0 }}
              animate={{ x: '115%', opacity: [0, 0.75, 0.65, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 w-[42vw] max-w-[460px] -skew-x-12"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(201, 35, 54, 0.12) 42%, rgba(216, 199, 173, 0.14) 52%, rgba(126, 28, 42, 0.1) 66%, transparent 100%)'
              }}
            >
              {/* Delicate Leading Energy Filament */}
              <div className="absolute inset-y-0 left-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-[#C92336]/55 to-transparent" />
            </motion.div>

            {/* Rare Brief Guiding Cameo on Selected Sections */}
            {pulseState.showGuardian && (
              <motion.div
                initial={{ opacity: 0, x: 36, y: 12, scale: 0.94 }}
                animate={{ opacity: [0, 0.45, 0.38, 0], x: [36, 8, -4, -18], y: [12, 0, -6, -12], scale: [0.94, 1, 1, 0.97] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.74, ease: 'easeOut' }}
                className="hidden sm:block absolute bottom-4 right-5 w-28 md:w-32 aspect-[3/4]"
              >
                <div
                  className="absolute inset-4 rounded-full blur-2xl opacity-55"
                  style={{
                    background: 'radial-gradient(circle, rgba(201, 35, 54, 0.45), transparent 72%)'
                  }}
                />
                <img
                  src="/images/mystic-guardian.webp"
                  alt=""
                  className="relative w-full h-full object-contain drop-shadow-[0_6px_18px_rgba(201,35,54,0.4)]"
                  draggable={false}
                />
              </motion.div>
            )}
          </React.Fragment>
        )}
      </AnimatePresence>
    </div>
  );
}
