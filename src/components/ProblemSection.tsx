import React from 'react';
import { Eye, Info, Layers } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 border-t border-dark-border/60 bg-dark-bg/60">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] font-semibold text-dark-accent uppercase tracking-widest block mb-3">
            The Status Quo
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-dark-text tracking-tight leading-tight">
            Most job boards tell you what the role is. <br className="hidden md:inline" />
            They don’t tell you <span className="text-dark-gap">why it fits</span>.
          </h2>
        </div>

        {/* 3 Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Problem 01 */}
          <div className="flex flex-col gap-4 p-6 bg-dark-panel border border-dark-border/80 rounded-lg relative overflow-hidden group">
            <span className="text-4xl font-mono font-bold text-dark-border/60 block group-hover:text-dark-accent/40 transition-colors">
              01
            </span>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-dark-muted" />
              <h3 className="font-semibold text-sm text-dark-text uppercase tracking-wider">Too many tabs</h3>
            </div>
            <p className="text-xs text-dark-muted leading-relaxed">
              Developers search across dozens of opportunities, bookmarking tabs, trying to keep track of disjointed company stack listings manually.
            </p>
          </div>

          {/* Problem 02 */}
          <div className="flex flex-col gap-4 p-6 bg-dark-panel border border-dark-border/80 rounded-lg relative overflow-hidden group">
            <span className="text-4xl font-mono font-bold text-dark-border/60 block group-hover:text-dark-accent/40 transition-colors">
              02
            </span>
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-dark-muted" />
              <h3 className="font-semibold text-sm text-dark-text uppercase tracking-wider">Too little context</h3>
            </div>
            <p className="text-xs text-dark-muted leading-relaxed">
              A standard job title doesn't tell you whether your personal experience matches. You are left guessing if they actually value your specific skill mix.
            </p>
          </div>

          {/* Problem 03 */}
          <div className="flex flex-col gap-4 p-6 bg-dark-panel border border-dark-border/80 rounded-lg relative overflow-hidden group">
            <span className="text-4xl font-mono font-bold text-dark-border/60 block group-hover:text-dark-accent/40 transition-colors">
              03
            </span>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-dark-muted" />
              <h3 className="font-semibold text-sm text-dark-text uppercase tracking-wider">Too much guesswork</h3>
            </div>
            <p className="text-xs text-dark-muted leading-relaxed">
              You invest hours applying and doing screening calls, only to discover later that your core strengths didn't match the hiring team's specific focus.
            </p>
          </div>

        </div>

        {/* Resolve block */}
        <div className="mt-16 p-8 bg-dark-accent/5 border border-dark-accent/25 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-dark-accent uppercase tracking-wider">The DevMatch Core</span>
            <p className="text-sm font-semibold text-dark-text">
              We replace guesswork with engineering analysis. We show you the exact math of the role.
            </p>
          </div>
          <div className="px-5 py-2.5 bg-dark-accent text-dark-bg font-bold text-xs uppercase tracking-wider rounded">
            DevMatch makes the reasoning visible.
          </div>
        </div>

      </div>
    </section>
  );
};
