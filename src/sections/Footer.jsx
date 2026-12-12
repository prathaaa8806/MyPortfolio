import React from 'react';
import { Github, Linkedin, Mail, Terminal, Zap } from 'lucide-react';
import { personalProfile } from '../data/portfolioData';
import SignatureCoreLogo from '../components/SignatureCoreLogo';
import { navigateToSection } from '../utils/sectionNavigation';

export default function Footer({ onOpenTerminal, onOpenResume, onTriggerIntro }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    navigateToSection(href);
  };

  return (
    <footer className="relative border-t border-[#DED6CE] dark:border-[#2A2A34] bg-[#F5F2ED] dark:bg-[#0B0B0E] text-[#201B1C] dark:text-[#F8F8F8] pt-14 pb-12 overflow-hidden shadow-inner">
      {/* Top Accent Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C92336] via-[#7E1C2A] to-[#D8C7AD] dark:from-[#D72638] dark:via-[#8B1E2D] dark:to-[#E8DCC6]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DED6CE] dark:border-[#2A2A34]">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5 group w-fit">
              <SignatureCoreLogo
                variant="compact"
                size={34}
                interactive
                className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_2px_6px_rgba(201,35,54,0.18)] dark:drop-shadow-[0_2px_8px_rgba(215,38,56,0.3)]"
                alt="Pratha More — Signature Core Brand Mark"
              />
              <span className="font-extrabold text-lg text-[#201B1C] dark:text-[#F8F8F8] font-display">
                {personalProfile.name}
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-[#C92336] dark:text-[#D72638] font-bold font-mono uppercase tracking-wider">
              AI / ML Engineer
            </p>
            
            <p className="text-xs sm:text-sm text-[#6E6665] dark:text-[#A0A0A8] max-w-sm leading-relaxed font-medium">
              "Designed with curiosity. Built with intelligence."
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-2">
            <div className="text-xs font-mono text-[#201B1C] dark:text-[#F8F8F8] font-bold uppercase tracking-wider mb-2">
              Navigation
            </div>
            <ul className="space-y-1.5 text-xs text-[#6E6665] dark:text-[#A0A0A8] font-semibold">
              {['Home', 'About', 'Education', 'Skills', 'Projects', 'Experience', 'Certificates', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, `#${item.toLowerCase()}`)}
                    className="hover:text-[#C92336] dark:hover:text-[#E8DCC6] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-[#C92336] dark:hover:text-[#E8DCC6] text-[#C92336] dark:text-[#D72638] font-bold transition-colors cursor-pointer"
                >
                  Resume Preview (PDF)
                </button>
              </li>
              {onTriggerIntro && (
                <li>
                  <button
                    type="button"
                    onClick={onTriggerIntro}
                    className="hover:text-[#C92336] dark:hover:text-[#E8DCC6] text-[#C92336] dark:text-[#E8DCC6] font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Replay 3D Intro (Genesis)</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Terminal & Connect */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-[#201B1C] dark:text-[#F8F8F8] font-bold uppercase tracking-wider mb-2">
              Connect & CLI
            </div>
            <div className="flex items-center gap-2">
              <a
                href={personalProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalProfile.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                onClick={onOpenTerminal}
                className="p-2 rounded-xl bg-white dark:bg-[#1E1E24] text-[#C92336] dark:text-[#D72638] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm transition-all"
                title="Open Dev Terminal"
              >
                <Terminal className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] font-mono text-[#6E6665] dark:text-[#A0A0A8] pt-2 font-medium">
              Designed with curiosity. Built with innovation.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#6E6665] dark:text-[#A0A0A8]">
          <div>
            © {currentYear} {personalProfile.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-[11px] font-bold text-[#201B1C] dark:text-[#F8F8F8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C92336] dark:bg-[#D72638] animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
}
