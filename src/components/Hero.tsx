import React from 'react';
import { ArrowRight, Code2, Sparkles, Terminal } from 'lucide-react';

interface HeroProps {
  onCtaClick: (target: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-grid-pattern bg-dot-pattern">
      {/* Decorative Radial Glows (Restrained) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-dark-accent/5 blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        {/* Editorial Subheader */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-dark-panel border border-dark-border rounded-full text-xs font-semibold text-dark-accent mb-6 animate-fade-in">
          <Terminal className="w-3.5 h-3.5" />
          <span className="font-mono text-[10px] tracking-wider uppercase">Built for Frontend & Fullstack Engineers</span>
        </div>

        {/* Headline */}
        <h1 className="max-w-4xl text-4xl md:text-6xl font-bold text-dark-text tracking-tight leading-[1.08] mb-6 animate-slide-up">
          Don’t just find jobs. <br className="hidden md:inline" />
          <span className="bg-gradient-to-r from-dark-accent to-emerald-400 bg-clip-text text-transparent">
            Find the ones that fit.
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="max-w-2xl text-base md:text-lg text-dark-muted leading-relaxed mb-10 animate-slide-up [animation-delay:100ms]">
          Discover engineering opportunities based on what you know, what you want to build, and where you want your career to go. No fake ratings. Fully explainable fit.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-slide-up [animation-delay:200ms]">
          <button
            onClick={() => onCtaClick('sandbox')}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-dark-accent text-dark-bg font-bold text-sm rounded shadow-lg hover:bg-emerald-400 transition-all focus:ring-2 focus:ring-dark-accent cursor-pointer"
          >
            <span>Find my matches</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => onCtaClick('how-it-works')}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-dark-panel border border-dark-border text-dark-text font-bold text-sm rounded hover:bg-dark-card hover:border-slate-600 transition-all cursor-pointer"
          >
            <span>See how it works</span>
          </button>
        </div>

        {/* Communication Points Teaser */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full border-t border-b border-dark-border/60 py-6 mb-12 text-left">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded bg-dark-panel border border-dark-border flex items-center justify-center text-dark-accent shrink-0">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-dark-text uppercase tracking-wider">Dev Profile Centric</h4>
              <p className="text-xs text-dark-muted mt-1 leading-relaxed">
                Define your exact skills. Toggling details modifies listings immediately.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded bg-dark-panel border border-dark-border flex items-center justify-center text-dark-accent shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-dark-text uppercase tracking-wider">Explainable Fits</h4>
              <p className="text-xs text-dark-muted mt-1 leading-relaxed">
                The Match Lens explains code stack alignments, edges, and organizational gaps.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded bg-dark-panel border border-dark-border flex items-center justify-center text-dark-accent shrink-0">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-dark-text uppercase tracking-wider">Interview Blueprints</h4>
              <p className="text-xs text-dark-muted mt-1 leading-relaxed">
                Obtain concrete action checklists and focus areas customized for each role.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
