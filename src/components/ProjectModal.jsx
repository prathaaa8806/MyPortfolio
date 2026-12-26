import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, ExternalLink, Github, CheckCircle2, AlertCircle, 
  Lightbulb, Layers, Shield, Sparkles, Swords, Gamepad2, MapPin
} from 'lucide-react';

export default function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 overflow-y-auto">
        {/* Soft Background Backdrop Blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B0B0E]/85 backdrop-blur-md transition-opacity"
        />

        {/* Modal Dialog Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 30 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl z-10 overflow-hidden shadow-2xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border border-[#DED6CE] dark:border-[#2A2A34]"
        >
          {/* Header Banner */}
          <div className="px-6 py-5 sm:px-8 sm:py-7 border-b border-[#DED6CE] dark:border-[#2A2A34] bg-gradient-to-r from-[#C92336]/15 via-[#ECE7E0] to-[#7E1C2A]/15 dark:from-[#D72638]/20 dark:via-[#16161B] dark:to-[#8B1E2D]/20 relative">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#201B1C]/5 dark:bg-white/10 hover:bg-[#C92336] dark:hover:bg-[#D72638] hover:text-white text-[#201B1C] dark:text-[#F8F8F8] transition-all"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#C92336] dark:bg-[#D72638] text-white shadow-sm">
                {project.number}
              </span>
              <span className="text-xs font-bold text-[#C92336] dark:text-[#E8DCC6]">
                {project.category}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#201B1C] dark:text-[#F8F8F8]">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base mt-1 font-medium text-[#6E6665] dark:text-[#A0A0A8]">
              {project.fullTitle}
            </p>

            {project.tagline && (
              <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-[#D8C7AD]/20 text-[#201B1C] dark:text-[#E8DCC6] border border-[#D8C7AD]/40 dark:border-[#E8DCC6]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
                {project.tagline}
              </div>
            )}
          </div>

          {/* Scrollable Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-7 bg-[#F5F2ED] dark:bg-[#16161B]">
            
            {/* Visual Interactive Architecture Preview / Mockup HUD */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] shadow-brand-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#C92336] dark:text-[#D72638] flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#7E1C2A] dark:text-[#E8DCC6]" />
                  System Architecture & Interactive Telemetry
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#D8C7AD]/20 dark:bg-[#2A2A34] text-[#201B1C] dark:text-[#E8DCC6] font-bold border border-[#D8C7AD]/40 dark:border-[#2A2A34]">
                  SYSTEM OVERVIEW
                </span>
              </div>

              {/* Dynamic Project Specific Graphic Mockups */}
              {project.id === 'aether' && (
                <div className="bg-[#E8EDE7] dark:bg-[#1E1E24] rounded-xl p-5 border border-[#DCE5DE] dark:border-[#2A2A34] relative overflow-hidden shadow-inner">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-center">
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#DCE5DE] dark:border-[#2A2A34]">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold">NEURAL VOICE &amp; AI</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Speech &amp; Groq LLM</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">Edge-TTS · SAPI 5 · STT</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#286B53]/40 dark:border-[#D72638]/40">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold">VISION &amp; GHOST AGENT</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Screen &amp; Missions</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">Alt+S Screen · Dossiers</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#D6B875]/40 dark:border-[#E8DCC6]/40">
                      <div className="text-xs font-mono text-[#D6B875] dark:text-[#E8DCC6] font-bold">WINDOWS SHELL</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">.NET 8 WPF HUD</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">Win32 Telemetry · Tray</div>
                    </div>
                  </div>
                  <div className="mt-3.5 text-center font-mono text-xs font-bold text-[#286B53] dark:text-[#D72638]">
                    C# / .NET 8 Solution · JarvisCoreEngine + Desktop WPF + ASP.NET Core API
                  </div>
                </div>
              )}

              {project.id === 'aurevix' && (
                <div className="bg-[#E8EDE7] dark:bg-[#1E1E24] rounded-xl p-5 border border-[#DCE5DE] dark:border-[#2A2A34] relative overflow-hidden shadow-inner">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-center">
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#DCE5DE] dark:border-[#2A2A34]">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold">OPTICAL STREAM</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Live Video Feed</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">OpenCV Buffer</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#286B53]/40 dark:border-[#D72638]/40">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold">LANDMARK TRACKING</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">21 3D Coordinates</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">MediaPipe Neural Graph</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#D6B875]/40 dark:border-[#E8DCC6]/40">
                      <div className="text-xs font-mono text-[#D6B875] dark:text-[#E8DCC6] font-bold">SYSTEM DISPATCH</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">OS Action & HUD</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">PySide6 Controller</div>
                    </div>
                  </div>
                  <div className="mt-3.5 text-center font-mono text-xs font-bold text-[#286B53] dark:text-[#D72638]">
                    Real-Time Hand Tracking · Parallel Speech Command Engine: ACTIVE
                  </div>
                </div>
              )}

              {project.id === 'qadapt' && (
                <div className="bg-[#E8EDE7] dark:bg-[#1E1E24] rounded-xl p-5 border border-[#DCE5DE] dark:border-[#2A2A34] relative overflow-hidden shadow-inner">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-center">
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#DCE5DE] dark:border-[#2A2A34]">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold">FLOW INGESTION</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Time-Series Sensors</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">Pandas Aggregations</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#286B53]/40 dark:border-[#D72638]/40">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold">AI FORECASTING</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Surge Regression</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">Wait Time Estimations</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#D6B875]/40 dark:border-[#E8DCC6]/40">
                      <div className="text-xs font-mono text-[#D6B875] dark:text-[#E8DCC6] font-bold">OPTIMIZATION</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Streamlit Hub</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">Capacity Dispatch</div>
                    </div>
                  </div>
                  <div className="mt-3.5 text-center font-mono text-xs font-bold text-[#286B53] dark:text-[#D72638]">
                    Real-time Crowd Analytics · Proactive Bottleneck Mitigation
                  </div>
                </div>
              )}

              {project.id === 'acrematrix' && (
                <div className="bg-[#E8EDE7] dark:bg-[#1E1E24] rounded-xl p-5 border border-[#DCE5DE] dark:border-[#2A2A34] relative overflow-hidden shadow-inner">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-center">
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#DCE5DE] dark:border-[#2A2A34]">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold">SPATIAL DATA</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Geographic Metrics</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">MongoDB Store</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#286B53]/40 dark:border-[#D72638]/40">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold">VALUATION MODEL</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Regression Ensemble</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">Property Price Index</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#D6B875]/40 dark:border-[#E8DCC6]/40">
                      <div className="text-xs font-mono text-[#D6B875] dark:text-[#E8DCC6] font-bold">EXPLAINABILITY</div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Ollama LLM Reasoning</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">Automated Justification</div>
                    </div>
                  </div>
                  <div className="mt-3.5 text-center font-mono text-xs font-bold text-[#286B53] dark:text-[#D72638]">
                    Transparent Valuation · Local LLM Rationale Generation
                  </div>
                </div>
              )}

              {project.id === 'loop-of-legends' && (
                <div className="bg-[#E8EDE7] dark:bg-[#1E1E24] rounded-xl p-5 border border-[#D6B875]/40 dark:border-[#2A2A34] relative overflow-hidden shadow-inner">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-center">
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#D6B875]/30 dark:border-[#2A2A34]">
                      <div className="text-xs font-mono text-[#D6B875] dark:text-[#E8DCC6] font-bold flex items-center justify-center gap-1">
                        <MapPin className="w-3 h-3" /> REALM RIFT MAP
                      </div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Interactive Territories</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">SVG Coordinate Checkpoints</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#286B53]/30 dark:border-[#D72638]/40">
                      <div className="text-xs font-mono text-[#286B53] dark:text-[#D72638] font-bold flex items-center justify-center gap-1">
                        <Swords className="w-3 h-3" /> HEROES & VILLAINS
                      </div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Dynamic Codex</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">3D Flip Cards & Stats</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#16161B] rounded-lg border border-[#D6B875]/30 dark:border-[#2A2A34]">
                      <div className="text-xs font-mono text-[#D6B875] dark:text-[#E8DCC6] font-bold flex items-center justify-center gap-1">
                        <Gamepad2 className="w-3 h-3 text-[#286B53] dark:text-[#D72638]" /> PLAY & ADMIN CRUD
                      </div>
                      <div className="text-base font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-1">Games & Dashboard</div>
                      <div className="text-xs text-[#6E6665] dark:text-[#A0A0A8] mt-1 font-mono">PHP · MySQL Architecture</div>
                    </div>
                  </div>
                  <div className="mt-3.5 text-center font-mono text-xs font-bold text-[#D6B875] dark:text-[#E8DCC6]">
                    Fantasy RPG Gaming Ecosystem · Repository: prathaaa8806/loop-of-legends
                  </div>
                </div>
              )}
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#7E1C2A]/30 dark:border-[#2A2A34] shadow-sm">
                <div className="flex items-center gap-2 mb-2 font-bold text-sm text-[#7E1C2A] dark:text-[#E8DCC6]">
                  <AlertCircle className="w-4 h-4 text-[#7E1C2A] dark:text-[#E8DCC6]" />
                  <span>Problem Statement</span>
                </div>
                <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8] leading-relaxed font-sans">
                  {project.modalData.problemStatement}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#C92336]/30 dark:border-[#2A2A34] shadow-sm">
                <div className="flex items-center gap-2 mb-2 font-bold text-sm text-[#C92336] dark:text-[#D72638]">
                  <Lightbulb className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                  <span>Proposed Solution</span>
                </div>
                <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8] leading-relaxed font-sans">
                  {project.modalData.proposedSolution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="text-base font-bold mb-3 flex items-center gap-2 text-[#201B1C] dark:text-[#F8F8F8]">
                <CheckCircle2 className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                Key Engineered Capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(project.modalData?.keyFeatures || []).map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-xs sm:text-sm text-[#201B1C] dark:text-[#F8F8F8] shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-[#C92336] dark:bg-[#D72638]" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack Detailed Breakdown */}
            <div>
              <h3 className="text-base font-bold mb-3 flex items-center gap-2 text-[#201B1C] dark:text-[#F8F8F8]">
                <Layers className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                Technology Stack & Architectural Roles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(project.modalData?.techStack || []).map((tech, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm"
                  >
                    <div className="font-mono font-bold text-xs sm:text-sm text-[#C92336] dark:text-[#D72638]">
                      {tech.name}
                    </div>
                    <div className="text-xs mt-1 text-[#6E6665] dark:text-[#A0A0A8]">
                      {tech.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* My Contribution & Challenges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#C92336]/30 dark:border-[#2A2A34] shadow-sm">
                <div className="font-bold text-xs uppercase tracking-wider mb-2 text-[#C92336] dark:text-[#D72638]">
                  My Technical Contribution
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#6E6665] dark:text-[#A0A0A8] font-sans">
                  {project.modalData.myContribution}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#7E1C2A]/30 dark:border-[#2A2A34] shadow-sm">
                <div className="font-bold text-xs uppercase tracking-wider mb-2 text-[#7E1C2A] dark:text-[#E8DCC6]">
                  Challenges & Technical Learnings
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#6E6665] dark:text-[#A0A0A8] font-sans">
                  {project.modalData.challengesAndLearnings}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-5 border-t border-[#DED6CE] dark:border-[#2A2A34] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={project.modalData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-[#201B1C] dark:bg-[#26262E] text-white dark:text-[#F8F8F8] hover:bg-[#C92336] dark:hover:bg-[#D72638] shadow-md transition-all duration-200"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
              </div>

              <button
                onClick={onClose}
                className="text-xs font-mono font-bold px-4 py-2 rounded-lg text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#C92336] dark:hover:text-[#D72638] transition-colors"
              >
                Close (ESC)
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
