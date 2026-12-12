import React, { useState, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import BackgroundGrid from './components/BackgroundGrid';
import BackToTop from './components/BackToTop';
import CrimsonCursor from './components/CrimsonCursor';
import SectionTransitionFX from './components/SectionTransitionFX';
import TechMarquee from './components/TechMarquee';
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
const SkillsSection = lazy(() => import('./sections/SkillsSection'));
const CertificatesSection = lazy(() => import('./sections/CertificatesSection'));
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
  const activeSection = useActiveSection(sectionIds, 110);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Project Genesis 3D Intro State: plays on first visit unless reduced motion is set; replayable from Footer/Terminal
  const [isIntroActive, setIsIntroActive] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      if (localStorage.getItem('genesisSeen')) return false;
      return true;
    } catch {
      return false;
    }
  });

  const handleTriggerIntro = () => {
    setIsIntroActive(true);
  };

  const handleCompleteIntro = () => {
    try {
      localStorage.setItem('genesisSeen', '1');
    } catch {
      // Ignore restricted storage errors
    }
    setIsIntroActive(false);
  };

  return (
    <div className={`relative min-h-screen ${theme === 'dark' ? 'dark' : ''} bg-[#F5F2ED] dark:bg-[#0B0B0E] text-[#201B1C] dark:text-[#F8F8F8] font-sans selection:bg-[#C92336]/20 selection:text-[#C92336] dark:selection:bg-[#D72638]/25 dark:selection:text-[#D72638] transition-colors duration-300`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#C92336] focus:text-white focus:font-mono focus:text-xs focus:font-bold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Crimson Arc Reactor Mouse-Follower Cursor */}
      <CrimsonCursor />

      {/* Subtle Magical Section Navigation Transitions */}
      <SectionTransitionFX />

      {/* Project Genesis: Cinematic 3D Arc Reactor Time Capsule Opening Sequence */}
      <AnimatePresence>
        {isIntroActive && (
          <motion.div
            key="genesis-intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.75, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[100]"
          >
            <Suspense fallback={null}>
              <GenesisIntro onComplete={handleCompleteIntro} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Geometric Architectural Grid & Ambient Glows */}
      <BackgroundGrid />

      {/* Floating Clean Glass Navigation with Theme Toggle */}
      <Navbar
        activeSection={activeSection}
        onToggleTerminal={() => setIsTerminalOpen((prev) => !prev)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Layout */}
      <main id="main-content" className="relative z-10">
        <HeroSection 
          onOpenTerminal={() => setIsTerminalOpen(true)} 
          onOpenResume={() => setIsResumeOpen(true)}
          theme={theme}
        />
        <TechMarquee />
        <AboutSection />
        <EducationSection />
        <Suspense
          fallback={
            <section id="skills" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-busy="true">
              <div className="h-[380px] rounded-2xl bg-[#ECE7E0]/50 dark:bg-[#16161B]/60 animate-pulse" />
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
              <div className="h-[380px] rounded-2xl bg-[#ECE7E0]/50 dark:bg-[#16161B]/60 animate-pulse" />
            </section>
          }
        >
          <CertificatesSection onSelectCertificate={(cert) => setSelectedCertificate(cert)} />
        </Suspense>
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer 
        onOpenTerminal={() => setIsTerminalOpen(true)} 
        onOpenResume={() => setIsResumeOpen(true)}
        onTriggerIntro={handleTriggerIntro}
      />

      {/* Interactive Modals (Code-Split) */}
      <Suspense fallback={null}>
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

      {/* Floating Back-To-Top Button */}
      <BackToTop />
    </div>
  );
}
