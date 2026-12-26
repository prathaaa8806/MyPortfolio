import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Train, ArrowRight, X } from 'lucide-react';
import { personalProfile } from '../data/portfolioData';
import SignatureCoreLogo from './SignatureCoreLogo';

export default function BoardingTicket({ onBoard, onSkip }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onSkip();
      } else if (e.key === 'Enter') {
        onBoard();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onBoard, onSkip]);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-[#0B0B0E]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Pratha Express Boarding Ticket"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-lg rounded-3xl bg-[#F5F2ED] dark:bg-[#1E1E24] border-2 border-[#D8C7AD] dark:border-[#D72638]/60 shadow-2xl overflow-hidden"
      >
        {/* Top Crimson Ticket Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#C92336] via-[#9E1C2A] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Train className="w-5 h-5 text-[#E8DCC6]" />
            <span className="text-sm font-extrabold tracking-widest uppercase font-display">
              Pratha Express · Boarding Pass
            </span>
          </div>
          <button
            type="button"
            onClick={onSkip}
            aria-label="Skip boarding ticket"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Ticket Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-4">
            <SignatureCoreLogo
              variant="compact"
              size={52}
              className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
              alt="Pratha Express Emblem"
            />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#C92336] dark:text-[#D72638]">
                Passenger &amp; Engineer
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#201B1C] dark:text-[#F8F8F8]">
                {personalProfile.name}
              </h2>
              <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8]">
                {personalProfile.professionalTitle}
              </p>
            </div>
          </div>

          {/* Perforated Divider */}
          <div className="relative flex items-center" aria-hidden="true">
            <span className="w-4 h-4 -ml-8 rounded-full bg-[#0B0B0E]/85" />
            <div className="flex-1 border-t-2 border-dashed border-[#DED6CE] dark:border-[#2A2A34] mx-2" />
            <span className="w-4 h-4 -mr-8 rounded-full bg-[#0B0B0E]/85" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34]">
              <div className="text-xs font-semibold text-[#6E6665] dark:text-[#A0A0A8]">
                Departure
              </div>
              <div className="font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-0.5">
                Start · Origin
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34]">
              <div className="text-xs font-semibold text-[#6E6665] dark:text-[#A0A0A8]">
                Destination
              </div>
              <div className="font-bold text-[#201B1C] dark:text-[#F8F8F8] mt-0.5">
                Last Stop (7 Stations)
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onBoard}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white font-bold text-sm shadow-brand-md hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span>Board</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onSkip}
              className="px-5 py-3.5 rounded-xl bg-white dark:bg-[#16161B] border border-[#DED6CE] dark:border-[#2A2A34] text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#201B1C] dark:hover:text-[#F8F8F8] font-semibold text-sm transition-colors cursor-pointer"
            >
              Skip
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
