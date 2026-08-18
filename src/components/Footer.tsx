import React from 'react';
import { Sparkles } from 'lucide-react';

interface FooterProps {
  onNavClick: (target: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  return (
    <footer className="border-t border-dark-border bg-[#070B14] py-12 md:py-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
        
        {/* Brand Column */}
        <div className="col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-dark-text font-bold text-base hover:opacity-90">
            <div className="w-6 h-6 rounded bg-dark-accent flex items-center justify-center text-dark-bg">
              <Sparkles className="w-3.5 h-3.5 text-dark-bg" />
            </div>
            <span>DEVMATCH</span>
          </div>
          <p className="text-xs text-dark-muted leading-relaxed max-w-sm">
            Fictional sandbox portfolio project showcasing qualitative software role matching logic and real-time frontend candidate-listing state engines.
          </p>
          <span className="text-[10px] text-dark-muted font-mono mt-4">
            © {new Date().getFullYear()} DevMatch. Sandbox take-home edition.
          </span>
        </div>

        {/* Product links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] font-bold text-dark-text uppercase tracking-widest">Product</h4>
          <ul className="flex flex-col gap-2 text-xs text-dark-muted" role="list">
            <li>
              <button onClick={() => onNavClick('explorer')} className="hover:text-dark-accent transition-colors text-left focus:outline-none cursor-pointer">
                Discover
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('sandbox')} className="hover:text-dark-accent transition-colors text-left focus:outline-none cursor-pointer">
                Match Lens
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('career-paths')} className="hover:text-dark-accent transition-colors text-left focus:outline-none cursor-pointer">
                Career Paths
              </button>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] font-bold text-dark-text uppercase tracking-widest">Resources</h4>
          <ul className="flex flex-col gap-2 text-xs text-dark-muted" role="list">
            <li>
              <button onClick={() => onNavClick('how-it-works')} className="hover:text-dark-accent transition-colors text-left focus:outline-none cursor-pointer">
                How It Works
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('faq')} className="hover:text-dark-accent transition-colors text-left focus:outline-none cursor-pointer">
                FAQ
              </button>
            </li>
          </ul>
        </div>

        {/* Legal Column */}
        <div className="flex flex-col gap-3">
          <h4 className="text-[10px] font-bold text-dark-text uppercase tracking-widest">Legal</h4>
          <ul className="flex flex-col gap-2 text-xs text-dark-muted" role="list">
            <li>
              <span className="hover:text-dark-text transition-colors">Privacy Policy</span>
            </li>
            <li>
              <span className="hover:text-dark-text transition-colors">Terms of Service</span>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
};
