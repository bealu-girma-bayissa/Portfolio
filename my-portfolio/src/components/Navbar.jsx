import { useState, useEffect } from 'react';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { SECTIONS, SECTION_IDS } from '../utils/constants.js';
import { personalInfo } from '../data/personalInfo.js';

function IconGitHub() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/**
 * Modern floating capsule navigation bar with active section highlighting
 * @param {Object} props
 * @param {Array} props.navItems - Array of navigation items [{id, label, path}]
 * @param {string} props.logo - Optional logo override
 */
function Navbar({ 
  navItems = SECTIONS,
  logo = 'Bealu.dev'
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const isActive = (sectionId) => activeSection === sectionId;

  return (
    <header className="fixed top-0 sm:top-3 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-300">
      {/* Floating Island Container */}
      <nav 
        className={`pointer-events-auto w-full max-w-6xl flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl sm:rounded-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-slate-900/5 border border-slate-200/90' 
            : 'bg-white/80 backdrop-blur-md shadow-sm border border-slate-200/60'
        }`}
      >
        {/* Brand Logo */}
        <a 
          href="#hero" 
          className="flex items-center gap-2 group flex-shrink-0"
          aria-label="Home"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-xs group-hover:scale-105 transition-transform">
            BG
          </span>
          <span className="font-bold text-slate-900 tracking-tight group-hover:text-primary-600 transition-colors text-base">
            Bealu<span className="text-primary-600 font-extrabold">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation Links with Modern Underline Indicator */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => {
            const active = isActive(item.id);
            return (
              <a
                key={item.id}
                href={item.path}
                className={`relative py-1.5 text-sm font-semibold tracking-normal transition-colors duration-200 group ${
                  active
                    ? 'text-primary-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{item.label}</span>
                {/* Active & Hover Underline Indicator */}
                <span
                  className={`absolute -bottom-0.5 left-0 h-[2.5px] rounded-full transition-all duration-300 ease-out ${
                    active
                      ? 'w-full bg-primary-600 opacity-100 shadow-xs shadow-primary-500/50'
                      : 'w-0 bg-primary-500/70 opacity-0 group-hover:w-full group-hover:opacity-100'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Right Action Icons & CTA */}
        <div className="hidden md:flex items-center gap-2.5">
          {personalInfo.github && (
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub Profile"
              className="p-2 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-all duration-200 border border-transparent hover:border-slate-200"
            >
              <IconGitHub />
            </a>
          )}

          <a
            href="#contact"
            className="inline-flex items-center px-4 py-1.5 text-xs font-semibold rounded-full bg-slate-900 text-white hover:bg-primary-600 transition-colors duration-200 shadow-xs"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 text-xl flex items-center justify-center"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="pointer-events-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs md:hidden z-40"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          
          {/* Mobile Menu Panel */}
          <div className="md:hidden fixed top-16 left-3 right-3 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-2xl p-4 z-50 animate-slideDown">
            <div className="space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={handleLinkClick}
                  className={`block px-4 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                    isActive(item.id)
                      ? 'bg-primary-50 text-primary-600 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-primary-600'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Mobile Footer Shortcuts */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 py-1 px-2"
                >
                  <IconGitHub />
                  <span>GitHub</span>
                </a>
              )}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="px-4 py-2 text-xs font-semibold rounded-full bg-primary-600 text-white hover:bg-primary-500 transition-colors"
              >
                Let's Talk →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
