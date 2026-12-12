import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowUpRight, Github, ExternalLink, Sparkles, Layers, 
  Building, Eye, Radio, Swords, Gamepad2, Compass 
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const projectGithubUrls = {
  aurevix: 'https://github.com/prathaaa8806/Aurevix',
  qadapt: 'https://github.com/prathaaa8806/EDITH',
  acrematrix: 'https://github.com/prathaaa8806/AcreMatrix',
  'loop-of-legends': 'https://github.com/prathaaa8806/loop-of-legends'
};

function StickyProjectCard({ project, index, total, onSelectProject }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start']
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <div
      ref={containerRef}
      className="sticky top-24 sm:top-28 mb-8 sm:mb-12 last:mb-0"
      style={{
        zIndex: index + 10,
      }}
    >
      <motion.div
        style={{ scale }}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="relative rounded-3xl overflow-hidden bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border border-[#DED6CE] dark:border-[#2A2A34] shadow-pantone-lg transition-all duration-300"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          {/* Left Column: Content & Metadata */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6 order-2 lg:order-1">
            <div className="space-y-4">
              {/* Header Badges */}
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-extrabold tracking-wider bg-[#C92336] dark:bg-[#D72638] text-white shadow-sm">
                  {project.badgeNumber || `PROJECT ${project.number}`}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#7E1C2A] dark:bg-[#8B1E2D] text-white shadow-sm">
                  {project.category}
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-display text-[#201B1C] dark:text-[#F8F8F8]">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#C92336] dark:text-[#D72638] mt-1 font-mono">
                  {project.fullTitle}
                </p>
                {project.tagline && (
                  <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-md text-xs font-extrabold bg-[#D8C7AD]/20 text-[#201B1C] dark:text-[#E8DCC6] border border-[#D8C7AD]/40 dark:border-[#E8DCC6]/30">
                    <Sparkles className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
                    {project.tagline}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base leading-relaxed text-[#6E6665] dark:text-[#A0A0A8] font-medium">
                {project.shortDescription}
              </p>
            </div>

            {/* Bottom Actions: Tech Tags & Buttons */}
            <div className="pt-6 border-t border-[#DED6CE] dark:border-[#2A2A34] space-y-4">
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-[#ECE7E0] dark:bg-[#26262E] text-[#201B1C] dark:text-[#F8F8F8] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Button Group */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white hover:opacity-95 shadow-pantone-sm transition-all duration-200 group"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>

                {(project.modalData?.githubUrl || projectGithubUrls[project.id]) && (
                  <a
                    href={project.modalData?.githubUrl || projectGithubUrls[project.id]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white dark:bg-[#26262E] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] shadow-sm transition-all"
                    title={`View ${project.title} on GitHub`}
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {project.modalData?.liveDemoUrl && !project.modalData.liveDemoUrl.startsWith('#') && (
                  <a
                    href={project.modalData.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white dark:bg-[#26262E] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#D72638] hover:border-[#C92336] dark:hover:border-[#D72638] shadow-sm transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Preview Canvas */}
          <div className="lg:col-span-5 h-72 sm:h-96 lg:h-auto min-h-[300px] relative overflow-hidden flex items-center justify-center p-6 select-none bg-gradient-to-br from-[#ECE7E0] via-[#F5F2ED] to-[#ECE7E0] dark:from-[#16161B] dark:via-[#1E1E24] dark:to-[#16161B] border-b lg:border-b-0 lg:border-l border-[#DED6CE] dark:border-[#2A2A34] order-1 lg:order-2">
            <div className="absolute inset-0 bg-pantone-grid opacity-60 dark:opacity-20 pointer-events-none" />

            {/* PROJECT 01: AUREVIX */}
            {project.id === 'aurevix' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                <div className="relative w-44 h-44 rounded-full border-2 border-[#C92336]/40 dark:border-[#D72638]/40 flex items-center justify-center bg-white/70 dark:bg-[#1E1E24]/70 backdrop-blur-sm shadow-pantone-sm">
                  <div className="absolute inset-0 rounded-full border border-[#7E1C2A]/30 dark:border-[#8B1E2D]/40 animate-ping" />
                  <div className="w-32 h-32 rounded-full border-2 border-dashed border-[#C92336] dark:border-[#D72638] animate-spin-slow flex items-center justify-center">
                    <Eye className="w-12 h-12 text-[#C92336] dark:text-[#D72638]" />
                  </div>
                  {[-50, -25, 0, 25, 50].map((deg, i) => (
                    <div
                      key={i}
                      className="absolute w-3.5 h-3.5 rounded-full bg-[#D8C7AD] dark:bg-[#E8DCC6] border border-[#C92336] dark:border-[#D72638] shadow-sm"
                      style={{
                        transform: `rotate(${deg * 1.5}deg) translateY(-68px)`,
                      }}
                    />
                  ))}
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] bg-white/95 dark:bg-[#1E1E24]/95 backdrop-blur px-3.5 py-1.5 rounded-xl border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm">
                  <span className="text-[#C92336] dark:text-[#D72638]">MEDIAPIPE: 21 3D LANDMARKS</span>
                  <span className="text-[#7E1C2A] dark:text-[#E8DCC6]">LATENCY: 24ms</span>
                </div>
              </div>
            )}

            {/* PROJECT 02: QADAPT */}
            {project.id === 'qadapt' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                <div className="w-full max-w-sm h-36 rounded-2xl bg-white/90 dark:bg-[#1E1E24]/90 border border-[#DED6CE] dark:border-[#2A2A34] p-4 flex flex-col justify-between shadow-pantone-sm">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="flex items-center gap-1.5 text-[#C92336] dark:text-[#D72638]">
                      <Radio className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638] animate-pulse" />
                      PREDICTIVE CROWD STREAM
                    </span>
                    <span className="text-[#7E1C2A] dark:text-[#E8DCC6]">ACCURACY 94.2%</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-16 pt-2">
                    {[30, 45, 65, 85, 95, 70, 50, 60, 80, 100, 75, 40].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] transition-all duration-300"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] bg-white/95 dark:bg-[#1E1E24]/95 backdrop-blur px-3.5 py-1.5 rounded-xl border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm">
                  <span className="text-[#C92336] dark:text-[#D72638]">QUEUE SURGE PREDICTOR</span>
                  <span className="text-[#7E1C2A] dark:text-[#E8DCC6]">AI ML ENGINE</span>
                </div>
              </div>
            )}

            {/* PROJECT 03: ACREMATRIX */}
            {project.id === 'acrematrix' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                <div className="flex items-end gap-4 h-40">
                  <div className="w-14 h-24 rounded-t-xl bg-gradient-to-t from-[#C92336]/30 to-[#C92336] dark:from-[#D72638]/30 dark:to-[#D72638] border-t-2 border-[#C92336] dark:border-[#D72638] flex items-center justify-center text-white shadow-sm">
                    <Building className="w-6 h-6" />
                  </div>
                  <div className="w-20 h-32 rounded-t-xl bg-gradient-to-t from-[#7E1C2A]/40 to-[#7E1C2A] dark:from-[#8B1E2D]/40 dark:to-[#8B1E2D] border-t-2 border-[#7E1C2A] dark:border-[#8B1E2D] flex items-center justify-center text-[#201B1C] dark:text-white shadow-md">
                    <Building className="w-8 h-8" />
                  </div>
                  <div className="w-14 h-28 rounded-t-xl bg-gradient-to-t from-[#C92336]/40 to-[#C92336] dark:from-[#E8DCC6]/30 dark:to-[#E8DCC6] border-t-2 border-[#C92336] dark:border-[#E8DCC6] flex items-center justify-center text-white dark:text-[#0B0B0E] shadow-sm">
                    <Building className="w-6 h-6" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] bg-white/95 dark:bg-[#1E1E24]/95 backdrop-blur px-3.5 py-1.5 rounded-xl border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm">
                  <span className="text-[#C92336] dark:text-[#D72638]">OLLAMA EXPLAINABILITY</span>
                  <span className="text-[#7E1C2A] dark:text-[#E8DCC6]">PRICE PREDICTOR</span>
                </div>
              </div>
            )}

            {/* PROJECT 04: LOOP OF LEGENDS */}
            {project.id === 'loop-of-legends' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                <div className="relative w-full max-w-sm h-40 rounded-2xl bg-white/95 dark:bg-[#1E1E24]/95 border border-[#7E1C2A]/50 dark:border-[#8B1E2D]/50 p-4 flex flex-col justify-between shadow-pantone-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Swords className="w-4 h-4 text-[#7E1C2A] dark:text-[#E8DCC6]" />
                      <span className="font-display font-bold text-xs text-[#201B1C] dark:text-[#F8F8F8] tracking-wider">
                        THE RIFT CHRONICLES
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#7E1C2A]/20 dark:bg-[#8B1E2D]/30 text-[#201B1C] dark:text-[#E8DCC6] border border-[#D8C7AD]/40 dark:border-[#8B1E2D]/40">
                      JS · Canvas · CSS3
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 my-1">
                    <div className="p-2 rounded-xl bg-[#ECE7E0] dark:bg-[#26262E] border border-[#DED6CE] dark:border-[#2A2A34] text-center">
                      <div className="text-[10px] font-mono font-bold text-[#C92336] dark:text-[#D72638]">HEROES CODEX</div>
                      <div className="text-xs font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-0.5">3D Flip Cards</div>
                    </div>
                    <div className="p-2 rounded-xl bg-[#ECE7E0] dark:bg-[#26262E] border border-[#DED6CE] dark:border-[#2A2A34] text-center">
                      <div className="text-[10px] font-mono font-bold text-[#7E1C2A] dark:text-[#E8DCC6]">REALM MAP</div>
                      <div className="text-xs font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-0.5">Rift Coordinates</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-[#6E6665] dark:text-[#A0A0A8]">
                    <span className="flex items-center gap-1">
                      <Gamepad2 className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" /> Turn-Based Combat
                    </span>
                    <span className="flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" /> Persistent State
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] bg-white/95 dark:bg-[#1E1E24]/95 backdrop-blur px-3.5 py-1.5 rounded-xl border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm">
                  <span className="text-[#C92336] dark:text-[#D72638]">FANTASY RPG GAMING</span>
                  <span className="text-[#7E1C2A] dark:text-[#E8DCC6]">CANVAS · LOCALSTORAGE</span>
                </div>
              </div>
            )}
          </div>

        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="relative pt-8 pb-20 sm:pt-10 sm:pb-28 scroll-mt-20 overflow-visible">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#E8DCC6] font-mono text-xs font-bold mb-2.5 shadow-pantone-sm">
            <Layers className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
            <span>04 // FEATURED WORKS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-[#201B1C] dark:text-[#F8F8F8]">
            THINGS I'VE BUILT.
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[#6E6665] dark:text-[#A0A0A8] max-w-2xl font-medium">
            Four flagship engineering solutions spanning touchless optical HCI, AI queue prediction, explainable valuation, and fantasy RPG gaming.
          </p>
        </div>

        {/* Sticky Stacking Cards Container */}
        <div className="relative space-y-6 sm:space-y-8">
          {projectsData.map((project, idx) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={projectsData.length}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
