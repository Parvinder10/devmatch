import React from 'react';
import { ArrowRight } from 'lucide-react';

interface FinalCtaProps {
  onCtaClick: (target: string) => void;
}

export const FinalCTA: React.FC<FinalCtaProps> = ({ onCtaClick }) => {
  return (
    <section className="py-20 border-t border-dark-border/60 bg-dark-panel/10 bg-dot-pattern">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center relative z-10">
        
        <h2 className="text-3xl md:text-5xl font-bold text-dark-text tracking-tight leading-tight mb-4">
          Find the opportunity that <br className="hidden md:inline" />
          <span className="bg-gradient-to-r from-dark-accent to-emerald-400 bg-clip-text text-transparent">
            makes sense for you.
          </span>
        </h2>
        
        <p className="max-w-xl mx-auto text-xs md:text-sm text-dark-muted leading-relaxed mb-8">
          Stop scrolling through roles. Start exploring the ones worth your attention. Toggle your skills, inspect alignments, and step into interviews prepared.
        </p>

        <button
          onClick={() => onCtaClick('sandbox')}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-dark-accent text-dark-bg font-bold text-sm rounded shadow-lg hover:bg-emerald-400 transition-all focus:ring-2 focus:ring-dark-accent cursor-pointer"
        >
          <span>Find my matches</span>
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>
    </section>
  );
};
