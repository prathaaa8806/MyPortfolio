import React from 'react';
import { Github, Linkedin, Mail, Zap } from 'lucide-react';
import { personalProfile } from '../data/portfolioData';
import SignatureCoreLogo from '../components/SignatureCoreLogo';
import { EXPRESS_STATIONS } from '../components/Navbar';
import { navigateToSection } from '../utils/sectionNavigation';

export default function Footer({ onOpenQuickView, onOpenResume, onTriggerIntro }) {
  const currentYear = new Date().getFullYear();

  const handleStationClick = (e, id) => {
    e.preventDefault();
    navigateToSection(id);
  };

  return (
    <footer className="relative border-t border-[#DED6CE] dark:border-[#2A2A34] bg-[#F5F2ED] dark:bg-[#0B0B0E] text-[#201B1C] dark:text-[#F8F8F8] pt-14 pb-12 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C92336] via-[#7E1C2A] to-[#D8C7AD] dark:from-[#D72638] dark:via-[#8B1E2D] dark:to-[#E8DCC6]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DED6CE] dark:border-[#2A2A34]">
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-3">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 group w-fit"
            >
              <SignatureCoreLogo
                variant="compact"
                size={34}
                interactive
                className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_2px_6px_rgba(201,35,54,0.18)] dark:drop-shadow-[0_2px_8px_rgba(215,38,56,0.3)]"
                alt="Pratha Express — Signature Core Brand Mark"
              />
              <span className="font-extrabold text-lg text-[#201B1C] dark:text-[#F8F8F8] font-display">
                Pratha Express — {personalProfile.name}
              </span>
            </a>

            <p className="text-sm text-[#C92336] dark:text-[#D72638] font-bold uppercase tracking-wider">
              AI / ML Engineer
            </p>

            <p className="text-sm text-[#6E6665] dark:text-[#A0A0A8] max-w-sm leading-relaxed">
              {personalProfile.tagline}
            </p>
          </div>

          {/* Stations */}
          <div className="md:col-span-3 space-y-2">
            <div className="text-sm text-[#201B1C] dark:text-[#F8F8F8] font-bold uppercase tracking-wider mb-2">
              Route Stations
            </div>
            <ul className="space-y-1.5 text-sm text-[#6E6665] dark:text-[#A0A0A8] font-medium">
              {EXPRESS_STATIONS.map((station) => (
                <li key={station.id}>
                  <a
                    href={station.href}
                    onClick={(e) => handleStationClick(e, station.id)}
                    className="hover:text-[#C92336] dark:hover:text-[#E8DCC6] transition-colors"
                  >
                    {station.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-[#C92336] dark:hover:text-[#E8DCC6] text-[#201B1C] dark:text-[#F8F8F8] font-semibold transition-colors cursor-pointer"
                >
                  Resume Preview (PDF)
                </button>
              </li>
              {onTriggerIntro && (
                <li>
                  <button
                    type="button"
                    onClick={onTriggerIntro}
                    className="inline-flex items-center gap-1.5 text-[#C92336] dark:text-[#E8DCC6] font-semibold hover:underline cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Replay 3D Intro</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-sm text-[#201B1C] dark:text-[#F8F8F8] font-bold uppercase tracking-wider mb-2">
              Connect
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href={personalProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalProfile.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <div>
              <button
                type="button"
                onClick={onOpenQuickView}
                className="text-sm font-semibold text-[#C92336] dark:text-[#E8DCC6] hover:underline cursor-pointer"
              >
                Open Quick View →
              </button>
            </div>
            <p className="text-xs text-[#6E6665] dark:text-[#A0A0A8]">
              Press Ctrl + ` for Developer Terminal
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#6E6665] dark:text-[#A0A0A8]">
          <div>
            © {currentYear} {personalProfile.name}. All rights reserved.
          </div>
          <div>{personalProfile.location}</div>
        </div>
      </div>
    </footer>
  );
}
