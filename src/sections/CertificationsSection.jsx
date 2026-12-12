import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, ExternalLink, Calendar, ShieldCheck } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import CertificateModal from '../components/CertificateModal';

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="relative pt-8 pb-16 sm:pt-10 sm:pb-20 scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#183C32] border border-[#DCE5DE] dark:border-[#30443B] text-[#286B53] dark:text-[#D6B875] font-mono text-xs font-bold mb-2.5 shadow-emerald-sm">
            <Trophy className="w-3.5 h-3.5 text-[#D6B875]" />
            <span>06 // HONORS & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-[#101B19] dark:text-[#F1EEE5]">
            MILESTONES & LEARNING
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[#52635A] dark:text-[#C2CEC4] max-w-2xl font-medium">
            Academic achievements, technical milestones, and continuous learning certifications throughout my engineering journey.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievementsData.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              onClick={() => setSelectedCert(item)}
              className="rounded-3xl p-6 bg-white dark:bg-[#183C32] border border-[#DCE5DE] dark:border-[#30443B] hover:border-[#286B53] dark:hover:border-[#D6B875] transition-all flex flex-col justify-between cursor-pointer group shadow-emerald-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#286B53]/15 to-[#D6B875]/15 border border-[#286B53]/25 flex items-center justify-center text-[#286B53] dark:text-[#55A887] group-hover:scale-110 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#E8EDE7] dark:bg-[#203E33] text-[#286B53] dark:text-[#55A887] border border-[#DCE5DE] dark:border-[#30443B]">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#101B19] dark:text-[#F1EEE5] group-hover:text-[#286B53] dark:group-hover:text-[#D6B875] transition-colors">
                  {item.title}
                </h3>
                <div className="text-xs text-[#286B53] dark:text-[#55A887] font-bold mt-1">
                  {item.issuer}
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#718078] dark:text-[#A8B9AD] mt-2">
                  <Calendar className="w-3 h-3 text-[#D6B875]" />
                  <span>{item.date}</span>
                </div>

                <p className="text-xs text-[#52635A] dark:text-[#C2CEC4] mt-3 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DCE5DE] dark:border-[#30443B] flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold text-[#718078] dark:text-[#A8B9AD] group-hover:text-[#286B53] dark:group-hover:text-[#D6B875] transition-colors flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#286B53] dark:text-[#55A887]" />
                  View Preview
                </span>
                <div className="p-1.5 rounded-lg bg-[#E8EDE7] dark:bg-[#203E33] text-[#286B53] dark:text-[#55A887] group-hover:text-white group-hover:bg-[#286B53] transition-all shadow-sm">
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificate Detail Modal */}
        <CertificateModal
          item={selectedCert}
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
        />

      </div>
    </section>
  );
}
