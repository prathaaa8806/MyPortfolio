import React, { useState, useRef } from 'react';
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Sparkles,
  Compass,
  Cpu,
  Fingerprint,
  Radio,
  Quote
} from 'lucide-react';

const mindsetStages = [
  {
    id: 'imagine',
    step: '01',
    title: 'IMAGINE',
    tagline: 'Ideas beyond boundaries.',
    icon: Sparkles,
    detail: 'Envisioning intuitive human-machine interfaces and unconstrained algorithmic concepts.'
  },
  {
    id: 'experiment',
    step: '02',
    title: 'EXPERIMENT',
    tagline: 'Learning through exploration.',
    icon: Compass,
    detail: 'Iteratively probing neural frontiers, testing edge cases, and uncovering patterns.'
  },
  {
    id: 'engineer',
    step: '03',
    title: 'ENGINEER',
    tagline: 'Turning concepts into reality.',
    icon: Cpu,
    detail: 'Transforming abstract architectures into scalable, high-performance intelligent software.'
  }
];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeMindset, setActiveMindset] = useState('imagine');
  const [hoveredNode, setHoveredNode] = useState(null);
  const [isChamberHovered, setIsChamberHovered] = useState(false);

  const chamberRef = useRef(null);

  // Pointer-responsive 3D chamber depth & capsule tilt (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24 });

  // Chamber & capsule subtle spatial depth transforms
  const capsuleRotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);
  const capsuleRotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);
  const backLayerX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const backLayerY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const innerLayerX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const innerLayerY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-5, 4]);
  const haloX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const haloY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const reflectionPos = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(circle 190px at ${50 + x * 60}% ${50 + y * 60}%, rgba(232, 220, 198, 0.26), transparent 72%)`
  );

  const handleChamberMouseMove = (e) => {
    if (prefersReducedMotion || !chamberRef.current) return;
    const rect = chamberRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleChamberMouseLeave = () => {
    setIsChamberHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeStage = hoveredNode
    ? mindsetStages.find((s) => s.id === hoveredNode)
    : mindsetStages.find((s) => s.id === activeMindset);

  return (
    <section
      id="about"
      className="relative pt-8 pb-14 sm:pt-10 sm:pb-16 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-start mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#E8DCC6] font-mono text-xs font-bold mb-2.5 shadow-brand-sm">
            <Compass className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
            <span>01 // PERSONAL IDENTITY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-[#201B1C] dark:text-[#F8F8F8]">
            BEYOND THE CODE.
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm font-mono font-bold tracking-widest text-[#C92336] dark:text-[#E8DCC6] uppercase">
            THE MIND BEHIND THE MACHINE.
          </p>
        </motion.div>

        {/* Balanced Two-Column Composition: ~40% Chamber / ~60% Cognitive Harmony */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* ==================================================== */}
          {/* LEFT (~40%): OUTER HOLOGRAPHIC CHAMBER + INNER CAPSULE */}
          {/* ==================================================== */}
          <div
            ref={chamberRef}
            onMouseEnter={() => setIsChamberHovered(true)}
            onMouseMove={handleChamberMouseMove}
            onMouseLeave={handleChamberMouseLeave}
            style={{ perspective: 1200 }}
            className="lg:col-span-5 relative flex items-center justify-center py-6 sm:py-8 min-h-[395px] sm:min-h-[445px]"
          >
            {/* Background Depth Element: Subtle Ambient Crimson & Champagne Radial Lighting */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : isChamberHovered
                  ? { opacity: 0.34, scale: 1.05 }
                  : { opacity: [0.14, 0.25, 0.14], scale: [0.96, 1.04, 0.96] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : isChamberHovered
                  ? { duration: 0.45, ease: 'easeOut' }
                  : { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute inset-3 rounded-full blur-3xl opacity-15 dark:opacity-20"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, #D72638 0%, rgba(139, 30, 45, 0.36) 45%, rgba(232, 220, 198, 0.08) 62%, transparent 76%)'
              }}
            />

            {/* Restrained Floating Atmospheric Particles & Delicate Light Streak */}
            {!prefersReducedMotion && (
              <div aria-hidden="true" className="hidden sm:block pointer-events-none absolute inset-0">
                <motion.span
                  animate={{ y: [0, -11, 0], x: [0, 3, 0], opacity: [0.2, 0.65, 0.2] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-10 left-8 w-1.5 h-1.5 rounded-full bg-[#C92336] dark:bg-[#D72638]"
                />
                <motion.span
                  animate={{ y: [0, 10, 0], x: [0, -3, 0], opacity: [0.2, 0.55, 0.2] }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
                  className="absolute bottom-12 right-8 w-1.5 h-1.5 rounded-full bg-[#D8C7AD] dark:bg-[#E8DCC6]"
                />
                <motion.span
                  animate={{ x: [0, 7, 0], opacity: [0.15, 0.5, 0.15] }}
                  transition={{ duration: 7.1, repeat: Infinity, ease: 'easeInOut', delay: 2.2 }}
                  className="absolute top-1/2 right-4 w-1 h-1 rounded-full bg-[#C92336] dark:bg-[#D72638]"
                />
                <motion.span
                  animate={{ y: [0, -8, 0], opacity: [0.15, 0.45, 0.15] }}
                  transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                  className="absolute bottom-24 left-6 w-1 h-1 rounded-full bg-[#D8C7AD] dark:bg-[#E8DCC6]"
                />
              </div>
            )}

            {/* -------------------------------------------------- */}
            {/* COMPLETE LIVING 3D ASSEMBLY WRAPPER                */}
            {/* Coordinates autonomous zero-G drift across outer   */}
            {/* chamber, orbital rings, chrome frame & capsule     */}
            {/* -------------------------------------------------- */}
            <motion.div
              style={{ transformStyle: 'preserve-3d' }}
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      x: [-5, 5, -5],
                      y: [-4, 6, -4],
                      z: [-6, 8, -6],
                      rotateX: [0.8, -0.8, 0.8],
                      rotateY: [-1.5, 1.5, -1.5]
                    }
              }
              transition={
                prefersReducedMotion
                  ? {}
                  : {
                      x: { duration: 11.5, repeat: Infinity, ease: 'easeInOut' },
                      y: { duration: 8.5, repeat: Infinity, ease: 'easeInOut' },
                      z: { duration: 10.5, repeat: Infinity, ease: 'easeInOut' },
                      rotateX: { duration: 9.5, repeat: Infinity, ease: 'easeInOut' },
                      rotateY: { duration: 12.5, repeat: Infinity, ease: 'easeInOut' }
                    }
              }
              className="relative flex items-center justify-center"
            >
              {/* Pointer-Responsive Assembly Tilt (Never overwrites parent ambient motion) */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? { transformStyle: 'preserve-3d' }
                    : {
                        rotateX: capsuleRotateX,
                        rotateY: capsuleRotateY,
                        transformStyle: 'preserve-3d'
                      }
                }
                className="relative flex items-center justify-center"
              >
                {/* Background Depth Ring Behind Outer Chamber */}
                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(-28px)' }}
                  className="hidden sm:block pointer-events-none absolute w-[365px] h-[365px] rounded-full border border-[#DED6CE]/35 dark:border-[#E8DCC6]/10"
                />

                {/* Orbital Elements: Slow Counter-Rotating Concentric Rings */}
                {!prefersReducedMotion ? (
                  <>
                    <motion.div
                      aria-hidden="true"
                      style={{ transformStyle: 'preserve-3d', z: -14 }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                      className="hidden sm:block pointer-events-none absolute w-[352px] h-[352px] rounded-full border border-dashed border-[#C92336]/25 dark:border-[#D72638]/30"
                    >
                      <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#C92336]/75 dark:bg-[#D72638]/85 shadow-[0_0_8px_rgba(215,38,56,0.6)]" />
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D8C7AD] dark:bg-[#E8DCC6]/80" />
                    </motion.div>

                    <motion.div
                      aria-hidden="true"
                      style={{ transformStyle: 'preserve-3d', z: -8 }}
                      animate={{ rotate: -360 }}
                      transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                      className="hidden sm:block pointer-events-none absolute w-[320px] h-[320px] rounded-full border border-[#D8C7AD]/35 dark:border-[#E8DCC6]/15"
                    >
                      <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#D8C7AD] dark:bg-[#E8DCC6]" />
                    </motion.div>
                  </>
                ) : (
                  <div
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute w-[346px] h-[346px] rounded-full border border-[#C92336]/20 dark:border-[#D72638]/25"
                  />
                )}

                {/* -------------------------------------------------- */}
                {/* OUTER CHAMBER — REAR ARCHITECTURAL GLASS & CHROME  */}
                {/* Independent lateral drift + back-plane parallax    */}
                {/* -------------------------------------------------- */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  style={
                    prefersReducedMotion
                      ? {}
                      : {
                          x: backLayerX,
                          y: backLayerY,
                          transformStyle: 'preserve-3d'
                        }
                  }
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute"
                >
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? {}
                        : {
                            x: [2.5, -2.5, 2.5],
                            y: [2, -2, 2],
                            rotateZ: [-0.3, 0.3, -0.3]
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? {}
                        : {
                            x: { duration: 13, repeat: Infinity, ease: 'easeInOut' },
                            y: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
                            rotateZ: { duration: 14, repeat: Infinity, ease: 'easeInOut' }
                          }
                    }
                    className="relative w-[300px] sm:w-[330px] h-[355px] sm:h-[385px] rounded-[34px] border border-[#DED6CE]/85 dark:border-[#A0A0A8]/30 bg-white/30 dark:bg-[#16161B]/45 backdrop-blur-md shadow-[0_20px_50px_-15px_rgba(0,0,0,0.2)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] overflow-hidden"
                  >
                    {/* Subtle Moving Glass Refraction Across Outer Chamber */}
                    {!prefersReducedMotion && (
                      <motion.div
                        animate={{ x: ['-130%', '160%'], opacity: [0, 0.22, 0] }}
                        transition={{ duration: 10, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                        className="absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 dark:via-[#E8DCC6]/12 to-transparent"
                      />
                    )}

                    {/* Outer Chamber Chrome Corner Framing */}
                    <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#C92336]/75 dark:border-[#D72638]/85" />
                    <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#D8C7AD] dark:border-[#E8DCC6]/75" />
                    <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#D8C7AD] dark:border-[#E8DCC6]/75" />
                    <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#C92336]/75 dark:border-[#D72638]/85" />

                    {/* Vertical Chrome Chamber Support Struts with Traveling Specular Highlight */}
                    <div className="absolute top-8 bottom-8 left-0 w-[2px] bg-gradient-to-b from-transparent via-[#A0A0A8]/65 dark:via-[#E8DCC6]/40 to-transparent overflow-hidden">
                      {!prefersReducedMotion && (
                        <motion.span
                          animate={{ y: ['-100%', '220%'] }}
                          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                          className="block w-full h-14 bg-gradient-to-b from-transparent via-white/80 dark:via-[#E8DCC6]/90 to-transparent"
                        />
                      )}
                    </div>
                    <div className="absolute top-8 bottom-8 right-0 w-[2px] bg-gradient-to-b from-transparent via-[#A0A0A8]/65 dark:via-[#E8DCC6]/40 to-transparent overflow-hidden">
                      {!prefersReducedMotion && (
                        <motion.span
                          animate={{ y: ['220%', '-100%'] }}
                          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                          className="block w-full h-14 bg-gradient-to-b from-transparent via-white/80 dark:via-[#E8DCC6]/90 to-transparent"
                        />
                      )}
                    </div>

                    {/* Top Subtle Chamber Label */}
                    <div className="absolute top-3.5 inset-x-0 flex justify-center">
                      <span className="text-xs font-mono font-bold tracking-[0.22em] text-[#6E6665] dark:text-[#A0A0A8] uppercase">
                        IDENTITY CAPSULE
                      </span>
                    </div>
                  </motion.div>
                </motion.div>

                {/* -------------------------------------------------- */}
                {/* INNER PORTRAIT CAPSULE — OFFSET PHASE & DEPTH      */}
                {/* Compact vertical capsule (~25–30% desktop width)   */}
                {/* -------------------------------------------------- */}
                <motion.div
                  style={
                    prefersReducedMotion
                      ? { transformStyle: 'preserve-3d' }
                      : {
                          x: innerLayerX,
                          y: innerLayerY,
                          z: 18,
                          transformStyle: 'preserve-3d'
                        }
                  }
                  className="relative z-10"
                >
                  {/* Slightly Different Floating Phase from Outer Chamber */}
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? {}
                        : {
                            y: [3.5, -4.5, 3.5],
                            x: [2, -2, 2],
                            rotateZ: [-0.35, 0.35, -0.35]
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? {}
                        : {
                            y: { duration: 6.8, repeat: Infinity, ease: 'easeInOut' },
                            x: { duration: 9.2, repeat: Infinity, ease: 'easeInOut' },
                            rotateZ: { duration: 8.8, repeat: Infinity, ease: 'easeInOut' }
                          }
                    }
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="w-[235px] sm:w-[258px]"
                    >
                      {/* Polished Chrome Upper Capsule Cap with Moving Specular Glint */}
                      <div className="relative overflow-hidden mx-auto w-[72%] h-3 rounded-t-xl bg-gradient-to-r from-[#A0A0A8] via-[#F8F8F8] to-[#A0A0A8] dark:from-[#2A2A34] dark:via-[#A0A0A8] dark:to-[#2A2A34] border-t border-x border-white/60 dark:border-[#E8DCC6]/35 shadow-sm flex items-center justify-center">
                        {!prefersReducedMotion && (
                          <motion.span
                            animate={{ x: ['-150%', '220%'] }}
                            transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                            className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 dark:via-[#E8DCC6]/60 to-transparent"
                          />
                        )}
                        <span className="relative z-10 w-8 h-[2px] rounded-full bg-[#C92336] dark:bg-[#D72638]" />
                      </div>

                      {/* Capsule Metallic Chrome Bevel & Smoked Glass Body */}
                      <div
                        className={`relative rounded-[28px] p-[1.5px] transition-shadow duration-300 bg-gradient-to-b from-[#FFFFFF] via-[#DED6CE] to-[#D8C7AD] dark:from-[#E8DCC6]/60 dark:via-[#A0A0A8]/45 dark:to-[#2A2A34] ${
                          isChamberHovered
                            ? 'shadow-[0_20px_46px_-10px_rgba(201,35,54,0.34)] dark:shadow-[0_24px_54px_-10px_rgba(215,38,56,0.46)]'
                            : 'shadow-[0_14px_34px_-12px_rgba(32,27,28,0.18)] dark:shadow-[0_20px_44px_-12px_rgba(0,0,0,0.85)]'
                        }`}
                      >
                        {/* Inner Smoked Glass Shell */}
                        <div className="relative rounded-[26.5px] p-2.5 sm:p-3 bg-white/85 dark:bg-[#16161B]/90 backdrop-blur-xl overflow-hidden">
                          {/* Controlled Crimson Internal Perimeter Illumination with Gentle Transition */}
                          <motion.div
                            aria-hidden="true"
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : isChamberHovered
                                ? { opacity: 1 }
                                : { opacity: [0.55, 0.95, 0.55] }
                            }
                            transition={
                              prefersReducedMotion
                                ? undefined
                                : isChamberHovered
                                ? { duration: 0.3, ease: 'easeOut' }
                                : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                            }
                            className="absolute top-0 inset-x-4 h-[1.5px] bg-gradient-to-r from-transparent via-[#C92336] dark:via-[#D72638] to-transparent opacity-75"
                          />
                          <motion.div
                            aria-hidden="true"
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : isChamberHovered
                                ? { opacity: 1 }
                                : { opacity: [0.4, 0.82, 0.4] }
                            }
                            transition={
                              prefersReducedMotion
                                ? undefined
                                : isChamberHovered
                                ? { duration: 0.3, ease: 'easeOut' }
                                : { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }
                            }
                            className="absolute bottom-0 inset-x-4 h-[1.5px] bg-gradient-to-r from-transparent via-[#7E1C2A] dark:via-[#8B1E2D] to-transparent opacity-55"
                          />

                          {/* PHASE 4: Compact Holographic PNG Portrait Inside Smoked Glass Viewport */}
                          <motion.div
                            initial={prefersReducedMotion ? false : { opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45, delay: 0.34 }}
                            className="relative rounded-[20px] overflow-hidden bg-gradient-to-b from-[#231D20] via-[#151215] to-[#0B0B0E] dark:from-[#17171D] dark:via-[#111116] dark:to-[#0B0B0E] border border-[#DED6CE]/70 dark:border-[#2A2A34] aspect-[3/3.65] w-full shadow-[inset_0_0_28px_rgba(0,0,0,0.65)]"
                          >
                            {/* Subtle Holographic Chamber Backlight Behind Transparent PNG */}
                            <motion.div
                              aria-hidden="true"
                              animate={
                                prefersReducedMotion
                                  ? undefined
                                  : isChamberHovered
                                  ? { opacity: 0.9 }
                                  : { opacity: [0.55, 0.82, 0.55] }
                              }
                              transition={
                                prefersReducedMotion
                                  ? undefined
                                  : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
                              }
                              className="pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  'radial-gradient(ellipse 72% 62% at 50% 42%, rgba(215, 38, 56, 0.26) 0%, rgba(139, 30, 45, 0.14) 48%, rgba(232, 220, 198, 0.06) 66%, transparent 82%)'
                              }}
                            />

                            {/* Soft Champagne Rim Highlight Behind Portrait Crown/Shoulders (Counter-Parallax) */}
                            <motion.div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-6 top-6 h-24 rounded-full blur-2xl opacity-30"
                              style={{
                                ...(prefersReducedMotion ? {} : { x: haloX, y: haloY }),
                                background:
                                  'radial-gradient(circle at 50% 50%, rgba(232, 220, 198, 0.42), transparent 72%)'
                              }}
                            />

                            {/* Delicate Holographic Light Streak Behind Portrait */}
                            {!prefersReducedMotion && (
                              <motion.div
                                aria-hidden="true"
                                animate={{ y: ['-20%', '115%'], opacity: [0, 0.35, 0] }}
                                transition={{ duration: 7.5, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
                                className="pointer-events-none absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCC6]/40 to-transparent"
                              />
                            )}

                            {/* Supplied Transparent Sticker Portrait — Clamped Magnetic Cursor Depth */}
                            <motion.img
                              src="/images/pratha-portrait.webp"
                              alt="Pratha Vaibhav More — Identity Capsule"
                              loading="lazy"
                              decoding="async"
                              style={
                                prefersReducedMotion
                                  ? {}
                                  : { x: portraitX, y: portraitY }
                              }
                              animate={
                                prefersReducedMotion
                                  ? {}
                                  : { scale: isChamberHovered ? 1.025 : 1 }
                              }
                              transition={{ duration: 0.35, ease: 'easeOut' }}
                              className="relative z-10 w-full h-full object-contain object-bottom pt-2 select-none drop-shadow-[0_12px_20px_rgba(0,0,0,0.75)]"
                              draggable={false}
                            />

                            {/* Subtle Bottom Vignette for Engraved Nameplate Contrast */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute z-10 inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0B0E]/85 via-[#0B0B0E]/35 to-transparent"
                            />

                            {/* Ambient Continuous Shifting Glass Reflection */}
                            {!prefersReducedMotion && (
                              <motion.div
                                aria-hidden="true"
                                animate={{
                                  x: ['-140%', '165%'],
                                  opacity: [0, 0.3, 0]
                                }}
                                transition={{
                                  duration: 8.5,
                                  repeat: Infinity,
                                  repeatDelay: 2.5,
                                  ease: 'easeInOut'
                                }}
                                className="pointer-events-none absolute z-20 inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/18 dark:via-[#E8DCC6]/14 to-transparent"
                              />
                            )}

                            {/* Subtle Smoked-Glass Specular Reflection Responding to Pointer */}
                            {!prefersReducedMotion && (
                              <motion.div
                                aria-hidden="true"
                                className="pointer-events-none absolute z-20 inset-0 transition-opacity duration-300"
                                style={{
                                  opacity: isChamberHovered ? 0.52 : 0.2,
                                  background: reflectionPos
                                }}
                              />
                            )}

                            {/* Restrained Glass Light Sweep on Hover */}
                            {!prefersReducedMotion && (
                              <motion.div
                                aria-hidden="true"
                                animate={
                                  isChamberHovered
                                    ? { x: ['-120%', '140%'] }
                                    : { x: '-120%' }
                                }
                                transition={{ duration: 0.9, ease: 'easeInOut' }}
                                className="pointer-events-none absolute z-20 inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 dark:via-[#E8DCC6]/20 to-transparent"
                              />
                            )}

                            {/* Delicate Inner Glass Edge Rim */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute z-20 inset-0 rounded-[20px] ring-1 ring-inset ring-white/15 dark:ring-[#E8DCC6]/15"
                            />

                            {/* Personal Identity Engraving */}
                            <div className="absolute z-30 bottom-2.5 inset-x-2.5 flex items-center justify-between gap-2 pointer-events-none">
                              <span
                                className="font-display text-xs font-semibold tracking-[0.22em] text-[#E8DCC6] px-2.5 py-0.5 rounded-md bg-gradient-to-r from-[#0B0B0E]/80 via-[#16161B]/70 to-[#0B0B0E]/80 border border-[#E8DCC6]/35 shadow-[inset_0_1px_0_rgba(232,220,198,0.22),0_1px_3px_rgba(0,0,0,0.7)] backdrop-blur-sm [text-shadow:0_1px_1px_rgba(0,0,0,0.9)]"
                              >
                                PRATHA V. MORE
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-[#D72638] shadow-[0_0_6px_rgba(215,38,56,0.85)]" />
                            </div>
                          </motion.div>
                        </div>
                      </div>

                      {/* Polished Chrome Lower Capsule Base with Moving Specular Glint */}
                      <div className="relative overflow-hidden mx-auto w-[72%] h-3 rounded-b-xl bg-gradient-to-r from-[#A0A0A8] via-[#F8F8F8] to-[#A0A0A8] dark:from-[#2A2A34] dark:via-[#A0A0A8] dark:to-[#2A2A34] border-b border-x border-white/60 dark:border-[#E8DCC6]/35 shadow-sm flex items-center justify-center">
                        {!prefersReducedMotion && (
                          <motion.span
                            animate={{ x: ['220%', '-150%'] }}
                            transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut', delay: 1.2 }}
                            className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 dark:via-[#E8DCC6]/60 to-transparent"
                          />
                        )}
                        <span className="relative z-10 w-10 h-[1.5px] rounded-full bg-[#D8C7AD] dark:bg-[#E8DCC6]/70" />
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>

          </div>

          {/* ==================================================== */}
          {/* RIGHT (~60%): PRESERVED COGNITIVE HARMONY CONTENT    */}
          {/* ==================================================== */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Identity Header & Short Introduction */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#C92336] dark:text-[#E8DCC6] uppercase">
                <Fingerprint className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" />
                <span>COGNITIVE HARMONY</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-[#201B1C] dark:text-[#F8F8F8] tracking-tight">
                  PRATHA MORE
                </h3>
                <div className="text-xs sm:text-sm font-bold text-[#C92336] dark:text-[#D72638] font-mono tracking-wider mt-0.5">
                  AI / ML DEVELOPER
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#201B1C] dark:text-[#F8F8F8] font-medium leading-relaxed max-w-xl pt-1">
                "Driven by curiosity, creativity and the desire to turn ambitious ideas into meaningful experiences."
              </p>
            </div>

            {/* HOW I THINK: Connected Futuristic Visual Pipeline */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-[#6E6665] dark:text-[#A0A0A8] uppercase tracking-wider flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" />
                <span>HOW I THINK // COGNITIVE BLUEPRINT</span>
              </div>

              <div className="relative rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] shadow-brand-sm overflow-hidden">
                {/* Flowing Connecting Energy Conduit Line */}
                <div className="hidden sm:block absolute left-8 right-8 top-1/2 -translate-y-5 h-[2px] bg-gradient-to-r from-[#C92336] via-[#7E1C2A] to-[#D8C7AD] dark:from-[#D72638] dark:via-[#8B1E2D] dark:to-[#E8DCC6] opacity-30 pointer-events-none" />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10">
                  {mindsetStages.map((stage) => {
                    const { icon: Icon } = stage;
                    const isActive = activeMindset === stage.id || hoveredNode === stage.id;

                    return (
                      <div
                        key={stage.id}
                        onMouseEnter={() => setHoveredNode(stage.id)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onClick={() => setActiveMindset(stage.id)}
                        className={`relative p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                          isActive
                            ? 'bg-gradient-to-b from-white via-white to-[#ECE7E0] dark:from-[#1E1E24] dark:via-[#1E1E24] dark:to-[#16161B] border-[#C92336] dark:border-[#D72638] shadow-md shadow-[#C92336]/15'
                            : 'bg-white/60 dark:bg-[#16161B]/80 border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336]/50 dark:hover:border-[#D72638]/50'
                        }`}
                      >
                        <div
                          className={`absolute top-0 left-0 right-0 h-[2px] transition-colors ${
                            isActive ? 'bg-[#C92336] dark:bg-[#D72638]' : 'bg-transparent'
                          }`}
                        />

                        <div className="flex items-center justify-between mb-2">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${
                              isActive
                                ? 'bg-[#C92336]/15 dark:bg-[#D72638]/20 border-[#C92336] dark:border-[#D72638] text-[#C92336] dark:text-[#D72638]'
                                : 'bg-white dark:bg-[#1E1E24] border-[#DED6CE] dark:border-[#2A2A34] text-[#6E6665] dark:text-[#A0A0A8]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-mono font-bold text-[#6E6665] dark:text-[#A0A0A8]">
                            {stage.step}
                          </span>
                        </div>

                        <div>
                          <div
                            className={`text-xs sm:text-sm font-extrabold font-display tracking-tight transition-colors ${
                              isActive
                                ? 'text-[#C92336] dark:text-[#D72638]'
                                : 'text-[#201B1C] dark:text-[#F8F8F8]'
                            }`}
                          >
                            {stage.title}
                          </div>
                          <div className="text-xs font-mono text-[#6E6665] dark:text-[#A0A0A8] mt-0.5 leading-snug">
                            {stage.tagline}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Dynamic Contextual Holographic Feedback Readout */}
                {activeStage && (
                  <motion.div
                    key={activeStage.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 pt-3 border-t border-[#DED6CE] dark:border-[#2A2A34] flex items-center gap-2 text-xs font-mono text-[#6E6665] dark:text-[#A0A0A8]"
                  >
                    <span className="font-bold text-[#C92336] dark:text-[#D72638] uppercase tracking-wider shrink-0">
                      [{activeStage.title}]:
                    </span>
                    <span className="truncate">{activeStage.detail}</span>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Personal Philosophy Statement */}
            <div className="relative rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-[#ECE7E0]/60 via-white to-white dark:from-[#16161B] dark:via-[#1E1E24] dark:to-[#16161B] border-l-4 border-l-[#C92336] dark:border-l-[#D72638] border-y border-r border-[#DED6CE] dark:border-[#2A2A34] shadow-sm">
              <div className="flex items-start gap-3">
                <Quote className="w-4 h-4 text-[#C92336] dark:text-[#E8DCC6] shrink-0 mt-0.5 rotate-180" />
                <p className="text-sm sm:text-base font-serif italic text-[#201B1C] dark:text-[#E8DCC6] leading-relaxed">
                  "Not just interested in how things work, but in what they can become."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
