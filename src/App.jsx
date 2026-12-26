import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import BackgroundGrid from './components/BackgroundGrid';
import BackToTop from './components/BackToTop';
import CrimsonCursor from './components/CrimsonCursor';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import EducationSection from './sections/EducationSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { certificatesData } from './data/portfolioData';

const GenesisIntro = lazy(() => import('./components/genesis/GenesisIntro'));
const BoardingTicket = lazy(() => import('./components/BoardingTicket'));
const SkillsSection = lazy(() => import('./sections/SkillsSection'));
const CertificatesSection = lazy(() => import('./sections/CertificatesSection'));
const QuickViewModal = lazy(() => import('./components/QuickViewModal'));
const DeveloperTerminal = lazy(() => import('./components/DeveloperTerminal'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const CertificateViewerModal = lazy(() => import('./components/CertificateViewerModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

const sectionIds = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'experience',
  'certificates',
  'contact'
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds, 130);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Skippable 3D Arc Reactor Intro on first visit unless reduced motion is set
  const [isIntroActive, setIsIntroActive] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      if (localStorage.getItem('genesisSeen')) return false;
      return true;
    } catch {
      return false;
    }
  });

  // One-time skippable Boarding Ticket shown after intro (or immediately if intro skipped on first visit)
  const [isTicketActive, setIsTicketActive] = useState(() => {
    try {
      if (localStorage.getItem('prathaExpressBoarded')) return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
      if (localStorage.getItem('genesisSeen')) return false;
      return false;
    } catch {
      return false;
    }
  });

  // Hidden Terminal shortcut: Ctrl + ` or Ctrl/Cmd + K
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey && e.key === '`') || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleTriggerIntro = useCallback(() => {
    setIsIntroActive(true);
  }, []);

  const handleCompleteIntro = useCallback(() => {
    try {
      localStorage.setItem('genesisSeen', '1');
    } catch {
      // Ignore restricted storage errors
    }
    setIsIntroActive(false);

    try {
      if (!localStorage.getItem('prathaExpressBoarded')) {
        setIsTicketActive(true);
      }
    } catch {
      // Ignore restricted storage errors
    }
  }, []);

  const handleDismissTicket = useCallback(() => {
    try {
      localStorage.setItem('prathaExpressBoarded', '1');
    } catch {
      // Ignore restricted storage errors
    }
    setIsTicketActive(false);
  }, []);

  return (
    <div
      className={`relative min-h-screen ${
        theme === 'dark' ? 'dark' : ''
      } bg-[#F5F2ED] dark:bg-[#0B0B0E] text-[#201B1C] dark:text-[#F8F8F8] font-sans selection:bg-[#C92336]/20 selection:text-[#C92336] dark:selection:bg-[#D72638]/25 dark:selection:text-[#D72638] transition-colors duration-300`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#C92336] focus:text-white focus:text-sm focus:font-bold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Crimson Mouse-Follower Cursor (Desktop fine-pointer only; auto-disabled on touch & reduced motion) */}
      <CrimsonCursor />

      {/* Start: Skippable 3D Arc Reactor Intro */}
      <AnimatePresence>
        {isIntroActive && (
          <motion.div
            key="genesis-intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[100]"
          >
            <Suspense fallback={null}>
              <GenesisIntro onComplete={handleCompleteIntro} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post-Intro One-Time Skippable Boarding Ticket */}
      <AnimatePresence>
        {!isIntroActive && isTicketActive && (
          <Suspense fallback={null}>
            <BoardingTicket
              onBoard={handleDismissTicket}
              onSkip={handleDismissTicket}
            />
          </Suspense>
        )}
      </AnimatePresence>

      <BackgroundGrid />

      <Navbar
        activeSection={activeSection}
        onOpenQuickView={() => setIsQuickViewOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Continuous Pratha Express Journey */}
      <main id="main-content" className="relative z-10">
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} theme={theme} />
        <AboutSection />
        <EducationSection />
        <Suspense
          fallback={
            <section id="skills" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-busy="true">
              <div className="h-[360px] rounded-2xl bg-[#ECE7E0]/50 dark:bg-[#16161B]/60 animate-pulse" />
            </section>
          }
        >
          <SkillsSection
            theme={theme}
            onSelectProject={(proj) => setSelectedProject(proj)}
          />
        </Suspense>
        <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />
        <ExperienceSection onSelectCertificate={(cert) => setSelectedCertificate(cert)} />
        <Suspense
          fallback={
            <section id="certificates" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-busy="true">
              <div className="h-[360px] rounded-2xl bg-[#ECE7E0]/50 dark:bg-[#16161B]/60 animate-pulse" />
            </section>
          }
        >
          <CertificatesSection onSelectCertificate={(cert) => setSelectedCertificate(cert)} />
        </Suspense>
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      <Footer
        onOpenQuickView={() => setIsQuickViewOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onTriggerIntro={handleTriggerIntro}
      />

      <Suspense fallback={null}>
        <QuickViewModal
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
          onSelectProject={(proj) => setSelectedProject(proj)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <DeveloperTerminal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
          onTriggerIntro={handleTriggerIntro}
        />

        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CertificateViewerModal
          certificate={selectedCertificate}
          certificates={certificatesData}
          isOpen={!!selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
          onSelectCertificate={(cert) => setSelectedCertificate(cert)}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
          theme={theme}
        />
      </Suspense>

      <BackToTop />
    </div>
  );
}
