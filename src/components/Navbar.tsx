import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Discover', target: 'explorer' },
    { label: 'Match Lens', target: 'sandbox' },
    { label: 'Career Paths', target: 'career-paths' },
    { label: 'How It Works', target: 'how-it-works' },
    { label: 'FAQ', target: 'faq' },
  ];

  const handleLinkClick = (target: string) => {
    onNavClick(target);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-dark-bg/85 backdrop-blur-md border-b border-dark-border/80">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => handleLinkClick('hero')}
          className="flex items-center gap-2 text-dark-text font-bold text-lg tracking-tight hover:opacity-90 focus:outline-none cursor-pointer"
        >
          <div className="w-7 h-7 rounded bg-gradient-to-tr from-dark-accent to-emerald-400 flex items-center justify-center text-dark-bg">
            <Sparkles className="w-4 h-4 text-dark-bg" />
          </div>
          <span>DEVMATCH</span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <button
              key={link.label}
              onClick={() => handleLinkClick(link.target)}
              className="text-xs font-semibold text-dark-muted hover:text-dark-text transition-colors tracking-wide uppercase focus:outline-none cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => handleLinkClick('sandbox')}
            className="px-4 py-2 bg-dark-accent/10 border border-dark-accent/30 text-dark-accent rounded text-xs font-bold hover:bg-dark-accent/20 transition-all focus:outline-none cursor-pointer"
          >
            Find my matches
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-1 text-dark-muted hover:text-dark-text focus:outline-none cursor-pointer"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-b border-dark-border bg-dark-panel p-6 flex flex-col gap-5 animate-fade-in absolute w-full left-0 top-16 shadow-xl">
          <div className="flex flex-col gap-4">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.target)}
                className="text-left text-sm font-semibold text-dark-muted hover:text-dark-text py-1 transition-colors tracking-wide uppercase focus:outline-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => handleLinkClick('sandbox')}
            className="w-full py-3 bg-dark-accent text-dark-bg font-bold text-center rounded text-xs uppercase tracking-wider hover:bg-emerald-400 transition-all focus:outline-none cursor-pointer"
          >
            Find my matches
          </button>
        </div>
      )}
    </nav>
  );
};
