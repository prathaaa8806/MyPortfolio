import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import StationWrapper from '../components/StationWrapper';

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <StationWrapper
      id="education"
      stationLabel="Station 02 · Learning"
      title="Learning"
      guardianLine="Here is the academic foundation behind my engineering."
    >
      {/* Vertical Timeline Tree */}
      <div className="relative max-w-4xl mx-auto">
        <div className="absolute top-0 bottom-0 left-4 md:left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-[#C92336] via-[#7E1C2A] to-[#D8C7AD] dark:from-[#D72638] dark:via-[#8B1E2D] dark:to-[#E8DCC6] shadow-sm" />

        <div className="space-y-10 sm:space-y-12">
          {educationData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Node Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-white dark:bg-[#1E1E24] border-2 border-[#C92336] dark:border-[#D72638] flex items-center justify-center shadow-brand-sm">
                    {item.active ? (
                      <div
                        className={`w-3 h-3 rounded-full bg-[#7E1C2A] dark:bg-[#D72638] ${
                          prefersReducedMotion ? '' : 'animate-ping'
                        }`}
                      />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                    )}
                  </div>
                </div>

                {/* Card Container */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -3, transition: { duration: 0.2 } }}
                    className={`rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#1E1E24] border transition-colors ${
                      item.active
                        ? 'border-[#7E1C2A]/70 dark:border-[#D72638]/70 shadow-brand-md bg-gradient-to-b from-white to-[#ECE7E0] dark:from-[#1E1E24] dark:to-[#16161B]'
                        : 'border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] shadow-brand-sm'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          item.active
                            ? 'bg-[#7E1C2A]/15 text-[#7E1C2A] dark:text-[#D72638] border border-[#7E1C2A]/35 dark:border-[#D72638]/40 dark:bg-[#D72638]/15'
                            : 'bg-[#C92336]/15 text-[#C92336] dark:text-[#E8DCC6] border border-[#C92336]/30 dark:border-[#E8DCC6]/30 dark:bg-[#E8DCC6]/10'
                        }`}
                      >
                        {item.active ? <Clock className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                        {item.status}
                      </span>

                      <span className="text-xs sm:text-sm font-semibold text-[#6E6665] dark:text-[#A0A0A8] flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" />
                        {item.timeline}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-[#201B1C] dark:text-[#F8F8F8]">
                      {item.degree}
                    </h3>

                    <div className="text-sm font-bold text-[#C92336] dark:text-[#D72638] mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6] shrink-0" />
                      <span>{item.institution}</span>
                    </div>

                    <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8] mt-3 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#DED6CE] dark:border-[#2A2A34]">
                      <div className="text-xs font-bold text-[#201B1C] dark:text-[#F8F8F8] uppercase tracking-wider mb-2">
                        Key Curriculum &amp; Competencies
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.highlights.map((h, hIdx) => (
                          <span
                            key={hIdx}
                            className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-[#ECE7E0] dark:bg-[#16161B] text-[#201B1C] dark:text-[#F8F8F8] border border-[#DED6CE] dark:border-[#2A2A34]"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </StationWrapper>
  );
}
