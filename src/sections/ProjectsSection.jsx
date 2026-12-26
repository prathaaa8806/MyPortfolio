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

function BlueprintLineSchematic({ projectId }) {
  // Technical schematic line drawings in #F8EDEB derived strictly from verified repo & data facts
  if (projectId === 'aether') {
    return (
      <svg
        viewBox="0 0 420 100"
        className="w-full h-[86px] sm:h-[96px] block"
        aria-hidden="true"
      >
        <g stroke="#F8EDEB" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Speech Input & Alt+S Screen Capture */}
          <rect x="10" y="10" width="84" height="34" rx="2" strokeDasharray="3 2" />
          <path d="M24 27 L33 27 L38 18 L44 35 L50 16 L56 32 L61 27 L78 27" />
          <rect x="10" y="54" width="84" height="34" rx="2" />
          <rect x="19" y="61" width="26" height="16" opacity="0.9" />
          <line x1="52" y1="65" x2="84" y2="65" />
          <line x1="52" y1="73" x2="77" y2="73" />

          {/* Connectors into .NET 8 Core Engine */}
          <line x1="94" y1="27" x2="148" y2="43" />
          <line x1="94" y1="71" x2="148" y2="57" />
          <polygon points="146,39 153,44 145,46" fill="#F8EDEB" />
          <polygon points="146,54 153,56 145,61" fill="#F8EDEB" />

          {/* .NET 8 + Groq Core Hub */}
          <rect x="155" y="10" width="110" height="78" rx="3" />
          <circle cx="210" cy="49" r="24" strokeDasharray="4 2" />
          <circle cx="210" cy="49" r="13" />
          <circle cx="210" cy="49" r="4" fill="#F8EDEB" />
          <line x1="178" y1="49" x2="197" y2="49" />
          <line x1="223" y1="49" x2="242" y2="49" />

          {/* Outputs: WPF HUD Telemetry & Ghost Agent Workspace Dossier */}
          <path d="M265 37 L310 26" />
          <path d="M265 61 L310 72" />
          <polygon points="308,22 315,25 309,30" fill="#F8EDEB" />
          <polygon points="308,68 315,73 307,76" fill="#F8EDEB" />

          <rect x="317" y="10" width="92" height="33" rx="2" />
          <rect x="326" y="18" width="28" height="16" />
          <line x1="362" y1="21" x2="399" y2="21" />
          <line x1="362" y1="29" x2="391" y2="29" />

          <rect x="317" y="54" width="92" height="34" rx="2" strokeDasharray="3 2" />
          <line x1="327" y1="64" x2="398" y2="64" />
          <line x1="327" y1="72" x2="388" y2="72" />
          <line x1="327" y1="80" x2="372" y2="80" />
        </g>
      </svg>
    );
  }

  if (projectId === 'aurevix') {
    return (
      <svg
        viewBox="0 0 360 100"
        className="w-full h-[80px] sm:h-[88px] block"
        aria-hidden="true"
      >
        <g stroke="#F8EDEB" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="10" y="10" width="76" height="34" rx="2" strokeDasharray="3 2" opacity="0.9" />
          <circle cx="48" cy="27" r="9" />
          <circle cx="48" cy="27" r="3.2" fill="#F8EDEB" />
          <rect x="10" y="54" width="76" height="34" rx="2" opacity="0.9" />
          <path d="M24 71 L32 71 L37 63 L43 79 L49 60 L55 77 L60 71 L72 71" />

          <path d="M86 27 L124 43" />
          <path d="M86 71 L124 58" />
          <polygon points="122,40 128,44 121,46" fill="#F8EDEB" />
          <polygon points="122,55 128,57 121,61" fill="#F8EDEB" />

          <rect x="130" y="8" width="102" height="82" rx="3" />
          <circle cx="181" cy="74" r="2.8" fill="#F8EDEB" />
          <path d="M181 74 L160 58 L151 46" />
          <path d="M181 74 L169 44 L166 23" />
          <path d="M181 74 L181 40 L181 18" />
          <path d="M181 74 L193 44 L197 23" />
          <path d="M181 74 L203 52 L209 35" />
          {[
            [160, 58], [151, 46], [169, 44], [166, 23], [181, 40], [181, 18],
            [193, 44], [197, 23], [203, 52], [209, 35]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2" fill="#F8EDEB" />
          ))}

          <line x1="232" y1="50" x2="266" y2="50" />
          <polygon points="264,46 271,50 264,54" fill="#F8EDEB" />

          <rect x="274" y="14" width="76" height="62" rx="3" />
          <line x1="274" y1="26" x2="350" y2="26" opacity="0.75" />
          <rect x="283" y="34" width="32" height="20" strokeDasharray="2 2" />
          <line x1="322" y1="37" x2="341" y2="37" />
          <line x1="322" y1="45" x2="341" y2="45" />
          <path d="M300 76 L324 76 M312 76 L312 84 M298 84 L326 84" />
        </g>
      </svg>
    );
  }

  if (projectId === 'qadapt') {
    return (
      <svg
        viewBox="0 0 300 94"
        className="w-full h-[80px] sm:h-[88px] block"
        aria-hidden="true"
      >
        <g stroke="#F8EDEB" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="10" y="15" width="64" height="62" rx="2" strokeDasharray="3 2" />
          {[22, 34, 46, 58].map((x) => (
            <g key={x}>
              <circle cx={x} cy="38" r="3" />
              <path d={`M${x - 4} 52 C${x - 4} 46, ${x + 4} 46, ${x + 4} 52`} />
            </g>
          ))}
          <line x1="74" y1="46" x2="98" y2="46" />
          <polygon points="96,42 103,46 96,50" fill="#F8EDEB" />

          <rect x="105" y="10" width="88" height="72" rx="2" />
          <line x1="117" y1="70" x2="181" y2="70" opacity="0.7" />
          <line x1="117" y1="70" x2="117" y2="20" opacity="0.7" />
          <path d="M120 64 C136 60, 144 36, 156 40 C167 43, 173 25, 180 23" strokeWidth="1.7" />
          {[
            [124, 62], [138, 49], [154, 41], [169, 32], [178, 25]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2" fill="#F8EDEB" />
          ))}

          <line x1="193" y1="46" x2="216" y2="46" />
          <polygon points="214,42 221,46 214,50" fill="#F8EDEB" />

          <rect x="223" y="14" width="67" height="64" rx="2" />
          {[
            [233, 49, 20], [244, 38, 31], [255, 29, 40], [266, 42, 27], [277, 34, 35]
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
        viewBox="0 0 320 94"
        className="w-full h-[80px] sm:h-[88px] block"
        aria-hidden="true"
      >
        <g stroke="#F8EDEB" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 46 L46 20 L76 46" />
          <rect x="24" y="46" width="44" height="34" />
          <rect x="39" y="57" width="14" height="23" opacity="0.85" />
          <line x1="78" y1="48" x2="104" y2="48" />
          <polygon points="102,44 108,48 102,52" fill="#F8EDEB" />

          <rect x="110" y="10" width="84" height="42" rx="2" />
          <line x1="120" y1="24" x2="184" y2="24" opacity="0.7" />
          <line x1="120" y1="34" x2="170" y2="34" opacity="0.7" />
          <line x1="152" y1="52" x2="152" y2="63" />
          <ellipse cx="152" cy="67" rx="26" ry="5.5" />
          <path d="M126 67 L126 82 C126 86, 178 86, 178 82 L178 67" />

          <path d="M194 31 L224 24" />
          <path d="M194 40 L224 68" />
          <polygon points="222,21 228,23 222,27" fill="#F8EDEB" />
          <polygon points="222,64 228,69 220,70" fill="#F8EDEB" />

          <rect x="230" y="10" width="78" height="32" rx="2" />
          <path d="M240 32 L254 26 L268 28 L296 17" />

          <rect x="230" y="52" width="78" height="34" rx="2" strokeDasharray="3 2" />
          <line x1="240" y1="62" x2="296" y2="62" />
          <line x1="240" y1="70" x2="288" y2="70" />
          <line x1="240" y1="78" x2="274" y2="78" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 94"
      className="w-full h-[80px] sm:h-[88px] block"
      aria-hidden="true"
    >
      <g stroke="#F8EDEB" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="12" y="12" width="92" height="70" rx="2" />
        <path d="M24 66 C40 38, 56 56, 72 28 C80 18, 90 22, 94 32" strokeDasharray="3 2" />
        <circle cx="24" cy="66" r="3" fill="#F8EDEB" />
        <circle cx="72" cy="28" r="3" fill="#F8EDEB" />
        <path d="M84 18 L92 18 M88 14 L88 22" />

        <line x1="104" y1="47" x2="128" y2="47" />
        <polygon points="126,43 132,47 126,51" fill="#F8EDEB" />

        <rect x="135" y="15" width="44" height="58" rx="2" transform="rotate(-5 157 44)" />
        <rect x="150" y="19" width="44" height="58" rx="2" fill="#320C14" />
        <polygon points="172,32 179,46 172,60 165,46" />

        <line x1="196" y1="47" x2="220" y2="47" />
        <polygon points="218,43 224,47 218,51" fill="#F8EDEB" />

        <rect x="226" y="18" width="80" height="56" rx="2" strokeDasharray="3 2" />
        <rect x="238" y="27" width="56" height="13" />
        <line x1="238" y1="50" x2="292" y2="50" />
        <line x1="238" y1="60" x2="278" y2="60" />
      </g>
    </svg>
  );
}

function MetalPushPin({ side }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-2.5 ${
        side === 'left' ? 'left-5' : 'right-5'
      } z-20 flex flex-col items-center`}
    >
      <span
        className="w-4 h-4 rounded-full border border-[#5B451F] shadow-[0_3px_5px_rgba(0,0,0,0.85)]"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, #FFF2CA 0%, #E8CF8F 45%, #8A6A30 100%)'
        }}
      />
      <span className="w-2.5 h-1 -mt-0.5 rounded-full bg-black/65 blur-[1px]" />
    </div>
  );
}

function BlueprintSheet({
  project,
  meta,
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
      <MetalPushPin side="left" />
      <MetalPushPin side="right" />

      {/* Maroon Blueprint Sheet — height scales naturally to content so nothing clips */}
      <div
        className="relative h-full rounded-md shadow-[0_18px_36px_-12px_rgba(0,0,0,0.88)] border border-[#8E3546]/50 flex flex-col justify-between"
        style={{
          backgroundColor: '#260A10',
          backgroundImage: `
            linear-gradient(165deg, #3A0F18 0%, #260A10 100%),
            linear-gradient(to right, rgba(248,237,235,0.11) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(248,237,235,0.11) 1px, transparent 1px),
            linear-gradient(to right, rgba(248,237,235,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(248,237,235,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 80px 80px, 80px 80px, 20px 20px, 20px 20px'
        }}
      >
        {/* Subtle Paper Fold Creases */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] opacity-25"
          style={{
            background:
              'linear-gradient(180deg, rgba(248,237,235,0.38) 0%, rgba(12,2,5,0.85) 100%)'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] opacity-20"
          style={{
            background:
              'linear-gradient(90deg, rgba(248,237,235,0.32) 0%, rgba(12,2,5,0.85) 100%)'
          }}
        />

        {/* Thin Crimson Inner Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#C92336]/75 rounded-[2px]"
        />

        {/* Blueprint Sheet Content */}
        <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-between h-full gap-4">
          {/* Top / Main Block: AETHER uses side-by-side text + diagram on desktop; others stack cleanly */}
          <div
            className={
              isFeatured
                ? 'grid grid-cols-1 md:grid-cols-[1.05fr_1fr] md:items-center gap-4 md:gap-6'
                : 'space-y-3.5'
            }
          >
            {/* Header + One Short Line (+ diagram on regular cards) */}
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap items-center gap-x-2 text-[14px] font-mono text-[#E9D3D0]">
                <span className="font-bold tracking-wider text-[#F8EDEB]">{meta.drawingCode}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
              </div>

              <h3
                className={`font-display font-extrabold tracking-tight text-[#F8EDEB] leading-tight ${
                  isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}
              >
                {project.title}
              </h3>

              <p className="text-[14px] sm:text-[15px] text-[#E9D3D0] leading-snug font-medium">
                {meta.shortLine}
              </p>

              {/* For AETHER featured card, show tech tags neatly inside left column on desktop too */}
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

            {/* White-Line Technical Diagram */}
            <div className="rounded border border-[#F8EDEB]/25 bg-[#1B060B]/65 px-3 py-2.5 space-y-1.5">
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

          {/* Bottom Section: Tech Tags (for 2x2 grid cards) + Action Buttons Below Tags */}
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

            {/* Action Buttons: View Details (Crimson -> ProjectModal) & GitHub (Gold Outline -> New Tab) */}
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

  // AETHER full-width featured on top + other 4 in a 2x2 grid
  const gridConfig = {
    aether: { gridClass: 'md:col-span-12', tiltDeg: -0.3, isFeatured: true },
    aurevix: { gridClass: 'md:col-span-6', tiltDeg: -0.45, isFeatured: false },
    qadapt: { gridClass: 'md:col-span-6', tiltDeg: 0.4, isFeatured: false },
    acrematrix: { gridClass: 'md:col-span-6', tiltDeg: 0.35, isFeatured: false },
    'loop-of-legends': { gridClass: 'md:col-span-6', tiltDeg: -0.4, isFeatured: false }
  };

  return (
    <StationWrapper
      id="projects"
      stationLabel="Station 04 · Workshop"
      title="Workshop"
      guardianLine="Five systems engineered from desktop companions to full-stack AI."
    >
      {/* Near-Black Charcoal Wood Workbench at a Slight 3D Angle */}
      <div className="relative" style={{ perspective: '1600px' }}>
        <div
          className="relative rounded-t-2xl rounded-b-lg border border-[#242226] overflow-hidden shadow-[0_24px_48px_-14px_rgba(0,0,0,0.75)]"
          style={{
            transform: prefersReducedMotion ? undefined : 'rotateX(2deg)',
            transformOrigin: 'center top',
            backgroundColor: '#121113',
            backgroundImage: `
              radial-gradient(ellipse at 50% 0%, rgba(255,244,230,0.04) 0%, transparent 65%),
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
            className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.12] mix-blend-soft-light"
          >
            <filter id={`${uid}-charcoal-wood`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.02 0.28" numOctaves="2" seed="5" />
            </filter>
            <rect width="100%" height="100%" filter={`url(#${uid}-charcoal-wood)`} />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_2px_10px_rgba(255,255,255,0.04),inset_0_-10px_24px_rgba(0,0,0,0.75)]"
          />

          {/* AETHER Featured Top + 2x2 Blueprint Grid */}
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
                  onSelectProject={onSelectProject}
                  prefersReducedMotion={!!prefersReducedMotion}
                  gridClass={layout.gridClass}
                  tiltDeg={layout.tiltDeg}
                  isFeatured={layout.isFeatured}
                />
              );
            })}
          </div>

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
