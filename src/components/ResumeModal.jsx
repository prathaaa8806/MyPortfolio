import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, FileText } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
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

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
        {/* Soft Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B0B0E]/85 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-white dark:bg-[#1E1E24] rounded-3xl shadow-2xl border border-[#DED6CE] dark:border-[#2A2A34] overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col"
        >
          {/* Top Control Bar */}
          <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#DED6CE] dark:border-[#2A2A34] bg-[#ECE7E0] dark:bg-[#16161B] shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] flex items-center justify-center text-white shadow-sm">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#201B1C] dark:text-[#F8F8F8]">
                  Resume
                </h3>
                <span className="text-xs font-mono text-[#C92336] dark:text-[#D72638]">
                  Pratha Vaibhav More • AI & ML Engineer
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DED6CE] dark:border-[#2A2A34] bg-white dark:bg-[#1E1E24] text-xs font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] transition-all shadow-sm"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" />
                <span>Print</span>
              </button>

              <a
                href="/Pratha_Vaibhav_More_Resume.pdf"
                download="Pratha_Vaibhav_More_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-xs font-mono font-bold shadow-brand-sm hover:opacity-95 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable ATS-Structured Document Paper View */}
          <div className="p-4 sm:p-8 overflow-y-auto flex-1 bg-[#F5F2ED] dark:bg-[#0B0B0E]/80">
            <div
              id="resume-document"
              className="max-w-[760px] mx-auto bg-white text-[#201B1C] p-6 sm:p-10 rounded-2xl shadow-lg border border-[#DED6CE] space-y-5"
            >
              {/* Preserved Existing Document Top Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#C92336] via-[#7E1C2A] to-[#D8C7AD] rounded-full -mt-2 sm:-mt-4 mb-4" />

              {/* 01. HEADER */}
              <header className="border-b-2 border-[#DED6CE] pb-4 space-y-1.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#201B1C]">
                  PRATHA VAIBHAV MORE
                </h1>
                <div className="text-xs sm:text-sm font-bold text-[#C92336] tracking-wide">
                  AI & ML Student | Aspiring AI Engineer | Full Stack Developer
                </div>
                <div className="text-xs font-mono text-[#6E6665] leading-relaxed">
                  <span>+91 9423470792 / +91 8830872371</span>
                  <span className="mx-2 text-[#DED6CE]">|</span>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=prathamore8806@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    prathamore8806@gmail.com
                  </a>
                  <span className="mx-2 text-[#DED6CE]">|</span>
                  <span>Palghar, Maharashtra - 401502</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono font-semibold text-[#C92336]">
                  <a
                    href="https://github.com/prathaaa8806"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    GitHub: github.com/prathaaa8806
                  </a>
                  <span className="text-[#DED6CE]">|</span>
                  <a
                    href="https://www.linkedin.com/in/pratha-more-9598a931a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    LinkedIn: linkedin.com/in/pratha-more-9598a931a
                  </a>
                </div>
              </header>

              {/* 02. PROFESSIONAL SUMMARY */}
              <section className="space-y-2">
                <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#201B1C] pb-1 border-b border-[#DED6CE] pl-2.5 border-l-4 border-l-[#C92336]">
                  Professional Summary
                </h2>
                <p className="text-xs sm:text-[13px] text-[#6E6665] leading-relaxed">
                  Dedicated and forward-thinking Artificial Intelligence & Machine Learning student with a completed Diploma in Computer Engineering. Experienced in full-stack development, Python programming, intelligent applications, and computer vision systems. Passionate about solving real-world challenges through machine learning, intuitive UI/UX design, and scalable software solutions. Proven track record in rapid prototyping, system troubleshooting, and collaborative technical leadership.
                </p>
              </section>

              {/* 03. SKILLS */}
              <section className="space-y-2">
                <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#201B1C] pb-1 border-b border-[#DED6CE] pl-2.5 border-l-4 border-l-[#7E1C2A]">
                  Skills
                </h2>
                <div className="space-y-1.5 text-xs leading-relaxed">
                  <div>
                    <span className="font-bold text-[#201B1C]">Programming Languages:</span>{' '}
                    <span className="text-[#6E6665]">
                      Python, C#, JavaScript (ES6+), SQL, C, HTML5, CSS3
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#201B1C]">Frameworks & Technologies:</span>{' '}
                    <span className="text-[#6E6665]">
                      .NET 8, WPF, React.js, Tailwind CSS, Node.js, Express, Three.js, PHP
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#201B1C]">AI / ML & Computer Vision:</span>{' '}
                    <span className="text-[#6E6665]">
                      Machine Learning, OpenCV, MediaPipe, NumPy, Pandas, Ollama, Streamlit
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#201B1C]">Tools & Platforms:</span>{' '}
                    <span className="text-[#6E6665]">
                      Git, GitHub, VS Code, Postman, Vite, MongoDB, MySQL, UI/UX Wireframing
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#201B1C]">Soft Skills:</span>{' '}
                    <span className="text-[#6E6665]">
                      Analytical Problem Solving, Leadership, Teamwork, Technical Communication, Adaptability, Fast Learner
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#201B1C]">Languages:</span>{' '}
                    <span className="text-[#6E6665]">
                      English (Fluent), Marathi (Native), Hindi (Fluent)
                    </span>
                  </div>
                </div>
              </section>

              {/* 04. WORK EXPERIENCE */}
              <section className="space-y-2">
                <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#201B1C] pb-1 border-b border-[#DED6CE] pl-2.5 border-l-4 border-l-[#C92336]">
                  Work Experience
                </h2>
                <div className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-xs sm:text-sm font-bold text-[#201B1C]">
                    <span>CSISM Technologies — Web Development Intern</span>
                    <span className="text-[#C92336] font-mono text-xs">
                      2 June 2025 – 2 September 2025
                    </span>
                  </div>
                  <div className="text-xs text-[#6E6665]">
                    <span className="font-semibold text-[#201B1C]">Technologies:</span> HTML, CSS, JavaScript, SQL, PHP
                  </div>
                  <div className="text-xs text-[#6E6665] leading-snug">
                    <span className="font-semibold text-[#201B1C]">Address:</span> B/102, Ambo Patil Estate, Above Canara Bank, Tirupati Nagar Phase-I, Virar West, Mumbai, Maharashtra 401303
                  </div>
                </div>
              </section>

              {/* 05. EDUCATION */}
              <section className="space-y-3">
                <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#201B1C] pb-1 border-b border-[#DED6CE] pl-2.5 border-l-4 border-l-[#7E1C2A]">
                  Education
                </h2>
                <div className="space-y-2.5">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>B.Tech in Artificial Intelligence and Machine Learning</span>
                      <span className="text-[#C92336] font-mono text-xs">
                        2026 – Present
                      </span>
                    </div>
                    <div className="text-xs text-[#C92336] font-semibold">
                      S.T. John College of Engineering and Management, Palghar
                    </div>
                    <div className="text-xs text-[#6E6665] mt-0.5">
                      Focus: Machine Learning Fundamentals, Neural Reasoning, Algorithms, Intelligent Systems
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>Diploma in Computer Engineering</span>
                      <span className="text-[#7E1C2A] font-mono text-xs">
                        Completed (2024–2026)
                      </span>
                    </div>
                    <div className="text-xs text-[#C92336] font-semibold">
                      S.T. John College of Engineering and Management, Palghar
                    </div>
                    <div className="text-xs text-[#6E6665] mt-0.5">
                      Coursework: Software Engineering, Computer Graphics, Operating Systems, Database Management (MySQL)
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>12th CBSE Board (Science)</span>
                      <span className="text-[#C92336] font-mono text-xs">
                        Completed (2024)
                      </span>
                    </div>
                    <div className="text-xs text-[#6E6665]">
                      S.T. John International School, Palghar
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>10th CBSE Board</span>
                      <span className="text-[#7E1C2A] font-mono text-xs">
                        Completed (2022)
                      </span>
                    </div>
                    <div className="text-xs text-[#6E6665]">
                      S.T. John International School, Palghar
                    </div>
                  </div>
                </div>
              </section>

              {/* 06. RESEARCH PUBLICATIONS */}
              <section className="space-y-2.5">
                <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#201B1C] pb-1 border-b border-[#DED6CE] pl-2.5 border-l-4 border-l-[#C92336]">
                  Research Publications
                </h2>
                <div className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-xs sm:text-sm font-bold text-[#201B1C]">
                    <span>
                      AUREVIX: A Smart Gesture-Controlled Center with Multi-Mode Recognition and Voice Input for Human-Computer Interaction
                    </span>
                    <span className="text-[#C92336] font-mono text-xs shrink-0">
                      7 March 2026
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[#7E1C2A]">
                    Role: Co-Author <span className="mx-1.5 text-[#DED6CE]">|</span> Journal: International Journal of Advanced Research (IJAR)
                  </div>
                  <div className="text-xs text-[#6E6665] font-mono">
                    Volume 14, Issue 03, Pages 603–615 <span className="mx-1.5 text-[#DED6CE]">|</span> DOI: 10.21474/IJAR01/22977
                  </div>
                </div>
              </section>

              {/* 07. PROJECTS */}
              <section className="space-y-3">
                <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#201B1C] pb-1 border-b border-[#DED6CE] pl-2.5 border-l-4 border-l-[#7E1C2A]">
                  Projects
                </h2>
                <div className="space-y-3">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>AETHER – Voice-Enabled AI Desktop Companion</span>
                      <span className="text-xs font-mono text-[#C92336]">
                        C#, .NET 8, WPF, Groq API
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-[#6E6665] space-y-0.5 mt-1 leading-relaxed">
                      <li>
                        Built a .NET 8 WPF Windows assistant integrating Groq streaming chat, Alt+S screen vision analysis, and Edge-TTS / SAPI 5 voice synthesis with echo suppression.
                      </li>
                      <li>
                        Implemented live Win32 CPU/RAM telemetry, Windows app/volume controls, global summon hotkeys, and an asynchronous Ghost Agent generating Workspace reports.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>Aurevix – Real-Time AI Gesture Recognition Interface</span>
                      <span className="text-xs font-mono text-[#C92336]">
                        Python, OpenCV, MediaPipe, PySide6
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-[#6E6665] space-y-0.5 mt-1 leading-relaxed">
                      <li>
                        Developed a touchless computer vision interface utilizing 21-point hand landmark tracking for contactless Human-Computer Interaction.
                      </li>
                      <li>
                        Optimized video frame processing pipelines for low-latency gesture detection under varying ambient lighting conditions.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>EDITH – AI-Powered Queue & Crowd Prediction System</span>
                      <span className="text-xs font-mono text-[#C92336]">
                        Python, Machine Learning, Streamlit
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-[#6E6665] space-y-0.5 mt-1 leading-relaxed">
                      <li>
                        Engineered predictive queue forecasting models analyzing temporal arrival patterns to optimize service point staffing.
                      </li>
                      <li>
                        Built an interactive Streamlit telemetry dashboard featuring dynamic wait-time estimation, bottleneck alerts, and density heatmaps.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>AcreMatrix – AI-Powered Real Estate Valuation System</span>
                      <span className="text-xs font-mono text-[#C92336]">
                        React, Node.js, Express, MongoDB, Ollama
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-[#6E6665] space-y-0.5 mt-1 leading-relaxed">
                      <li>
                        Architected full-stack MERN real estate intelligence platform with regression pricing pipelines and localized geographic analytics.
                      </li>
                      <li>
                        Integrated local Ollama LLMs to generate automated, transparent natural-language valuation rationales for property buyers.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-xs sm:text-sm font-bold text-[#201B1C]">
                      <span>Loop of Legends – RPG Web Game Platform</span>
                      <span className="text-xs font-mono text-[#C92336]">
                        JavaScript, Canvas, CSS3, LocalStorage
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-[#6E6665] space-y-0.5 mt-1 leading-relaxed">
                      <li>
                        Architected an interactive browser RPG featuring turn-based combat mechanics, hero state progression, and custom sound design.
                      </li>
                      <li>
                        Engineered high-performance 2D canvas rendering and persistent client-side game state using LocalStorage.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
