import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import BackgroundGrid from './components/BackgroundGrid';
import BackToTop from './components/BackToTop';
import DeveloperTerminal from './components/DeveloperTerminal';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import CertificateViewerModal from './components/CertificateViewerModal';
import GenesisIntro from './components/genesis/GenesisIntro';
import CrimsonCursor from './components/CrimsonCursor';
import SectionTransitionFX from './components/SectionTransitionFX';
import TechMarquee from './components/TechMarquee';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import CertificatesSection from './sections/CertificatesSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { certificatesData } from './data/portfolioData';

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

  // Project Genesis 3D Intro State: auto-runs when website initiates
  const [isIntroActive, setIsIntroActive] = useState(true);

  const handleTriggerIntro = () => {
    setIsIntroActive(true);
  };

  return (
    <div className={`relative min-h-screen ${theme === 'dark' ? 'dark' : ''} bg-[#F5F2E9] dark:bg-[#0B0B0E] text-[#172723] dark:text-[#F8F8F8] font-sans selection:bg-[#007F73]/20 selection:text-[#007F73] dark:selection:bg-[#D72638]/25 dark:selection:text-[#D72638] transition-colors duration-300`}>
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
            <GenesisIntro
              onComplete={() => {
                setIsIntroActive(false);
              }}
            />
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
      <main className="relative z-10">
        <HeroSection 
          onOpenTerminal={() => setIsTerminalOpen(true)} 
          onOpenResume={() => setIsResumeOpen(true)}
          theme={theme}
        />
        <TechMarquee />
        <AboutSection />
        <EducationSection />
        <SkillsSection
          theme={theme}
          onSelectProject={(proj) => setSelectedProject(proj)}
        />
        <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />
        <ExperienceSection onSelectCertificate={(cert) => setSelectedCertificate(cert)} />
        <CertificatesSection onSelectCertificate={(cert) => setSelectedCertificate(cert)} />
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer 
        onOpenTerminal={() => setIsTerminalOpen(true)} 
        onOpenResume={() => setIsResumeOpen(true)}
        onTriggerIntro={handleTriggerIntro}
      />

      {/* Interactive Developer Terminal Modal */}
      <DeveloperTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onTriggerIntro={handleTriggerIntro}
      />

      {/* Unified Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Certificate Viewer Modal with Zoom, Nav & Download */}
      <CertificateViewerModal
        certificate={selectedCertificate}
        certificates={certificatesData}
        isOpen={!!selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
        onSelectCertificate={(cert) => setSelectedCertificate(cert)}
      />

      {/* Curriculum Vitae / Resume Preview Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        theme={theme}
      />

      {/* Floating Back-To-Top Button */}
      <BackToTop />
    </div>
  );
}
