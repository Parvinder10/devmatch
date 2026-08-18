import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export const DeepDiveSection: React.FC = () => {
  // Local state representing active skills in the deep dive playground
  const [skills, setSkills] = useState({
    React: true,
    TypeScript: true,
    'Next.js': true,
    Testing: false,
  });

  const toggleSkill = (skill: keyof typeof skills) => {
    setSkills(prev => ({
      ...prev,
      [skill]: !prev[skill],
    }));
  };

  // Derived outputs for this specific role: Senior Frontend Engineer
  // Requirements: React (req), TypeScript (req), Next.js (req), Testing (req)
  const isReactMatched = skills.React;
  const isTsMatched = skills.TypeScript;
  const isNextMatched = skills['Next.js'];
  const isTestingMatched = skills.Testing;

  // Calculate gaps
  const gaps: string[] = [];
  if (!isReactMatched) gaps.push('React');
  if (!isTsMatched) gaps.push('TypeScript');
  if (!isNextMatched) gaps.push('Next.js');
  if (!isTestingMatched) gaps.push('Testing');

  // Compute recommendation
  let focus = 'Performance optimization and component architecture';
  let nextAction = 'Prepare one example of improving frontend performance.';

  if (gaps.length > 0) {
    const primaryGap = gaps[0];
    focus = `Focus on addressing your knowledge gap in ${primaryGap}`;
    if (primaryGap === 'Testing') {
      nextAction = 'Prepare a mock unit test suite using Vitest/React Testing Library.';
    } else {
      nextAction = `Review basic architecture and rendering patterns of ${primaryGap}.`;
    }
  }

  return (
    <section className="py-20 border-t border-dark-border/60 bg-dark-panel/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-[10px] font-semibold text-dark-accent uppercase tracking-widest block mb-3">
            Match Lens Deep Dive
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-dark-text tracking-tight leading-tight">
            See why a role fits <span className="bg-gradient-to-r from-dark-accent to-emerald-400 bg-clip-text text-transparent">before you apply.</span>
          </h2>
          <p className="text-xs text-dark-muted mt-4 leading-relaxed max-w-xl">
            Toggle your skills below to watch the matching pipeline calculate strong fits, highlight gaps, and update interview strategy in real-time.
          </p>
        </div>

        {/* Visual Playground */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#090D17] border border-dark-border/80 rounded-xl p-6 md:p-8">
          
          {/* Column 1: Your Skills Toggles */}
          <div className="lg:col-span-3 bg-dark-panel border border-dark-border p-5 rounded-lg flex flex-col gap-4">
            <div>
              <h4 className="text-xs font-bold text-dark-text uppercase tracking-wider">01. Your Skills</h4>
              <p className="text-[11px] text-dark-muted mt-1 leading-normal">
                Toggle skills in your profile to simulate changes.
              </p>
            </div>
            
            <div className="flex flex-col gap-2">
              {(Object.keys(skills) as Array<keyof typeof skills>).map(skill => {
                const isActive = skills[skill];
                return (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`flex items-center justify-between p-3 rounded border text-xs font-semibold font-mono text-left transition-all ${
                      isActive
                        ? 'bg-dark-accent/10 border-dark-accent/40 text-dark-accent'
                        : 'bg-dark-card/40 border-dark-border text-dark-muted hover:border-slate-700'
                    }`}
                  >
                    <span>{skill}</span>
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                      isActive ? 'bg-dark-accent text-dark-bg' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {isActive ? '✓' : '○'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: The Mapping Connectors */}
          <div className="lg:col-span-4 flex flex-col gap-4 p-5 bg-dark-panel border border-dark-border rounded-lg relative min-h-[220px] justify-center">
            <h4 className="text-xs font-bold text-dark-text uppercase tracking-wider absolute top-5 left-5">
              02. Requirements Mapping
            </h4>
            
            <div className="flex flex-col gap-3 mt-6">
              {/* React Row */}
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={isReactMatched ? 'text-dark-accent font-semibold' : 'text-dark-muted'}>
                  React
                </span>
                <div className="flex-1 mx-3 border-b border-dashed border-dark-border flex justify-center relative">
                  <div className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all duration-300 ${
                    isReactMatched ? 'bg-dark-accent animate-ping' : 'bg-slate-800'
                  }`}></div>
                </div>
                <span className={isReactMatched ? 'text-dark-accent font-semibold' : 'text-dark-gap'}>
                  {isReactMatched ? 'Matched' : 'Missing'}
                </span>
              </div>

              {/* TypeScript Row */}
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={isTsMatched ? 'text-dark-accent font-semibold' : 'text-dark-muted'}>
                  TypeScript
                </span>
                <div className="flex-1 mx-3 border-b border-dashed border-dark-border flex justify-center relative">
                  <div className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all duration-300 ${
                    isTsMatched ? 'bg-dark-accent animate-ping' : 'bg-slate-800'
                  }`}></div>
                </div>
                <span className={isTsMatched ? 'text-dark-accent font-semibold' : 'text-dark-gap'}>
                  {isTsMatched ? 'Matched' : 'Missing'}
                </span>
              </div>

              {/* Next.js Row */}
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={isNextMatched ? 'text-dark-accent font-semibold' : 'text-dark-muted'}>
                  Next.js
                </span>
                <div className="flex-1 mx-3 border-b border-dashed border-dark-border flex justify-center relative">
                  <div className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all duration-300 ${
                    isNextMatched ? 'bg-dark-accent animate-ping' : 'bg-slate-800'
                  }`}></div>
                </div>
                <span className={isNextMatched ? 'text-dark-accent font-semibold' : 'text-dark-gap'}>
                  {isNextMatched ? 'Matched' : 'Missing'}
                </span>
              </div>

              {/* Testing Row */}
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={isTestingMatched ? 'text-dark-accent font-semibold' : 'text-dark-muted'}>
                  Testing
                </span>
                <div className="flex-1 mx-3 border-b border-dashed border-dark-border flex justify-center relative">
                  <div className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all duration-300 ${
                    isTestingMatched ? 'bg-dark-accent animate-ping' : 'bg-slate-800'
                  }`}></div>
                </div>
                <span className={isTestingMatched ? 'text-dark-accent font-semibold' : 'text-dark-gap'}>
                  {isTestingMatched ? 'Matched' : 'Missing'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 3: The Target Output Match Lens */}
          <div className="lg:col-span-5 bg-[#0E1524] border border-dark-border/80 rounded-lg p-5 flex flex-col gap-4 shadow-inner">
            <div className="flex items-center justify-between border-b border-dark-border pb-3">
              <div>
                <h4 className="text-xs font-bold text-dark-text uppercase tracking-wider">03. Match Lens Output</h4>
                <p className="text-[10px] text-dark-muted font-mono mt-0.5">Role: Senior Frontend Engineer</p>
              </div>
              <span className={`text-[10px] font-mono font-semibold uppercase px-2 py-0.5 border rounded ${
                gaps.length === 0 
                  ? 'bg-dark-accent/15 border-dark-accent/30 text-dark-accent' 
                  : gaps.length === 1 
                  ? 'bg-dark-gap/15 border-dark-gap/30 text-dark-gap' 
                  : 'bg-blue-900/15 border-blue-800/30 text-blue-400'
              }`}>
                {gaps.length === 0 ? 'Strong Fit' : gaps.length === 1 ? 'Good Fit' : 'Explore'}
              </span>
            </div>

            {/* dynamic result breakdown */}
            <div className="flex flex-col gap-3.5">
              
              {/* matches */}
              <div>
                <span className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider block mb-1">Strong Matches</span>
                <div className="flex flex-wrap gap-1">
                  {(Object.keys(skills) as Array<keyof typeof skills>).map(skill => (
                    skills[skill] && (
                      <span key={skill} className="text-[10px] font-mono px-2 py-0.5 rounded bg-dark-accent/10 border border-dark-accent/20 text-dark-accent">
                        ✓ {skill}
                      </span>
                    )
                  ))}
                  {gaps.length === 4 && <span className="text-[10px] text-dark-muted italic">No matching skills</span>}
                </div>
              </div>

              {/* gaps */}
              <div>
                <span className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider block mb-1">Opportunities</span>
                <div className="flex flex-wrap gap-1">
                  {gaps.map(g => (
                    <span key={g} className="text-[10px] font-mono px-2 py-0.5 rounded bg-dark-gap/10 border border-dark-gap/20 text-dark-gap">
                      ○ {g}
                    </span>
                  ))}
                  {gaps.length === 0 && <span className="text-[10px] text-dark-accent font-semibold font-mono">None (Satisfies all)</span>}
                </div>
              </div>

              {/* Focus */}
              <div className="border-t border-dark-border/40 pt-3">
                <span className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-dark-gap" />
                  <span>Interview Focus</span>
                </span>
                <p className="text-xs text-slate-300 font-mono pl-3 border-l border-dark-gap">
                  {focus}
                </p>
              </div>

              {/* Next step */}
              <div className="bg-dark-accent/5 p-3 rounded border border-dark-accent/10">
                <span className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider block mb-1">Next Step Action</span>
                <div className="flex items-start gap-1.5 text-xs text-dark-accent font-mono mt-1">
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{nextAction}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
