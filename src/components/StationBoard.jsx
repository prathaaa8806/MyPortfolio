import React, { useId, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const RESTING_TILT = { rx: 4, ry: -8 };

export default function StationBoard({ title, stationNumber }) {
  const prefersReducedMotion = useReducedMotion();
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const stageRef = useRef(null);

  const [tilt, setTilt] = useState(RESTING_TILT);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    setTilt({
      rx: Number((RESTING_TILT.rx - ny * 8).toFixed(2)),
      ry: Number((RESTING_TILT.ry + nx * 11).toFixed(2))
    });
  };

  const handleMouseEnter = () => {
    if (!prefersReducedMotion) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt(RESTING_TILT);
  };

  const transformStyle = prefersReducedMotion
    ? 'rotateX(4deg) rotateY(-8deg)'
    : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;

  return (
    <div
      ref={stageRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[220px] sm:w-[280px] select-none"
      style={{ perspective: '920px' }}
    >
      {/* Hooded Station Lamp Mounted Above Board */}
      <div className="relative z-20 flex justify-center -mb-[3px] pointer-events-none" aria-hidden="true">
        <svg
          width="84"
          height="24"
          viewBox="0 0 84 24"
          className="overflow-visible block drop-shadow-[0_3px_5px_rgba(0,0,0,0.45)]"
        >
          <defs>
            <linearGradient id={`${uid}-arm`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1B1D24" />
              <stop offset="45%" stopColor="#656B7A" />
              <stop offset="100%" stopColor="#23262F" />
            </linearGradient>
            <linearGradient id={`${uid}-hood`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B3E49" />
              <stop offset="55%" stopColor="#1E1C23" />
              <stop offset="100%" stopColor="#121016" />
            </linearGradient>
            <radialGradient id={`${uid}-bulb`} cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="45%" stopColor="#F5CA7B" />
              <stop offset="100%" stopColor="#C9A45C" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Curved Steel Mounting Bracket */}
          <path
            d="M42 22 C42 10, 42 5, 42 4"
            stroke={`url(#${uid}-arm)`}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="35" y="19" width="14" height="4" rx="1.2" fill="#2A2630" stroke="#C9A45C" strokeWidth="0.6" />

          {/* Hooded Shade */}
          <path
            d="M23 14 C25 7, 32 4, 42 4 C52 4, 59 7, 61 14 Z"
            fill={`url(#${uid}-hood)`}
            stroke="#C9A45C"
            strokeWidth="0.75"
          />
          <ellipse cx="42" cy="14" rx="19" ry="2.2" fill="#121016" stroke="#8C6E36" strokeWidth="0.6" />

          {/* Warm Filament Glow */}
          <ellipse cx="42" cy="15.2" rx="10" ry="3.2" fill={`url(#${uid}-bulb)`} />
        </svg>
      </div>

      {/* 3D Tilted Station Signboard Slab (Visible 10px Right & Bottom Edges) */}
      <div
        className="relative z-10 pr-[10px] pb-[10px]"
        style={{
          transform: transformStyle,
          transformStyle: 'preserve-3d',
          transition: isHovered ? 'transform 90ms ease-out' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      >
        {/* 10px Right Metallic Thickness Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[4px] right-0 bottom-[10px] w-[10px] rounded-tr-[5px] rounded-br-[4px]"
          style={{
            background:
              'linear-gradient(180deg, #7B5C28 0%, #523E1B 24%, #312515 76%, #221A11 100%)',
            boxShadow: 'inset 1px 0 0 rgba(232,207,143,0.28), inset -1px 0 2px rgba(0,0,0,0.75)',
            transform: 'skewY(45deg)',
            transformOrigin: 'top left'
          }}
        />

        {/* 10px Bottom Metallic Thickness Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[4px] right-[10px] bottom-0 h-[10px] rounded-bl-[5px] rounded-br-[4px]"
          style={{
            background:
              'linear-gradient(90deg, #3A2C16 0%, #6D5123 48%, #473619 100%)',
            boxShadow: 'inset 0 1px 0 rgba(232,207,143,0.22), inset 0 -1px 2px rgba(0,0,0,0.8)',
            transform: 'skewX(45deg)',
            transformOrigin: 'top left'
          }}
        />

        {/* Front Bevelled Antique-Gold Metal Frame */}
        <div
          className="relative rounded-lg p-[4px] shadow-[8px_14px_22px_-6px_rgba(0,0,0,0.58)]"
          style={{
            background:
              'linear-gradient(145deg, #DFBE7B 0%, #B89146 28%, #826128 65%, #CFA85B 100%)',
            boxShadow:
              '0 14px 24px -8px rgba(0,0,0,0.62), inset 0 1px 1px rgba(255,244,214,0.55), inset 0 -1px 1px rgba(45,30,10,0.75)'
          }}
        >
          {/* 4 Corner Rivets */}
          {[
            'top-[2.5px] left-[2.5px]',
            'top-[2.5px] right-[2.5px]',
            'bottom-[2.5px] left-[2.5px]',
            'bottom-[2.5px] right-[2.5px]'
          ].map((posClass, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className={`pointer-events-none absolute ${posClass} z-20 w-[6px] h-[6px] rounded-full border border-[#3E2C11]`}
              style={{
                background: 'radial-gradient(circle at 32% 30%, #FFF2CA 0%, #C9A45C 48%, #5D431A 100%)',
                boxShadow: '0 1px 1px rgba(0,0,0,0.7)'
              }}
            />
          ))}

          {/* Recessed Dark Enamel Face */}
          <div
            className="relative rounded-[4px] overflow-hidden border border-[#2C2113]"
            style={{
              background: 'linear-gradient(180deg, #211B27 0%, #17131A 54%, #100C13 100%)',
              boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.85), inset 0 -1px 2px rgba(0,0,0,0.65)'
            }}
          >
            {/* Warm Conical Glow Cast by Hooded Lamp Above */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-[170px] sm:w-[215px] h-[44px] opacity-80"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(255,216,138,0.22) 0%, rgba(232,191,112,0.08) 48%, transparent 78%)'
              }}
            />

            {/* Fine Enamel Micro-Grain SVG Overlay */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.075] mix-blend-overlay"
            >
              <filter id={`${uid}-grain`}>
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.9"
                  numOctaves="2"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter={`url(#${uid}-grain)`} />
            </svg>

            {/* Single Clean Diagonal Light Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(118deg, transparent 28%, rgba(255,244,218,0.095) 37%, rgba(255,244,218,0.025) 43%, transparent 53%)'
              }}
            />

            {/* Sharp Embossed Champagne Gold Typography */}
            <div className="relative z-10 px-3 sm:px-3.5 py-2.5 flex items-center justify-between gap-2 text-[#E8CF8F]">
              <h2
                className="text-[15px] sm:text-[19px] font-extrabold font-display tracking-tight uppercase leading-none truncate"
                style={{
                  textShadow:
                    '0 1px 0 rgba(255,244,214,0.24), 0 -1px 1px rgba(0,0,0,0.88), 0 2px 4px rgba(0,0,0,0.75)'
                }}
              >
                {title}
              </h2>
              <span
                className="text-[11px] font-extrabold tracking-wider px-1.5 py-0.5 rounded border border-[#C9A45C]/90 text-[#E8CF8F] bg-[#120E15]/80 shrink-0"
                style={{
                  textShadow: '0 -1px 0 rgba(0,0,0,0.85), 0 1px 1px rgba(255,244,214,0.2)',
                  boxShadow: 'inset 0 1px 1px rgba(0,0,0,0.75), 0 1px 0 rgba(255,244,214,0.12)'
                }}
              >
                {stationNumber}
              </span>
            </div>

            {/* Thin Crimson Livery Stripe */}
            <div
              aria-hidden="true"
              className="relative z-10 h-[3px] w-full"
              style={{
                background: 'linear-gradient(90deg, #9C1B2B 0%, #C92336 50%, #8E1726 100%)',
                boxShadow: '0 -1px 2px rgba(0,0,0,0.5)'
              }}
            />
          </div>
        </div>
      </div>

      {/* Round Steel Poles, Bolted Base Plates & Platform Edge */}
      <div className="relative -mt-[8px] pr-[10px] flex flex-col items-center pointer-events-none" aria-hidden="true">
        {/* Two Round Steel Poles */}
        <div className="w-full px-7 sm:px-9 flex items-end justify-between">
          {[0, 1].map((poleIdx) => (
            <div key={poleIdx} className="flex flex-col items-center">
              {/* Top Steel Collar Socket */}
              <span className="w-[12px] h-[3px] rounded-t-[2px] bg-[#2D3039] border-x border-t border-[#4B505E]" />

              {/* Cylindrical Shaded Steel Pole */}
              <span
                className="w-[8px] h-[22px]"
                style={{
                  background:
                    'linear-gradient(90deg, #16181E 0%, #4E5463 32%, #8F96A7 50%, #393D49 78%, #15171C 100%)',
                  boxShadow: '2px 2px 4px rgba(0,0,0,0.45)'
                }}
              />

              {/* Bolted Steel Base Plate */}
              <div
                className="relative w-[22px] h-[5px] rounded-t-[2px] border border-[#16181E] flex items-center justify-between px-[3px]"
                style={{
                  background: 'linear-gradient(180deg, #626877 0%, #2C303A 100%)',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.55)'
                }}
              >
                <span className="w-[2.5px] h-[2.5px] rounded-full bg-[#C9A45C]" />
                <span className="w-[2.5px] h-[2.5px] rounded-full bg-[#C9A45C]" />
              </div>
            </div>
          ))}
        </div>

        {/* Short Platform Edge Plinth */}
        <div
          className="relative w-[196px] sm:w-[244px] h-[9px] rounded-[3px] border border-[#1C1A20] overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #4B4952 0%, #323038 55%, #232127 100%)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.16)'
          }}
        >
          {/* Thin Platform Coping / Tactile Safety Strip */}
          <div
            className="h-[2px] w-full opacity-80"
            style={{
              background: 'linear-gradient(90deg, #A98643 0%, #D8C7AD 50%, #A98643 100%)'
            }}
          />
        </div>

        {/* Soft Ground Shadow */}
        <div
          className="w-[184px] sm:w-[232px] h-[6px] -mt-[1px] rounded-full blur-[3px] opacity-60"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.75) 0%, transparent 74%)'
          }}
        />
      </div>
    </div>
  );
}
