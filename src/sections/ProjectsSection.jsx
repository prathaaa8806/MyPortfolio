import React, { useId } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import StationWrapper from '../components/StationWrapper';

const PROJECT_BLUEPRINT_META = {
  aether: {
    githubUrl: 'https://github.com/prathaaa8806/Aether',
    shortLine: 'Voice-enabled AI desktop assistant for Windows.',
    drawingCode: 'DWG-01',
    pipelineSteps: ['Voice + Alt+S Screen', '.NET 8 Core + Groq API', 'WPF HUD + Ghost Agent']
  },
  aurevix: {
    githubUrl: 'https://github.com/prathaaa8806/Aurevix',
    shortLine: 'Control desktop operations through hand gestures and voice commands.',
    drawingCode: 'DWG-02',
    pipelineSteps: ['Webcam + Voice', 'MediaPipe 21 Landmarks', 'PySide6 Desktop HUD']
  },
  qadapt: {
    githubUrl: 'https://github.com/prathaaa8806/EDITH',
    shortLine: 'Predict queue bottlenecks and wait times using ML models.',
    drawingCode: 'DWG-03',
    pipelineSteps: ['Arrival Logs', 'ML Forecasting', 'Streamlit Dashboard']
  },
  acrematrix: {
    githubUrl: 'https://github.com/prathaaa8806/AcreMatrix',
    shortLine: 'Estimate property prices with ML and local Ollama explanations.',
    drawingCode: 'DWG-04',
    pipelineSteps: ['React + MERN API', 'Regression Model', 'Ollama Rationale']
  },
  'loop-of-legends': {
    githubUrl: 'https://github.com/prathaaa8806/loop-of-legends',
    shortLine: 'Fantasy RPG platform with realm map, codex, and mini-games.',
    drawingCode: 'DWG-05',
    pipelineSteps: ['HTML5 Canvas', 'JS Engine + Codex', 'LocalStorage State']
  }
};

// Slight paper wear & uneven deckled silhouette; bottom-right angled back slightly for curl
const WORN_BLUEPRINT_CLIP =
  'polygon(0.35% 0.9%, 18% 0.15%, 48% 0.45%, 81% 0.15%, 99.5% 0.7%, 99.85% 32%, 99.45% 68%, 99.7% 94.5%, 96.8% 99.5%, 64% 99.45%, 31% 99.8%, 0.6% 99.3%, 0.15% 62%, 0.45% 26%)';

const SOFT_WHITE_INK = {
  color: 'rgba(248, 237, 235, 0.94)',
  textShadow: '0 0 0.65px rgba(248, 237, 235, 0.28)'
};

