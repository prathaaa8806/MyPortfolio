import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import StationBoard from './StationBoard';

export default function StationWrapper({
  id,
  stationLabel,
  title,
  guardianLine,
  rightSlot = null,
  children,
  className = ''
}) {
  const prefersReducedMotion = useReducedMotion();

  // Extract compact station number (e.g. "01", "02", or "END")
  const match = String(stationLabel || '').match(/(\d+)/);
  const stationNumber = match ? match[1] : 'END';

  return (
    <section
      id={id}
      className={`relative py-14 sm:py-20 scroll-mt-28 xl:scroll-mt-24 overflow-x-clip ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="mb-8 sm:mb-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            {/* Compact 3D Railway Station Board */}
            <div className="flex flex-col items-start gap-3">
              <StationBoard title={title} stationNumber={stationNumber} />

              {/* Guardian Guide Line */}
              {guardianLine && (
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/90 dark:bg-[#1E1E24]/90 border border-[#DED6CE] dark:border-[#2A2A34] shadow-brand-sm max-w-full">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-[#141115] border border-[#C92336]/50 dark:border-[#D72638]/60 shrink-0">
                    <img
                      src="/images/mystic-guardian.webp"
                      alt="Guardian guide"
                      className="w-full h-full object-cover object-top scale-125"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-sm text-[#201B1C] dark:text-[#E8DCC6] font-medium leading-snug">
                    {guardianLine}
                  </p>
                </div>
              )}
            </div>

            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </div>
        </motion.div>

        {children}
      </div>
    </section>
  );
}
