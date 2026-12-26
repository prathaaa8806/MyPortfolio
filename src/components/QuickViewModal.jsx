import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Github,
  Linkedin,
  Mail,
  Copy,
  CheckCircle,
  Download,
  FileText,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { personalProfile, projectsData } from '../data/portfolioData';

export default function QuickViewModal({
  isOpen,
  onClose,
  onSelectProject,
  onOpenResume
}) {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalProfile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B0B0E]/85 backdrop-blur-md"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick View Summary"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#DED6CE] dark:border-[#2A2A34] bg-[#ECE7E0] dark:bg-[#16161B] flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold font-display text-[#201B1C] dark:text-[#F8F8F8]">
                  Quick View — {personalProfile.name}
                </h2>
                <p className="text-xs text-[#6E6665] dark:text-[#A0A0A8]">
                  Projects, Resume &amp; Direct Contact
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Quick View"
              className="p-2 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:border-[#C92336] dark:hover:border-[#D72638] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-6 bg-[#F5F2ED] dark:bg-[#0B0B0E]">
            {/* Projects Summary */}
            <div className="space-y-3">
              <h3 className="text-base font-extrabold font-display text-[#201B1C] dark:text-[#F8F8F8]">
                Projects ({projectsData.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {projectsData.map((project, idx) => (
                  <div
                    key={project.id}
                    className={`rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] p-4 flex flex-col justify-between gap-3 ${
                      idx === 0 && projectsData.length % 2 === 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-extrabold font-display text-[#201B1C] dark:text-[#F8F8F8]">
                          {project.title}
                        </span>
                        <span className="text-xs font-semibold text-[#C92336] dark:text-[#D72638]">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8] line-clamp-2">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-xs font-mono font-semibold bg-[#ECE7E0] dark:bg-[#16161B] text-[#201B1C] dark:text-[#F8F8F8] border border-[#DED6CE] dark:border-[#2A2A34]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-[#DED6CE] dark:border-[#2A2A34]">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(project);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-xs font-semibold cursor-pointer"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      {project.modalData?.githubUrl && (
                        <a
                          href={project.modalData.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] text-xs font-semibold text-[#201B1C] dark:text-[#F8F8F8] hover:border-[#C92336] dark:hover:border-[#D72638]"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume & Contact Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Resume */}
              <div className="rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] p-5 space-y-3">
                <h3 className="text-base font-extrabold font-display text-[#201B1C] dark:text-[#F8F8F8]">
                  Resume
                </h3>
                <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8]">
                  {personalProfile.professionalTitle}
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenResume();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] text-sm font-semibold text-[#201B1C] dark:text-[#F8F8F8] hover:border-[#C92336] dark:hover:border-[#D72638] cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                    <span>Preview Resume</span>
                  </button>
                  <a
                    href={personalProfile.resumeLink}
                    download="Pratha_Vaibhav_More_Resume.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-sm font-semibold"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>

              {/* Contact */}
              <div className="rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] p-5 space-y-3">
                <h3 className="text-base font-extrabold font-display text-[#201B1C] dark:text-[#F8F8F8]">
                  Contact
                </h3>
                <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34]">
                  <a
                    href={`mailto:${personalProfile.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#201B1C] dark:text-[#F8F8F8] truncate"
                  >
                    <Mail className="w-4 h-4 text-[#C92336] dark:text-[#D72638] shrink-0" />
                    <span className="truncate">{personalProfile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-xs font-semibold text-[#201B1C] dark:text-[#F8F8F8] shrink-0 cursor-pointer"
                  >
                    {copied ? <CheckCircle className="w-3.5 h-3.5 text-[#C92336]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={personalProfile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] text-sm font-semibold text-[#201B1C] dark:text-[#F8F8F8] hover:border-[#C92336] dark:hover:border-[#D72638]"
                  >
                    <Github className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personalProfile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F2ED] dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] text-sm font-semibold text-[#201B1C] dark:text-[#F8F8F8] hover:border-[#C92336] dark:hover:border-[#D72638]"
                  >
                    <Linkedin className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