function BlueprintLineSchematic({ projectId }) {
  // Soft white drafting ink line diagrams drawn from repo/data facts + small dimension rules
  if (projectId === 'aether') {
    return (
      <svg
        viewBox="0 0 420 112"
        className="w-full h-[94px] sm:h-[104px] block"
        aria-hidden="true"
      >
        <g stroke="#F8EDEB" strokeOpacity="0.9" fill="none" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          {/* Top drafting dimension line */}
          <line x1="10" y1="6" x2="409" y2="6" strokeOpacity="0.38" strokeWidth="0.9" />
          <line x1="10" y1="3" x2="10" y2="9" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="210" y1="3" x2="210" y2="9" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="409" y1="3" x2="409" y2="9" strokeOpacity="0.5" strokeWidth="0.9" />

          {/* Speech Input & Alt+S Screen Capture */}
          <rect x="10" y="18" width="84" height="34" rx="2" strokeDasharray="3 2" />
          <path d="M24 35 L33 35 L38 26 L44 43 L50 24 L56 40 L61 35 L78 35" />
          <rect x="10" y="62" width="84" height="34" rx="2" />
          <rect x="19" y="69" width="26" height="16" opacity="0.9" />
          <line x1="52" y1="73" x2="84" y2="73" />
          <line x1="52" y1="81" x2="77" y2="81" />

          {/* Connectors into .NET 8 Core Engine */}
          <line x1="94" y1="35" x2="148" y2="51" />
          <line x1="94" y1="79" x2="148" y2="65" />
          <polygon points="146,47 153,52 145,54" fill="#F8EDEB" fillOpacity="0.9" />
          <polygon points="146,62 153,64 145,69" fill="#F8EDEB" fillOpacity="0.9" />

          {/* .NET 8 + Groq Core Hub */}
          <rect x="155" y="18" width="110" height="78" rx="3" />
          <circle cx="210" cy="57" r="24" strokeDasharray="4 2" />
          <circle cx="210" cy="57" r="13" />
          <circle cx="210" cy="57" r="4" fill="#F8EDEB" fillOpacity="0.9" />
          <line x1="178" y1="57" x2="197" y2="57" />
          <line x1="223" y1="57" x2="242" y2="57" />

          {/* Outputs: WPF HUD Telemetry & Ghost Agent Workspace Dossier */}
          <path d="M265 45 L310 34" />
          <path d="M265 69 L310 80" />
          <polygon points="308,30 315,33 309,38" fill="#F8EDEB" fillOpacity="0.9" />
          <polygon points="308,76 315,81 307,84" fill="#F8EDEB" fillOpacity="0.9" />

          <rect x="317" y="18" width="92" height="33" rx="2" />
          <rect x="326" y="26" width="28" height="16" />
          <line x1="362" y1="29" x2="399" y2="29" />
          <line x1="362" y1="37" x2="391" y2="37" />

          <rect x="317" y="62" width="92" height="34" rx="2" strokeDasharray="3 2" />
          <line x1="327" y1="72" x2="398" y2="72" />
          <line x1="327" y1="80" x2="388" y2="80" />
          <line x1="327" y1="88" x2="372" y2="88" />
        </g>
      </svg>
    );
  }

  if (projectId === 'aurevix') {
    return (
      <svg
        viewBox="0 0 360 108"
        className="w-full h-[86px] sm:h-[94px] block"
        aria-hidden="true"
      >
        <g stroke="#F8EDEB" strokeOpacity="0.9" fill="none" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <line x1="10" y1="5" x2="350" y2="5" strokeOpacity="0.38" strokeWidth="0.9" />
          <line x1="10" y1="2" x2="10" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="181" y1="2" x2="181" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="350" y1="2" x2="350" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />

          <rect x="10" y="16" width="76" height="34" rx="2" strokeDasharray="3 2" opacity="0.9" />
          <circle cx="48" cy="33" r="9" />
          <circle cx="48" cy="33" r="3.2" fill="#F8EDEB" fillOpacity="0.9" />
          <rect x="10" y="60" width="76" height="34" rx="2" opacity="0.9" />
          <path d="M24 77 L32 77 L37 69 L43 85 L49 66 L55 83 L60 77 L72 77" />

          <path d="M86 33 L124 49" />
          <path d="M86 77 L124 64" />
          <polygon points="122,46 128,50 121,52" fill="#F8EDEB" fillOpacity="0.9" />
          <polygon points="122,61 128,63 121,67" fill="#F8EDEB" fillOpacity="0.9" />

          <rect x="130" y="14" width="102" height="82" rx="3" />
          <circle cx="181" cy="80" r="2.8" fill="#F8EDEB" fillOpacity="0.9" />
          <path d="M181 80 L160 64 L151 52" />
          <path d="M181 80 L169 50 L166 29" />
          <path d="M181 80 L181 46 L181 24" />
          <path d="M181 80 L193 50 L197 29" />
          <path d="M181 80 L203 58 L209 41" />
          {[
            [160, 64], [151, 52], [169, 50], [166, 29], [181, 46], [181, 24],
            [193, 50], [197, 29], [203, 58], [209, 41]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2" fill="#F8EDEB" fillOpacity="0.9" />
          ))}

          <line x1="232" y1="56" x2="266" y2="56" />
          <polygon points="264,52 271,56 264,60" fill="#F8EDEB" fillOpacity="0.9" />

          <rect x="274" y="20" width="76" height="62" rx="3" />
          <line x1="274" y1="32" x2="350" y2="32" opacity="0.75" />
          <rect x="283" y="40" width="32" height="20" strokeDasharray="2 2" />
          <line x1="322" y1="43" x2="341" y2="43" />
          <line x1="322" y1="51" x2="341" y2="51" />
          <path d="M300 82 L324 82 M312 82 L312 90 M298 90 L326 90" />
        </g>
      </svg>
    );
  }

  if (projectId === 'qadapt') {
    return (
      <svg
        viewBox="0 0 300 102"
        className="w-full h-[86px] sm:h-[94px] block"
        aria-hidden="true"
      >
        <g stroke="#F8EDEB" strokeOpacity="0.9" fill="none" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <line x1="10" y1="5" x2="290" y2="5" strokeOpacity="0.38" strokeWidth="0.9" />
          <line x1="10" y1="2" x2="10" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="150" y1="2" x2="150" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="290" y1="2" x2="290" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />

          <rect x="10" y="21" width="64" height="62" rx="2" strokeDasharray="3 2" />
          {[22, 34, 46, 58].map((x) => (
            <g key={x}>
              <circle cx={x} cy="44" r="3" />
              <path d={`M${x - 4} 58 C${x - 4} 52, ${x + 4} 52, ${x + 4} 58`} />
            </g>
          ))}
          <line x1="74" y1="52" x2="98" y2="52" />
          <polygon points="96,48 103,52 96,56" fill="#F8EDEB" fillOpacity="0.9" />

          <rect x="105" y="16" width="88" height="72" rx="2" />
          <line x1="117" y1="76" x2="181" y2="76" opacity="0.7" />
          <line x1="117" y1="76" x2="117" y2="26" opacity="0.7" />
          <path d="M120 70 C136 66, 144 42, 156 46 C167 49, 173 31, 180 29" strokeWidth="1.7" />
          {[
            [124, 68], [138, 55], [154, 47], [169, 38], [178, 31]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2" fill="#F8EDEB" fillOpacity="0.9" />
          ))}

          <line x1="193" y1="52" x2="216" y2="52" />
          <polygon points="214,48 221,52 214,56" fill="#F8EDEB" fillOpacity="0.9" />

          <rect x="223" y="20" width="67" height="64" rx="2" />
          {[
            [233, 55, 20], [244, 44, 31], [255, 35, 40], [266, 48, 27], [277, 40, 35]
          ].map(([x, y, h], idx) => (
            <rect key={idx} x={x} y={y} width="6" height={h} fill="#F8EDEB" fillOpacity="0.22" />
          ))}
        </g>
      </svg>
    );
  }

  if (projectId === 'acrematrix') {
    return (
      <svg
        viewBox="0 0 320 102"
        className="w-full h-[86px] sm:h-[94px] block"
        aria-hidden="true"
      >
        <g stroke="#F8EDEB" strokeOpacity="0.9" fill="none" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <line x1="16" y1="5" x2="308" y2="5" strokeOpacity="0.38" strokeWidth="0.9" />
          <line x1="16" y1="2" x2="16" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="152" y1="2" x2="152" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="308" y1="2" x2="308" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />

          <path d="M16 52 L46 26 L76 52" />
          <rect x="24" y="52" width="44" height="34" />
          <rect x="39" y="63" width="14" height="23" opacity="0.85" />
          <line x1="78" y1="54" x2="104" y2="54" />
          <polygon points="102,50 108,54 102,58" fill="#F8EDEB" fillOpacity="0.9" />

          <rect x="110" y="16" width="84" height="42" rx="2" />
          <line x1="120" y1="30" x2="184" y2="30" opacity="0.7" />
          <line x1="120" y1="40" x2="170" y2="40" opacity="0.7" />
          <line x1="152" y1="58" x2="152" y2="69" />
          <ellipse cx="152" cy="73" rx="26" ry="5.5" />
          <path d="M126 73 L126 88 C126 92, 178 92, 178 88 L178 73" />

          <path d="M194 37 L224 30" />
          <path d="M194 46 L224 74" />
          <polygon points="222,27 228,29 222,33" fill="#F8EDEB" fillOpacity="0.9" />
          <polygon points="222,70 228,75 220,76" fill="#F8EDEB" fillOpacity="0.9" />

          <rect x="230" y="16" width="78" height="32" rx="2" />
          <path d="M240 38 L254 32 L268 34 L296 23" />

          <rect x="230" y="58" width="78" height="34" rx="2" strokeDasharray="3 2" />
          <line x1="240" y1="68" x2="296" y2="68" />
          <line x1="240" y1="76" x2="288" y2="76" />
          <line x1="240" y1="84" x2="274" y2="84" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 102"
      className="w-full h-[86px] sm:h-[94px] block"
      aria-hidden="true"
    >
      <g stroke="#F8EDEB" strokeOpacity="0.9" fill="none" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="306" y2="5" strokeOpacity="0.38" strokeWidth="0.9" />
        <line x1="12" y1="2" x2="12" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />
        <line x1="172" y1="2" x2="172" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />
        <line x1="306" y1="2" x2="306" y2="8" strokeOpacity="0.5" strokeWidth="0.9" />

        <rect x="12" y="18" width="92" height="70" rx="2" />
        <path d="M24 72 C40 44, 56 62, 72 34 C80 24, 90 28, 94 38" strokeDasharray="3 2" />
        <circle cx="24" cy="72" r="3" fill="#F8EDEB" fillOpacity="0.9" />
        <circle cx="72" cy="34" r="3" fill="#F8EDEB" fillOpacity="0.9" />
        <path d="M84 24 L92 24 M88 20 L88 28" />

        <line x1="104" y1="53" x2="128" y2="53" />
        <polygon points="126,49 132,53 126,57" fill="#F8EDEB" fillOpacity="0.9" />

        <rect x="135" y="21" width="44" height="58" rx="2" transform="rotate(-5 157 50)" />
        <rect x="150" y="25" width="44" height="58" rx="2" fill="#320C14" />
        <polygon points="172,38 179,52 172,66 165,52" />

        <line x1="196" y1="53" x2="220" y2="53" />
        <polygon points="218,49 224,53 218,57" fill="#F8EDEB" fillOpacity="0.9" />

        <rect x="226" y="24" width="80" height="56" rx="2" strokeDasharray="3 2" />
        <rect x="238" y="33" width="56" height="13" />
        <line x1="238" y1="56" x2="292" y2="56" />
        <line x1="238" y1="66" x2="278" y2="66" />
      </g>
    </svg>
  );
}

