import React from 'react';
import { UserCheck, Sparkles, Target } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 border-t border-dark-border/60 bg-dark-bg">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] font-semibold text-dark-accent uppercase tracking-widest block mb-3">
            System Design
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text tracking-tight">
            How DevMatch maps your career.
          </h2>
          <p className="text-xs text-dark-muted mt-2">
            No numerical black boxes. A direct, clear process from skill selections to your next interview.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-dark-border/60 ml-4 md:ml-6 flex flex-col gap-12 max-w-4xl">
          
          {/* Step 1 */}
          <div className="relative pl-10 md:pl-14 group">
            {/* Circle Badge Indicator */}
            <div className="absolute left-0 top-1.5 -translate-x-1/2 w-8 h-8 md:w-12 md:h-12 rounded-full bg-[#0E1524] border-2 border-dark-border flex items-center justify-center text-dark-muted group-hover:border-dark-accent group-hover:text-dark-accent transition-all duration-300">
              <UserCheck className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            
            <div>
              <span className="text-[9px] font-bold text-dark-accent font-mono uppercase tracking-wider">
                Step 01
              </span>
              <h3 className="text-base md:text-lg font-bold text-dark-text mt-1">
                Build your profile
              </h3>
              <p className="text-xs text-dark-muted leading-relaxed mt-2 max-w-2xl">
                Tell DevMatch what you know and what you want to build. Toggle skills like React, TypeScript, Node.js, and interests like Developer Tools or Design Systems to form your client state.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative pl-10 md:pl-14 group">
            {/* Circle Badge Indicator */}
            <div className="absolute left-0 top-1.5 -translate-x-1/2 w-8 h-8 md:w-12 md:h-12 rounded-full bg-[#0E1524] border-2 border-dark-border flex items-center justify-center text-dark-muted group-hover:border-dark-accent group-hover:text-dark-accent transition-all duration-300">
              <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            
            <div>
              <span className="text-[9px] font-bold text-dark-accent font-mono uppercase tracking-wider">
                Step 02
              </span>
              <h3 className="text-base md:text-lg font-bold text-dark-text mt-1">
                Explore your matches
              </h3>
              <p className="text-xs text-dark-muted leading-relaxed mt-2 max-w-2xl">
                Discover opportunities aligned with your skills and interests. Watch job listings dynamically flag fits and highlight relevant technologies, showing alignment levels transparently.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative pl-10 md:pl-14 group">
            {/* Circle Badge Indicator */}
            <div className="absolute left-0 top-1.5 -translate-x-1/2 w-8 h-8 md:w-12 md:h-12 rounded-full bg-[#0E1524] border-2 border-dark-border flex items-center justify-center text-dark-muted group-hover:border-dark-accent group-hover:text-dark-accent transition-all duration-300">
              <Target className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            
            <div>
              <span className="text-[9px] font-bold text-dark-accent font-mono uppercase tracking-wider">
                Step 03
              </span>
              <h3 className="text-base md:text-lg font-bold text-dark-text mt-1">
                Understand your next move
              </h3>
              <p className="text-xs text-dark-muted leading-relaxed mt-2 max-w-2xl">
                Open the Match Lens panel to view strong matches, your personal candidate edge, and missing gaps. Review custom checklists mapping out what to study and what examples to prepare before speaking with hiring managers.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
