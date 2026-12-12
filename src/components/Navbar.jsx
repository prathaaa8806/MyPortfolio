import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, ChevronRight, Sun, Moon } from 'lucide-react';
import { personalProfile } from '../data/portfolioData';
import SignatureCoreLogo from './SignatureCoreLogo';
import { navigateToSection } from '../utils/sectionNavigation';

const navItems = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Certificates', href: '#certificates', id: 'certificates' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ activeSection, onToggleTerminal, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigateToSection(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-3 px-4 sm:px-6 lg:px-8 ${
          scrolled
            ? 'bg-[#F5F2ED]/92 dark:bg-[#0B0B0E]/92 backdrop-blur-xl border-b border-[#DED6CE] dark:border-[#2A2A34] shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo / Brand Indicator */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group cursor-pointer shrink-0"
          >
            <div className="relative flex items-center justify-center shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[#C92336]/15 dark:bg-[#D72638]/20 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-300"
              />
              <SignatureCoreLogo
                variant="compact"
                size={40}
                interactive
                className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-[0_2px_6px_rgba(201,35,54,0.22)] dark:drop-shadow-[0_2px_8px_rgba(215,38,56,0.35)]"
                alt="Pratha More — Signature Core Logo"
              />
            </div>
            <div className="flex flex-col whitespace-nowrap">
              <span className="text-sm font-bold tracking-tight text-[#201B1C] dark:text-[#F8F8F8] group-hover:text-[#C92336] dark:group-hover:text-[#D72638] transition-colors flex items-center gap-1.5">
                {personalProfile.name}
                <span className="w-1.5 h-1.5 rounded-full bg-[#C92336] dark:bg-[#D72638] animate-pulse shrink-0" />
              </span>
              <span className="text-[10px] font-mono font-semibold text-[#C92336] dark:text-[#D72638] tracking-wider uppercase">
                AI / ML ENGINEER
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Clean Floating Glass Pill) */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/90 dark:bg-[#16161B]/90 backdrop-blur-md rounded-full px-3 py-1.5 border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#C92336] dark:hover:text-[#D72638]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] shadow-md shadow-[#C92336]/25 dark:shadow-[#D72638]/30"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons: Theme Toggle, Terminal, Mobile Menu */}
          <div className="flex items-center gap-2.5">
            {/* Theme Toggle Button (Light/Dark Mode) */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleTheme();
              }}
              className="p-2 rounded-full bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] shadow-sm transition-all duration-200 cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#E8DCC6] pointer-events-none" />
              ) : (
                <Moon className="w-4 h-4 text-[#C92336] pointer-events-none" />
              )}
            </button>

            {/* Interactive Terminal Toggle Button */}
            <button
              onClick={onToggleTerminal}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1E1E24] hover:bg-[#ECE7E0] dark:hover:bg-[#26262E] border border-[#DED6CE] dark:border-[#2A2A34] hover:border-[#C92336] dark:hover:border-[#D72638] text-xs font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#D72638] shadow-sm transition-all duration-200 group"
              title="Open Interactive Developer Terminal"
            >
              <Terminal className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638] group-hover:rotate-12 transition-transform" />
              <span className="hidden sm:inline text-xs">
                terminal
              </span>
              <kbd className="hidden lg:inline text-[9px] bg-[#C92336]/10 dark:bg-[#D72638]/20 px-1.5 py-0.5 rounded text-[#C92336] dark:text-[#E8DCC6] font-mono">
                &gt;_
              </kbd>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-50 lg:hidden bg-white/95 dark:bg-[#16161B]/95 backdrop-blur-2xl rounded-2xl p-5 border border-[#DED6CE] dark:border-[#2A2A34] shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#C92336]/15 to-[#7E1C2A]/15 dark:from-[#D72638]/20 dark:to-[#8B1E2D]/20 text-[#C92336] dark:text-[#D72638] border border-[#C92336]/30 dark:border-[#D72638]/40'
                        : 'text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#C92336] dark:hover:text-[#D72638] hover:bg-[#ECE7E0] dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#DED6CE] dark:border-[#2A2A34] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onToggleTheme();
                  }}
                  className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#DED6CE] dark:border-[#2A2A34] bg-white dark:bg-[#1E1E24] text-xs font-mono font-bold text-[#201B1C] dark:text-[#E8DCC6]"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-[#E8DCC6]" /> : <Moon className="w-4 h-4 text-[#C92336]" />}
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onToggleTerminal();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-xs font-mono font-bold shadow-md shadow-[#C92336]/20 dark:shadow-[#D72638]/20"
                >
                  <Terminal className="w-4 h-4" />
                  Dev Terminal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