function BrassDraftingPin({ side }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-2 ${
        side === 'left' ? 'left-5' : 'right-5'
      } z-30 flex items-center justify-center`}
    >
      {/* Long Directional Lamp Shadow Onto Paper */}
      <span
        className="absolute top-2.5 left-1.5 w-6 h-2.5 rounded-full blur-[1.5px] opacity-75"
        style={{
          transform: 'rotate(24deg)',
          background: 'radial-gradient(ellipse at left, rgba(8,2,4,0.88) 0%, transparent 82%)'
        }}
      />
      {/* Brass Collar Flange */}
      <span
        className="relative w-5 h-5 rounded-full flex items-center justify-center border border-[#4D3815] shadow-[0_3px_5px_rgba(0,0,0,0.8)]"
        style={{
          background:
            'linear-gradient(135deg, #D5B36E 0%, #8C692B 60%, #4E3914 100%)'
        }}
      >
        {/* Domed Brass Pin Head Highlight */}
        <span
          className="w-3.5 h-3.5 rounded-full border border-[#6E5220]"
          style={{
            background:
              'radial-gradient(circle at 30% 28%, #FFF8DE 0%, #E8CF8F 44%, #9E7835 86%, #5D441A 100%)',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.65)'
          }}
        />
      </span>
    </div>
  );
}

function DeskRulerAndPencil({ uid }) {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 px-5 sm:px-8 lg:px-10 pt-2 pb-4 flex items-center justify-end gap-5 pointer-events-none select-none overflow-hidden"
    >
      {/* Steel / Brass Drafting Ruler Resting Below Sheets */}
      <svg
        width="250"
        height="26"
        viewBox="0 0 250 26"
        className="shrink-0 drop-shadow-[0_6px_8px_rgba(0,0,0,0.75)]"
        style={{ transform: 'rotate(-1.2deg)' }}
      >
        <defs>
          <linearGradient id={`${uid}-ruler-body`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D542B" />
            <stop offset="45%" stopColor="#4A381D" />
            <stop offset="100%" stopColor="#2D2212" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="246" height="21" rx="2" fill={`url(#${uid}-ruler-body)`} stroke="#C9A45C" strokeWidth="0.9" />
        {/* Brass Bevel Scale Edge */}
        <rect x="2" y="2" width="246" height="4.5" fill="#C9A45C" opacity="0.45" />
        {/* Precision Millimeter / Centimeter Ticks */}
        {Array.from({ length: 48 }).map((_, i) => {
          const x = 10 + i * 4.8;
          const isMajor = i % 5 === 0;
          return (
            <line
              key={i}
              x1={x}
              y1="2"
              x2={x}
              y2={isMajor ? '12' : '8'}
              stroke="#E8CF8F"
              strokeOpacity={isMajor ? '0.85' : '0.45'}
              strokeWidth={isMajor ? '1.1' : '0.75'}
            />
          );
        })}
        <circle cx="236" cy="14" r="2.6" fill="#121113" stroke="#C9A45C" strokeWidth="0.7" />
      </svg>

      {/* Hexagonal Wood & Graphite Drafting Pencil Beside Ruler */}
      <svg
        width="176"
        height="18"
        viewBox="0 0 176 18"
        className="hidden sm:block shrink-0 drop-shadow-[0_6px_8px_rgba(0,0,0,0.78)]"
        style={{ transform: 'rotate(2.4deg)' }}
      >
        {/* Eraser Ferrule */}
        <rect x="2" y="5" width="12" height="8" rx="1.5" fill="#7E1C2A" />
        <rect x="14" y="4.5" width="10" height="9" fill="#C9A45C" />
        {/* Faceted Wood & Crimson Paint Barrel */}
        <rect x="24" y="4.5" width="124" height="9" fill="#5E1924" />
        <rect x="24" y="4.5" width="124" height="3" fill="#8C2A39" />
        <rect x="24" y="10.5" width="124" height="3" fill="#3B0D14" />
        {/* Sharpened Cedar Cone + Graphite Lead Tip */}
        <polygon points="148,4.5 166,9 148,13.5" fill="#D2B080" />
        <polygon points="161,7.7 170,9 161,10.3" fill="#1F1D20" />
      </svg>
    </div>
  );
}

