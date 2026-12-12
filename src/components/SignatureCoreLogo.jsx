import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Reusable PM Signature Core Emblem
 * Variants:
 *  - "master": Full glossy 3D geometric PM monogram, outer framing ring,
 *              tilted dual-layer holographic orbital arc, crown, and star spires.
 *  - "compact": Streamlined high-contrast monogram + primary ring + crown,
 *               optimized for small UI placements (Navbar, Footer).
 */
export default function SignatureCoreLogo({
  variant = 'compact',
  size = 36,
  className = '',
  interactive = false,
  assemblyStage = null, // null = static/normal; 'glow' | 'assemble' | 'core' | 'sweep' | 'settle'
  alt = 'Pratha More PM Signature Core Emblem'
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const prefersReducedMotion = useReducedMotion();
  const isMaster = variant === 'master';

  // Unique SVG gradient / filter IDs per instance
  const idMetalSilver = `pm-silver-${uid}`;
  const idMetalChampagne = `pm-champ-${uid}`;
  const idMetalDark = `pm-dark-${uid}`;
  const idCrimsonFacet = `pm-crimson-${uid}`;
  const idCrimsonBright = `pm-crimson-bright-${uid}`;
  const idOrbitalGrad = `pm-orbital-${uid}`;
  const idSweepGrad = `pm-sweep-${uid}`;
  const idCoreGlow = `pm-glow-${uid}`;
  const idDropShadow = `pm-shadow-${uid}`;
  const idClipMonogram = `pm-clip-${uid}`;

  // Assembly animation visibility helpers for Preloader integration
  const isAssembling = assemblyStage !== null;
  const showOuter = !isAssembling || ['assemble', 'core', 'sweep', 'settle'].includes(assemblyStage);
  const showCore = !isAssembling || ['core', 'sweep', 'settle'].includes(assemblyStage);
  const showSweep = isAssembling && assemblyStage === 'sweep';

  const svgContent = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label={alt}
      className={`overflow-visible select-none ${className}`}
    >
      <defs>
        {/* Brushed Metallic Champagne-Chrome Gradient */}
        <linearGradient id={idMetalSilver} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="22%" stopColor="#E8DCC6" />
          <stop offset="48%" stopColor="#B8B3B0" />
          <stop offset="72%" stopColor="#F5EFE6" />
          <stop offset="100%" stopColor="#6E6665" />
        </linearGradient>

        {/* Warm Champagne-Gold Rim Gradient */}
        <linearGradient id={idMetalChampagne} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7E8" />
          <stop offset="30%" stopColor="#E8DCC6" />
          <stop offset="65%" stopColor="#C4A67C" />
          <stop offset="100%" stopColor="#7A6243" />
        </linearGradient>

        {/* Obsidian Metallic Core Gradient */}
        <linearGradient id={idMetalDark} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2A262A" />
          <stop offset="50%" stopColor="#16161B" />
          <stop offset="100%" stopColor="#09090C" />
        </linearGradient>

        {/* Deep Glossy Crimson Facet Gradient */}
        <linearGradient id={idCrimsonFacet} x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#FF3B4E" />
          <stop offset="38%" stopColor="#D72638" />
          <stop offset="74%" stopColor="#8B1E2D" />
          <stop offset="100%" stopColor="#3B0A11" />
        </linearGradient>

        {/* Bright Crimson Specular Gradient */}
        <linearGradient id={idCrimsonBright} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6B78" />
          <stop offset="45%" stopColor="#D72638" />
          <stop offset="100%" stopColor="#7E1C2A" />
        </linearGradient>

        {/* Orbital Holographic Ribbon Gradient */}
        <linearGradient id={idOrbitalGrad} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#7E1C2A" stopOpacity="0.35" />
          <stop offset="28%" stopColor="#D72638" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#FFF7E8" stopOpacity="0.98" />
          <stop offset="78%" stopColor="#D8C7AD" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#8B1E2D" stopOpacity="0.3" />
        </linearGradient>

        {/* Light Sweep Sheen Gradient */}
        <linearGradient id={idSweepGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="42%" stopColor="#E8DCC6" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="58%" stopColor="#D72638" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Soft Core Crimson Radial Glow */}
        <radialGradient id={idCoreGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D72638" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#8B1E2D" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0B0B0E" stopOpacity="0" />
        </radialGradient>

        {/* Crisp Dimensional Shadow */}
        <filter id={idDropShadow} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#09090C" floodOpacity="0.55" />
        </filter>

        {/* Monogram Silhouette Clip for Specular Light Sweep */}
        <clipPath id={idClipMonogram}>
          <circle cx="100" cy="104" r="76" />
        </clipPath>
      </defs>

      {/* Subtle Ambient Core Glow (Visible behind emblem; transparent outside) */}
      <motion.circle
        cx="100"
        cy="104"
        r={isMaster ? '78' : '68'}
        fill={`url(#${idCoreGlow})`}
        initial={false}
        animate={
          isAssembling
            ? {
                opacity: assemblyStage === 'glow' ? 0.85 : showCore ? 0.65 : 0.35,
                scale: assemblyStage === 'core' ? 1.08 : 1
              }
            : { opacity: isMaster ? 0.55 : 0.38 }
        }
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />

      {/* ========================================================= */}
      {/* LAYER 1: OUTER FRAMING RING & BACK ORBITAL ARC             */}
      {/* ========================================================= */}
      <motion.g
        initial={false}
        animate={{
          opacity: showOuter ? 1 : 0,
          scale: showOuter ? 1 : 0.86,
          rotate: isAssembling && !showOuter ? -16 : 0
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '100px 104px' }}
      >
        {/* Outer Precision Framing Ring */}
        <circle
          cx="100"
          cy="104"
          r="64"
          fill="none"
          stroke={`url(#${idMetalChampagne})`}
          strokeWidth={isMaster ? '3.4' : '4.2'}
          strokeDasharray="192 24 166 22"
          strokeLinecap="round"
        />

        {/* Inner Fine Crimson Ring Trim */}
        <circle
          cx="100"
          cy="104"
          r="59"
          fill="none"
          stroke={`url(#${idCrimsonFacet})`}
          strokeWidth={isMaster ? '1.3' : '1.6'}
          strokeOpacity="0.82"
        />

        {/* Tilted Holographic Orbital Ring — Back Arc (Master Only) */}
        {isMaster && (
          <g transform="rotate(-22 100 104)">
            <path
              d="M 18 104 A 82 24 0 0 1 182 104"
              fill="none"
              stroke={`url(#${idOrbitalGrad})`}
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M 24 103 A 76 20 0 0 1 176 103"
              fill="none"
              stroke="#E8DCC6"
              strokeWidth="0.8"
              strokeOpacity="0.45"
            />
          </g>
        )}
      </motion.g>

      {/* ========================================================= */}
      {/* LAYER 2: SCULPTED INTERTWINED PM MONOGRAM + STAR SPIRES   */}
      {/* ========================================================= */}
      <motion.g
        filter={isMaster ? `url(#${idDropShadow})` : undefined}
        initial={false}
        animate={{
          opacity: showCore ? 1 : 0,
          scale: showCore ? 1 : 0.9
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '100px 104px' }}
      >
        {/* Top 4-Point Crimson Star Spire (Axis Crest) */}
        <g>
          <path
            d="M 100 14 L 106.5 34 L 100 50 L 93.5 34 Z"
            fill={`url(#${idCrimsonFacet})`}
            stroke={`url(#${idMetalChampagne})`}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M 100 16 L 100 48 L 94.5 34 Z" fill="#FF4D5E" fillOpacity="0.55" />
          <path d="M 88 34 L 100 31.2 L 112 34 L 100 36.8 Z" fill="#E8DCC6" />
        </g>

        {/* ------------------------------------------------------- */}
        {/* LEFT & UPPER CURVED "P" SCULPTED BEVEL STRUCTURE        */}
        {/* ------------------------------------------------------- */}
        {/* P Main Obsidian Metallic Core Body */}
        <path
          d="M 41 54
             L 86 50
             C 117 48, 128 65, 123 86
             C 119 102, 101 110, 79 111
             L 68 128
             L 53 163
             L 51 124
             L 64 88
             L 85 88
             C 99 88, 106 82, 106 74
             C 106 66, 98 63, 82 63
             L 52 64 Z"
          fill={`url(#${idMetalDark})`}
          stroke={`url(#${idMetalChampagne})`}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* P Sculpted Metallic Chrome Top & Left Bevel Highlight */}
        <path
          d="M 41 54
             L 86 50
             C 113 48, 124 61, 123 76
             C 117 64, 104 59, 84 59
             L 50 61 Z"
          fill={`url(#${idMetalSilver})`}
        />
        <path
          d="M 67 64 L 77 64 L 64 118 L 53 163 L 51 124 Z"
          fill={`url(#${idMetalSilver})`}
        />

        {/* P Inner Glossy Crimson Counter & Lower Neck Facet */}
        <path
          d="M 74 64
             L 87 64
             C 104 64, 111 71, 108 81
             C 105 91, 93 96, 75 96
             L 69 96
             L 72 87
             L 85 87
             C 96 87, 101 82, 100 75
             C 99 69, 92 67, 74 67 Z"
          fill={`url(#${idCrimsonFacet})`}
        />
        <path
          d="M 69 111 L 96 109 L 80 128 L 59 148 Z"
          fill={`url(#${idCrimsonFacet})`}
          opacity="0.92"
        />

        {/* ------------------------------------------------------- */}
        {/* INTERLOCKED RIGHT "M" SCULPTED STRUCTURE                */}
        {/* ------------------------------------------------------- */}
        {/* M Main Metallic Core Body */}
        <path
          d="M 76 118
             L 99 102
             L 120 123
             L 156 82
             L 147 161
             L 131 142
             L 138 112
             L 119 135
             L 99 118
             L 78 134 Z"
          fill={`url(#${idMetalDark})`}
          stroke={`url(#${idMetalChampagne})`}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* M Silver-Champagne Outer Diagonal Crest & Left Wing */}
        <path
          d="M 76 118 L 99 102 L 120 123 L 116 129 L 99 112 L 80 126 Z"
          fill={`url(#${idMetalSilver})`}
        />
        <path
          d="M 120 123 L 156 82 L 143 114 L 119 135 Z"
          fill={`url(#${idMetalSilver})`}
        />

        {/* M Deep Glossy Crimson Right Wing & Leg Facet */}
        <path
          d="M 156 82 L 147 161 L 132 143 L 140 107 Z"
          fill={`url(#${idCrimsonFacet})`}
        />
        <path
          d="M 152 93 L 147 154 L 141 145 L 145 104 Z"
          fill={`url(#${idCrimsonBright})`}
          opacity="0.7"
        />

        {/* Central Vertical Connector Stem & Mid Crimson Star */}
        <path
          d="M 100 109 L 105.5 130 L 100 153 L 94.5 130 Z"
          fill={`url(#${idCrimsonFacet})`}
          stroke={`url(#${idMetalChampagne})`}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M 90 130 L 100 127.5 L 110 130 L 100 132.5 Z" fill="#E8DCC6" />

        {/* Bottom Anchor 4-Point Crimson Star Spire */}
        <g>
          <path
            d="M 100 157 L 105.5 171 L 100 186 L 94.5 171 Z"
            fill={`url(#${idCrimsonFacet})`}
            stroke={`url(#${idMetalChampagne})`}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path d="M 90 171 L 100 168.8 L 110 171 L 100 173.2 Z" fill="#E8DCC6" />
        </g>

        {/* ------------------------------------------------------- */}
        {/* ROYAL SIGNATURE CROWN (Upper-Left Crest of P)           */}
        {/* ------------------------------------------------------- */}
        <g transform="translate(65 37) rotate(-18)">
          {/* Crown Base Arc */}
          <path
            d="M -17 7 C -10 10, 10 10, 17 7 L 15 11 C 8 13.5, -8 13.5, -15 11 Z"
            fill={`url(#${idMetalChampagne})`}
            stroke="#16161B"
            strokeWidth="0.8"
          />
          {/* Sculpted Crown Body & Peaks */}
          <path
            d="M -16 7 L -20 -6 L -9 0 L 0 -11 L 9 0 L 20 -6 L 16 7 C 7 9.5, -7 9.5, -16 7 Z"
            fill={`url(#${idMetalChampagne})`}
            stroke="#2B241E"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          {/* Crown Tips */}
          <circle cx="-20" cy="-7" r="1.5" fill="#FFF7E8" />
          <circle cx="0" cy="-12.2" r="1.8" fill="#FFF7E8" />
          <circle cx="20" cy="-7" r="1.5" fill="#FFF7E8" />
          {/* Crown Center Glossy Crimson Gem */}
          <path
            d="M 0 -5 L 3.8 1 L 0 5.5 L -3.8 1 Z"
            fill={`url(#${idCrimsonBright})`}
            stroke="#FFF7E8"
            strokeWidth="0.65"
          />
        </g>
      </motion.g>

      {/* ========================================================= */}
      {/* LAYER 3: MASTER FRONT HOLOGRAPHIC ORBITAL ARC             */}
      {/* Sweeps cleanly in front of the PM lower frame for depth   */}
      {/* ========================================================= */}
      {isMaster && (
        <motion.g
          initial={false}
          animate={{
            opacity: showOuter ? 1 : 0,
            scale: showOuter ? 1 : 0.88
          }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '100px 104px' }}
        >
          <g transform="rotate(-22 100 104)">
            <path
              d="M 18 104 A 82 24 0 0 0 182 104"
              fill="none"
              stroke={`url(#${idOrbitalGrad})`}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M 28 106 A 74 21 0 0 0 174 106"
              fill="none"
              stroke="#FFF7E8"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            {/* Orbital Specular Node */}
            <circle cx="174" cy="103" r="2.2" fill="#FFF7E8" />
            <circle cx="174" cy="103" r="4.5" fill="#D72638" fillOpacity="0.35" />
          </g>
        </motion.g>
      )}

      {/* ========================================================= */}
      {/* LAYER 4: CINEMATIC SPECULAR LIGHT SWEEP (HOVER/PRELOADER) */}
      {/* ========================================================= */}
      {!prefersReducedMotion && (
        <g clipPath={`url(#${idClipMonogram})`} className="pointer-events-none">
          {isAssembling ? (
            <motion.rect
              x="-80"
              y="0"
              width="70"
              height="220"
              fill={`url(#${idSweepGrad})`}
              transform="rotate(24 100 100)"
              initial={{ x: -90, opacity: 0 }}
              animate={
                showSweep
                  ? { x: 240, opacity: [0, 1, 0.9, 0] }
                  : { x: -90, opacity: 0 }
              }
              transition={{ duration: 0.75, ease: 'easeInOut' }}
            />
          ) : interactive ? (
            <rect
              x="-95"
              y="-10"
              width="65"
              height="230"
              fill={`url(#${idSweepGrad})`}
              transform="rotate(24 100 100)"
              className="opacity-0 group-hover:opacity-100 group-hover:translate-x-[270px] transition-all duration-700 ease-in-out"
            />
          ) : null}
        </g>
      )}
    </svg>
  );

  // When interactive (Navbar / Footer), add subtle 3D perspective tilt on hover
  if (interactive && !prefersReducedMotion && !isAssembling) {
    return (
      <motion.div
        whileHover={{
          scale: 1.06,
          rotateY: 10,
          rotateX: -6
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        style={{ perspective: 500, transformStyle: 'preserve-3d' }}
        className="inline-flex items-center justify-center shrink-0"
      >
        {svgContent}
      </motion.div>
    );
  }

  return (
    <div className="inline-flex items-center justify-center shrink-0">
      {svgContent}
    </div>
  );
}
