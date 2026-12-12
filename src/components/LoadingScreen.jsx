import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import SignatureCoreLogo from './SignatureCoreLogo';

export default function LoadingScreen({ onLoaded }) {
  const prefersReducedMotion = useReducedMotion();
  const [percent, setPercent] = useState(0);
  const [stage, setStage] = useState('glow'); // glow -> assemble -> core -> sweep -> settle
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPercent(100);
      setStage('settle');
      const doneTimer = setTimeout(() => {
        setIsDone(true);
        onLoaded?.();
      }, 220);
      return () => clearTimeout(doneTimer);
    }

    // 6-stage Signature Core reveal: glow -> assemble -> core -> sweep -> settle -> exit
    const tAssemble = setTimeout(() => setStage('assemble'), 140);
    const tCore = setTimeout(() => setStage('core'), 420);
    const tSweep = setTimeout(() => setStage('sweep'), 720);
    const tSettle = setTimeout(() => setStage('settle'), 1180);

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            onLoaded?.();
          }, 260);
          return 100;
        }
        return prev + Math.floor(Math.random() * 14 + 8);
      });
    }, 45);

    return () => {
      clearTimeout(tAssemble);
      clearTimeout(tCore);
      clearTimeout(tSweep);
      clearTimeout(tSettle);
      clearInterval(interval);
    };
  }, [onLoaded, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F2ED] dark:bg-[#0B0B0E] select-none"
        >
          {/* Ambient Crimson / Champagne Core Aura */}
          <div className="relative flex items-center justify-center mb-7">
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? { opacity: 0.45 }
                  : {
                      opacity: stage === 'glow' ? 0.35 : stage === 'core' || stage === 'sweep' ? 0.72 : 0.48,
                      scale: stage === 'core' ? 1.12 : 1
                    }
              }
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="pointer-events-none absolute w-36 h-36 rounded-full bg-gradient-radial from-[#C92336]/30 via-[#7E1C2A]/15 to-transparent dark:from-[#D72638]/35 dark:via-[#8B1E2D]/20 blur-2xl"
            />
            <SignatureCoreLogo
              variant="master"
              size={112}
              assemblyStage={stage}
              alt="Pratha More — Signature Core Loading"
            />
          </div>

          {/* Sleek Loading Bar */}
          <div className="w-60 max-w-[78vw] h-1.5 bg-[#ECE7E0] dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] rounded-full overflow-hidden mb-3 shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-[#C92336] via-[#7E1C2A] to-[#D8C7AD] dark:from-[#D72638] dark:via-[#8B1E2D] dark:to-[#E8DCC6]"
              style={{ width: `${Math.min(percent, 100)}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          <div className="flex items-center justify-between w-60 max-w-[78vw] font-mono text-[11px] text-[#201B1C] dark:text-[#F8F8F8]">
            <span className="flex items-center gap-1.5 font-bold tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C92336] dark:bg-[#D72638] animate-pulse" />
              INITIALIZING SIGNATURE CORE
            </span>
            <span className="text-[#C92336] dark:text-[#E8DCC6] font-extrabold">{Math.min(percent, 100)}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