function BlueprintSheet({
  project,
  meta,
  uid,
  onSelectProject,
  prefersReducedMotion,
  gridClass,
  tiltDeg = 0,
  isFeatured = false
}) {
  const githubUrl = project.modalData?.githubUrl || meta.githubUrl;

  return (
    <article
      className={`${gridClass} relative h-full`}
      style={{
        transform: prefersReducedMotion ? undefined : `rotate(${tiltDeg}deg)`
      }}
    >
      <BrassDraftingPin side="left" />
      <BrassDraftingPin side="right" />

      {/* Natural Cast Shadow Beneath Curled Bottom-Right Corner onto Dark Wood */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 right-0 w-24 h-12 rounded-br-xl blur-[6px] opacity-85"
        style={{
          background: 'radial-gradient(ellipse at 75% 75%, rgba(0,0,0,0.92) 0%, transparent 72%)'
        }}
      />

      {/* Maroon Drawing Sheet with Fibre Grain, Fold Creases, Uneven Worn Edges & Curled Corner */}
      <div
        className="relative h-full shadow-[0_18px_36px_-12px_rgba(0,0,0,0.9)] flex flex-col justify-between"
        style={{
          clipPath: WORN_BLUEPRINT_CLIP,
          backgroundColor: '#260A10',
          backgroundImage: `
            radial-gradient(circle at 50% 0%, rgba(255, 224, 166, 0.08) 0%, transparent 62%),
            linear-gradient(165deg, #3A0F18 0%, #260A10 100%),
            linear-gradient(to right, rgba(248,237,235,0.10) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(248,237,235,0.10) 1px, transparent 1px),
            linear-gradient(to right, rgba(248,237,235,0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(248,237,235,0.045) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 80px 80px, 80px 80px, 20px 20px, 20px 20px'
        }}
      >
        {/* SVG Cellulose Fibre Paper Grain */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14] mix-blend-overlay"
        >
          <filter id={`${uid}-${project.id}-grain`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="2"
              seed="9"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${uid}-${project.id}-grain)`} />
        </svg>

        {/* Subtle Paper Edge Wear Shading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: 'inset 0 0 24px rgba(14, 2, 5, 0.55), inset 0 1px 0 rgba(248,237,235,0.12)'
          }}
        />

        {/* Fold Creases Across Paper */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] opacity-30"
          style={{
            background:
              'linear-gradient(180deg, rgba(248,237,235,0.34) 0%, rgba(10,1,4,0.88) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] opacity-24"
          style={{
            background:
              'linear-gradient(90deg, rgba(248,237,235,0.3) 0%, rgba(10,1,4,0.88) 100%)'
          }}
        />

        {/* Thin Double Drafting Border Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#C92336]/75 rounded-[1px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3.5 border border-[#F8EDEB]/28 rounded-[1px]"
        />

        {/* Subtle Curled Bottom-Right Paper Corner Lip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 z-20"
          style={{
            background:
              'linear-gradient(315deg, #160408 0%, #160408 46%, rgba(112, 48, 60, 0.92) 50%, #581B27 72%, rgba(38, 10, 16, 0) 100%)',
            boxShadow: '-3px -3px 6px rgba(0, 0, 0, 0.55)'
          }}
        />

        {/* Drawing Sheet Content */}
        <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-between h-full gap-4">
          {/* Top Block + Side-by-Side Layout for AETHER */}
          <div
            className={
              isFeatured
                ? 'grid grid-cols-1 md:grid-cols-[1.08fr_1fr] md:items-center gap-5 md:gap-7'
                : 'space-y-3.5'
            }
          >
            {/* Header + Corner Title Block */}
            <div className="space-y-2.5 pt-1">
              {/* Top Row: Category + Architectural Title Block (Project Name & Drawing Number) */}
              <div className="flex flex-wrap items-start justify-between gap-2.5">
                <span className="text-[14px] font-mono text-[#E9D3D0] tracking-wide">
                  {project.category}
                </span>

                {/* Corner Drafting Title Block */}
                <div
                  className="inline-grid grid-cols-[auto_auto] items-center border border-[#F8EDEB]/40 bg-[#1B060B]/75 text-[14px] font-mono leading-none shrink-0"
                  aria-label={`Title block ${project.title} ${meta.drawingCode}`}
                >
                  <span className="px-2 py-1 font-bold text-[#F8EDEB] border-r border-[#F8EDEB]/35">
                    {project.title}
                  </span>
                  <span className="px-2 py-1 font-bold text-[#E8CF8F]">
                    {meta.drawingCode}
                  </span>
                </div>
              </div>

              <h3
                className={`font-display font-extrabold tracking-tight leading-tight ${
                  isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}
                style={SOFT_WHITE_INK}
              >
                {project.title}
              </h3>

              <p className="text-[14px] sm:text-[15px] text-[#E9D3D0] leading-snug font-medium">
                {meta.shortLine}
              </p>

              {/* For AETHER featured sheet, place tech tags in left bay */}
              {isFeatured && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-[3px] text-[14px] font-mono font-semibold text-[#E8CF8F] bg-[#1B060B]/90 border border-[#E8CF8F]/45"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* White-Line Drafting Diagram */}
            <div className="rounded-[2px] border border-[#F8EDEB]/25 bg-[#1B060B]/60 px-3 py-2.5 space-y-1.5">
              <BlueprintLineSchematic projectId={project.id} />
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 pt-1 border-t border-[#F8EDEB]/20 text-[14px] font-mono text-[#E9D3D0]">
                {meta.pipelineSteps.map((step, idx) => (
                  <span key={step}>
                    {step}
                    {idx < meta.pipelineSteps.length - 1 ? ' →' : ''}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Tech Tags (for 2x2 sheets) + Direct View Details / GitHub Buttons */}
          <div className="space-y-3.5 pt-1">
            {!isFeatured && (
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-[3px] text-[14px] font-mono font-semibold text-[#E8CF8F] bg-[#1B060B]/90 border border-[#E8CF8F]/45"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div className="pt-2.5 border-t border-[#F8EDEB]/20 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-[14px] bg-[#C92336] hover:bg-[#D72638] text-white transition-colors cursor-pointer"
              >
                <span>View Details</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-[14px] border border-[#E8CF8F]/75 text-[#E8CF8F] bg-[#1B060B]/70 hover:bg-[#E8CF8F]/15 transition-colors"
                  title={`View ${project.title} on GitHub`}
                >
                  <Github className="w-4 h-4 shrink-0" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/:/g, '');

  // Subtle organic angles strictly < 1 degree on desktop
  const gridConfig = {
    aether: { gridClass: 'md:col-span-12', tiltDeg: -0.4, isFeatured: true },
    aurevix: { gridClass: 'md:col-span-6', tiltDeg: -0.65, isFeatured: false },
    qadapt: { gridClass: 'md:col-span-6', tiltDeg: 0.55, isFeatured: false },
    acrematrix: { gridClass: 'md:col-span-6', tiltDeg: 0.45, isFeatured: false },
    'loop-of-legends': { gridClass: 'md:col-span-6', tiltDeg: -0.55, isFeatured: false }
  };

  return (
    <StationWrapper
      id="projects"
      stationLabel="Station 04 · Workshop"
      title="Workshop"
      guardianLine="Five systems engineered from desktop companions to full-stack AI."
    >
      {/* Near-Black Charcoal Wood Workbench with Warm Overhead Lamp Cone */}
      <div className="relative" style={{ perspective: '1600px' }}>
        <div
          className="relative rounded-t-2xl rounded-b-lg border border-[#242226] overflow-hidden shadow-[0_24px_48px_-14px_rgba(0,0,0,0.75)]"
          style={{
            transform: prefersReducedMotion ? undefined : 'rotateX(2deg)',
            transformOrigin: 'center top',
            backgroundColor: '#121113',
            backgroundImage: `
              radial-gradient(ellipse 68% 42% at 50% 0%, rgba(255, 224, 166, 0.14) 0%, rgba(255, 206, 130, 0.05) 45%, transparent 78%),
              repeating-linear-gradient(
                180deg,
                rgba(28, 26, 30, 0.55) 0px,
                rgba(16, 15, 18, 0.6) 18px,
                rgba(32, 29, 34, 0.48) 36px,
                rgba(14, 13, 15, 0.62) 56px
              )
            `
          }}
        >
          {/* Charcoal Wood Grain SVG Overlay */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14] mix-blend-soft-light"
          >
            <filter id={`${uid}-charcoal-wood`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.02 0.28" numOctaves="2" seed="5" />
            </filter>
            <rect width="100%" height="100%" filter={`url(#${uid}-charcoal-wood)`} />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_2px_10px_rgba(255,224,166,0.08),inset_0_-10px_24px_rgba(0,0,0,0.78)]"
          />

          {/* Blueprint Grid: AETHER Featured Top + 2x2 Grid Below */}
          <div className="relative z-10 p-5 sm:p-7 lg:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7">
            {projectsData.map((project) => {
              const meta = PROJECT_BLUEPRINT_META[project.id] || PROJECT_BLUEPRINT_META.aether;
              const layout = gridConfig[project.id] || {
                gridClass: 'md:col-span-6',
                tiltDeg: 0,
                isFeatured: false
              };

              return (
                <BlueprintSheet
                  key={project.id}
                  project={project}
                  meta={meta}
                  uid={uid}
                  onSelectProject={onSelectProject}
                  prefersReducedMotion={!!prefersReducedMotion}
                  gridClass={layout.gridClass}
                  tiltDeg={layout.tiltDeg}
                  isFeatured={layout.isFeatured}
                />
              );
            })}
          </div>

          {/* Dedicated Wooden Margin Strip Holding Ruler & Pencil Without Ever Covering Sheets */}
          <DeskRulerAndPencil uid={uid} />

          {/* Front Charcoal Wood Edge Thickness */}
          <div
            aria-hidden="true"
            className="h-3.5 w-full border-t border-[#2E2B31]"
            style={{
              background: 'linear-gradient(180deg, #1E1C20 0%, #121113 55%, #09080A 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)'
            }}
          />
        </div>
      </div>
    </StationWrapper>
  );
}
