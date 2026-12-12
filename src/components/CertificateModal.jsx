import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';

export default function CertificateModal({ item, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#101B19]/75 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-[#1E1E24] border border-[#DCE5DE] dark:border-[#2A2A34] p-7 z-10 shadow-2xl text-[#101B19] dark:text-[#F8F8F8]"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#101B19]/5 dark:bg-white/10 hover:bg-[#286B53] dark:hover:bg-[#D72638] hover:text-white text-[#101B19] dark:text-[#F8F8F8] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#286B53] to-[#D6B875] dark:from-[#D72638] dark:to-[#8B1E2D] flex items-center justify-center mb-4 text-white shadow-md shadow-[#286B53]/20">
            <Award className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#286B53] dark:text-[#D72638] mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D6B875] dark:text-[#E8DCC6]" />
            <span>VERIFIED MILESTONE / RECORD</span>
          </div>

          <h3 className="text-xl font-extrabold text-[#101B19] dark:text-[#F8F8F8]">{item.title}</h3>
          <p className="text-sm font-semibold text-[#286B53] dark:text-[#D72638] mt-0.5">{item.issuer}</p>

          <div className="flex items-center gap-2 mt-3 text-xs font-mono text-[#718078] dark:text-[#A0A0A8]">
            <Calendar className="w-3.5 h-3.5 text-[#D6B875] dark:text-[#E8DCC6]" />
            <span>{item.date}</span>
          </div>

          <p className="text-xs sm:text-sm text-[#52635A] dark:text-[#A0A0A8] mt-4 leading-relaxed bg-[#E8EDE7] dark:bg-[#16161B] p-4 rounded-2xl border border-[#DCE5DE] dark:border-[#2A2A34]">
            {item.description}
          </p>

          {item.skills && (
            <div className="mt-4">
              <div className="text-xs font-bold text-[#101B19] dark:text-[#F8F8F8] mb-2">Verified Competencies:</div>
              <div className="flex flex-wrap gap-1.5">
                {item.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-[#D6B875]/20 dark:bg-[#8B1E2D]/30 text-[#101B19] dark:text-[#E8DCC6] border border-[#D6B875]/40 dark:border-[#8B1E2D]/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[#DCE5DE] dark:border-[#2A2A34] flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold text-[#718078] dark:text-[#A0A0A8]">
              {item.isPlaceholder ? "[Editable Record]" : "Verified Record"}
            </span>
            <a
              href={item.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#286B53] to-[#183C32] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-xs font-bold shadow-emerald-sm hover:opacity-95 transition-opacity"
            >
              <span>View Credential</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
