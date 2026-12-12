import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Download, Github, Linkedin, Mail, 
  Terminal, Code2, Brain, Eye, FileText
} from 'lucide-react';
import { personalProfile } from '../data/portfolioData';
import Hero3DOrb from '../components/Hero3DOrb';
import MysticGuardian from '../components/MysticGuardian';
import { navigateToSection } from '../utils/sectionNavigation';

export default function HeroSection({ onOpenTerminal, onOpenResume, theme }) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for animated titles
  useEffect(() => {
    const currentTitle = personalProfile.animatedTitles[titleIndex];
    let timer;

    if (!isDeleting && displayText === currentTitle) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % personalProfile.animatedTitles.length);
    } else {
      timer = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentTitle.substring(0, prev.length - 1)
            : currentTitle.substring(0, prev.length + 1)
        );
      }, isDeleting ? 40 : 80);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    navigateToSection(sectionId);
  };

  return (
    <section id="home" className="relative pt-24 pb-12 sm:pt-32 sm:pb-16 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Personal Introduction & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-5 sm:space-y-6">
            
            {/* Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] w-fit shadow-pantone-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C92336] dark:bg-[#D72638] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C92336] dark:bg-[#D72638]" />
              </span>
              <span className="text-xs font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] tracking-wide">
                {personalProfile.status}
              </span>
            </motion.div>

            {/* Oversized Main Heading */}
            <div className="space-y-1">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-[clamp(2.75rem,6.5vw,5.75rem)] font-display font-black tracking-tight leading-[1.02] text-[#201B1C] dark:text-[#F8F8F8]"
              >
                <span>HI, I'M </span>
                <span className="bg-gradient-to-r from-[#C92336] via-[#7E1C2A] to-[#D8C7AD] dark:from-[#F8F8F8] dark:via-[#D72638] dark:to-[#E8DCC6] bg-clip-text text-transparent">
                  PRATHA.
                </span>
              </motion.h1>
            </div>

            {/* Sub-headline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="space-y-2.5 max-w-2xl"
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-display font-extrabold text-[#C92336] dark:text-[#D72638] leading-snug">
                Building Intelligent Systems. Exploring AI. Engineering Ideas Into Reality.
              </h2>
              <p className="text-sm sm:text-base text-[#6E6665] dark:text-[#A0A0A8] font-medium leading-relaxed">
                An AI & Machine Learning engineering student passionate about intelligent applications, machine learning, LLMs and full-stack development.
              </p>
            </motion.div>

            {/* Animated Dynamic Typewriter Title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex items-center gap-2 text-sm sm:text-base font-mono text-[#C92336] dark:text-[#E8DCC6] font-bold min-h-[28px]"
            >
              <span className="text-[#7E1C2A] dark:text-[#D72638]">&gt;</span>
              <span>{displayText}</span>
              <span className="w-2 h-4 bg-[#C92336] dark:bg-[#D72638] animate-pulse inline-block" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              {/* Explore My Work Button */}
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white dark:text-[#F8F8F8] font-bold text-sm shadow-pantone-md dark:shadow-[#D72638]/25 hover:shadow-pantone-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Let's Connect Button */}
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] font-bold text-sm shadow-pantone-sm transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                <span>Let's Connect</span>
              </a>

              {/* Download / View Resume Button Group */}
              <div className="inline-flex rounded-xl shadow-pantone-sm">
                <a
                  href={personalProfile.resumeLink}
                  download="Pratha_Vaibhav_More_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-l-xl bg-white dark:bg-[#1E1E24] border border-r-0 border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] font-bold text-sm transition-all duration-200"
                  title="Direct Download PDF Resume"
                >
                  <Download className="w-4 h-4 text-[#C92336] dark:text-[#D72638]" />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center px-3 py-3.5 rounded-r-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#D72638] hover:text-[#7E1C2A] dark:hover:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] transition-all duration-200"
                  title="Preview & Print Resume"
                >
                  <FileText className="w-4 h-4" />
                </button>
              </div>

              {/* Interactive Terminal Quick Trigger */}
              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 px-3.5 py-3.5 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-xs font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] shadow-pantone-sm transition-colors"
                title="Launch CLI Session"
              >
                <Terminal className="w-4 h-4 text-[#7E1C2A] dark:text-[#E8DCC6]" />
                <span className="hidden sm:inline">CLI</span>
              </button>
            </motion.div>

            {/* Social Media Links & Tech Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-4 flex items-center gap-6 border-t border-[#DED6CE] dark:border-[#2A2A34]"
            >
              <div className="flex items-center gap-3">
                <a
                  href={personalProfile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-pantone-sm transition-all"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-pantone-sm transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalProfile.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-white hover:bg-[#C92336] dark:hover:bg-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-pantone-sm transition-all"
                  aria-label="Send Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              {/* Floating tech icons badge cluster */}
              <div className="hidden sm:flex items-center gap-3 text-xs font-mono font-bold text-[#6E6665] dark:text-[#A0A0A8]">
                <span className="text-[#DED6CE] dark:text-[#2A2A34]">|</span>
                <span className="flex items-center gap-1.5 hover:text-[#C92336] dark:hover:text-[#E8DCC6] transition-colors">
                  <Brain className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" /> AI/ML
                </span>
                <span className="flex items-center gap-1.5 hover:text-[#7E1C2A] dark:hover:text-[#E8DCC6] transition-colors">
                  <Eye className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" /> Vision
                </span>
                <span className="flex items-center gap-1.5 hover:text-[#C92336] dark:hover:text-[#E8DCC6] transition-colors">
                  <Code2 className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" /> Full Stack
                </span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: 3D Neural Orb Backdrop + Mystic Guardian Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px] sm:min-h-[410px] lg:min-h-[460px]">
            {/* Existing Interactive 3D Neural Sphere anchored softly as backdrop */}
            <div className="absolute inset-0 flex items-center justify-center opacity-75 lg:opacity-85 lg:-translate-x-4 pointer-events-auto">
              <Hero3DOrb theme={theme} />
            </div>

            {/* Mystic Guardian Full-Body Character Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 w-[235px] sm:w-[285px] lg:w-[325px] aspect-[3/4] lg:translate-x-4 pointer-events-none"
            >
              <MysticGuardian mode="hero" className="w-full h-full" />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
