import React, { useState } from 'react';
import { Check, Plus, Sparkles, ArrowRight } from 'lucide-react';

export const MiniDemo: React.FC = () => {
  const [skills, setSkills] = useState({
    React: true,
    TypeScript: true,
    Testing: false,
    'Node.js': false,
  });

  const toggleSkill = (skill: keyof typeof skills) => {
    setSkills(prev => ({
      ...prev,
      [skill]: !prev[skill],
    }));
  };

  // Logic:
  // - If has Node.js and React -> "Fullstack Engineering" path and "Product Engineer" role
  // - Else if has React and TS (no Node) -> "Frontend Engineering" path and "Senior Frontend Engineer" role
  // - Else if has TS and Node (no React) -> "Platform Engineering" path and "Developer Experience Engineer" role
  // - Else -> "General Software Engineering" path and "Explore Options"
  let path = 'Frontend Engineering';
  let role = 'Senior Frontend Engineer';
  let desc = 'Focus on UI interactions, TypeScript component design, and rendering performance.';
  let matchSummary = 'Satisfies primary frontend requirements. Gap in testing coverage.';

  if (skills['Node.js'] && skills.React) {
    path = 'Fullstack Product Engineering';
    role = 'Product Engineer';
    desc = 'Focus on feature development, server route implementations, and databases.';
    matchSummary = skills.Testing 
      ? 'Fully qualified across fullstack endpoints and testing flows.' 
      : 'Satisfies core feature dependencies. Gaps in automated test structures.';
  } else if (skills.TypeScript && skills['Node.js'] && !skills.React) {
    path = 'Developer Experience / Platform';
    role = 'Developer Experience Engineer';
    desc = 'Focus on build environments, CLI frameworks, and workflow automation.';
    matchSummary = 'Strong toolchain logic. Growth opportunities in client interactions.';
  } else if (!skills.React && !skills.TypeScript) {
    path = 'Core Development';
    role = 'Explore Sandbox Roles';
    desc = 'Expand active profile skills to unlock targeted roles.';
    matchSummary = 'Please toggle React or TypeScript to inspect matching mock roles.';
  } else if (skills.React && skills.TypeScript && skills.Testing) {
    path = 'Frontend Engineering';
    role = 'Senior Frontend Engineer';
    desc = 'Focus on UI interactions, TypeScript component design, and rendering performance.';
    matchSummary = 'Strong technical match. Zero skill gaps. High interview alignment.';
  }

  return (
    <section className="py-20 border-t border-dark-border/60 bg-dark-panel/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto border border-dark-border/80 bg-dark-panel rounded-xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12">
          
          {/* Left panel: Skill selectors */}
          <div className="md:col-span-5 p-6 border-r border-dark-border bg-dark-card/40 flex flex-col gap-4">
            <div>
              <span className="text-[9px] font-bold text-dark-accent font-mono uppercase tracking-wider">
                Interactive Widget
              </span>
              <h3 className="text-base font-bold text-dark-text mt-1">
                Change your profile.
              </h3>
              <p className="text-xs text-dark-muted mt-1 leading-normal">
                Toggle skills below to instantly see recommendations switch on the right.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {(Object.keys(skills) as Array<keyof typeof skills>).map(skill => {
                const checked = skills[skill];
                return (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`flex items-center justify-between p-3 border rounded text-xs font-semibold font-mono transition-all ${
                      checked
                        ? 'bg-dark-accent/15 border-dark-accent/40 text-dark-accent'
                        : 'bg-dark-bg/60 border-dark-border text-dark-muted hover:border-slate-700'
                    }`}
                  >
                    <span>{skill}</span>
                    <span className="flex items-center justify-center">
                      {checked ? (
                        <Check className="w-3.5 h-3.5 text-dark-accent" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-slate-600" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right panel: Dynamic recommendations */}
          <div className="md:col-span-7 p-6 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider">
                Matching Output
              </span>
              <div className="flex items-center gap-1 text-[10px] font-semibold text-dark-accent bg-dark-accent/15 px-2 py-0.5 border border-dark-accent/25 rounded-full">
                <Sparkles className="w-3 h-3" />
                <span>Live State Sync</span>
              </div>
            </div>

            {/* Path and Job Output */}
            <div className="flex flex-col gap-3">
              <div>
                <span className="text-[9px] font-bold text-dark-muted uppercase tracking-wider block">Recommended Pathway</span>
                <span className="text-sm font-semibold text-dark-text font-mono mt-0.5 block">{path}</span>
              </div>

              <div>
                <span className="text-[9px] font-bold text-dark-muted uppercase tracking-wider block">Target Opportunity</span>
                <span className="text-sm font-semibold text-dark-accent font-mono mt-0.5 block">{role}</span>
                <p className="text-xs text-dark-muted mt-1 leading-normal">{desc}</p>
              </div>
            </div>

            {/* Match lens summary */}
            <div className="bg-dark-bg/80 border border-dark-border p-3.5 rounded">
              <span className="text-[9px] font-bold text-dark-muted uppercase tracking-wider block">Lens Score Diagnostics</span>
              <div className="flex items-start gap-1.5 text-xs text-slate-300 font-mono mt-1">
                <ArrowRight className="w-3.5 h-3.5 text-dark-gap shrink-0 mt-0.5" />
                <span>{matchSummary}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
