import React from 'react';
import type { CandidateProfile } from '../types';
import { Layout, Cpu, Settings } from 'lucide-react';

interface CareerPathsProps {
  profile: CandidateProfile;
  onSelectCategory: (category: string) => void;
  onScrollToExplorer: () => void;
}

export const CareerPaths: React.FC<CareerPathsProps> = ({
  profile,
  onSelectCategory,
  onScrollToExplorer,
}) => {
  const profileSkills = new Set(profile.skills.map(s => s.toLowerCase()));

  // Path 1: Frontend Engineering
  // Skills mapping
  const feSkills = ['react', 'typescript', 'next.js'];
  const matchedFe = feSkills.filter(s => profileSkills.has(s)).length;
  const feFit = matchedFe === 3 ? 'Strong Fit' : matchedFe >= 1 ? 'Good Fit' : 'Explore';

  // Path 2: Design Systems
  const dsSkills = ['react', 'design systems', 'accessibility'];
  const matchedDs = dsSkills.filter(s => profileSkills.has(s)).length;
  const dsFit = matchedDs === 3 ? 'Strong Fit' : matchedDs >= 1 ? 'Good Fit' : 'Explore';

  // Path 3: Developer Experience
  const dxSkills = ['typescript', 'tooling', 'open source'];
  const matchedDx = dxSkills.filter(s => profileSkills.has(s)).length;
  const dxFit = matchedDx === 3 ? 'Strong Fit' : matchedDx >= 1 ? 'Good Fit' : 'Explore';

  const handlePathClick = (category: string) => {
    onSelectCategory(category);
    onScrollToExplorer();
  };

  const getFitBadgeStyle = (fit: string) => {
    if (fit === 'Strong Fit') return 'bg-dark-accent/10 border-dark-accent/30 text-dark-accent';
    if (fit === 'Good Fit') return 'bg-dark-gap/10 border-dark-gap/30 text-dark-gap';
    return 'bg-blue-900/10 border-blue-800/30 text-blue-400';
  };

  return (
    <section id="career-paths" className="py-20 border-t border-dark-border/60 bg-dark-panel/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-[10px] font-semibold text-dark-accent uppercase tracking-widest block mb-3">
            Career Architecture
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text tracking-tight">
            Where could your skills take you?
          </h2>
          <p className="text-xs text-dark-muted mt-3 leading-relaxed">
            Click on a career pathway below to automatically filter sandbox job opportunities matched to those core roles.
          </p>
        </div>

        {/* 3 Career Pathway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Path 1 */}
          <div 
            onClick={() => handlePathClick('Frontend')}
            className="p-6 bg-[#090D17] border border-dark-border/80 hover:border-dark-accent/50 rounded-lg group cursor-pointer transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="w-10 h-10 rounded bg-dark-panel border border-dark-border flex items-center justify-center text-dark-accent">
                  <Layout className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${getFitBadgeStyle(feFit)}`}>
                  {feFit}
                </span>
              </div>
              <h3 className="font-bold text-base text-dark-text group-hover:text-dark-accent transition-colors">
                Frontend Engineering
              </h3>
              <p className="text-xs text-dark-muted mt-2 leading-relaxed">
                Focus on application UI, frameworks, TypeScript rendering performance, and interactive client workflows.
              </p>
            </div>
            
            <div className="flex flex-col gap-2 mt-6 pt-4 border-t border-dark-border/40">
              <span className="text-[9px] font-semibold text-dark-muted uppercase tracking-wider">Required skills</span>
              <div className="flex gap-1.5 flex-wrap">
                {feSkills.map(s => (
                  <span key={s} className="text-[9px] px-1.5 py-0.5 bg-dark-card border border-dark-border rounded font-mono capitalize">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Path 2 */}
          <div 
            onClick={() => handlePathClick('Frontend')} // Design systems falls under Frontend domain filter in our simplified mock filters
            className="p-6 bg-[#090D17] border border-dark-border/80 hover:border-dark-accent/50 rounded-lg group cursor-pointer transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="w-10 h-10 rounded bg-dark-panel border border-dark-border flex items-center justify-center text-dark-accent">
                  <Settings className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${getFitBadgeStyle(dsFit)}`}>
                  {dsFit}
                </span>
              </div>
              <h3 className="font-bold text-base text-dark-text group-hover:text-dark-accent transition-colors">
                Design Systems
              </h3>
              <p className="text-xs text-dark-muted mt-2 leading-relaxed">
                Bridge the gap between design and code by building reusable, highly accessible (A11y) token-driven UI frameworks.
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-6 pt-4 border-t border-dark-border/40">
              <span className="text-[9px] font-semibold text-dark-muted uppercase tracking-wider">Required skills</span>
              <div className="flex gap-1.5 flex-wrap">
                {dsSkills.map(s => (
                  <span key={s} className="text-[9px] px-1.5 py-0.5 bg-dark-card border border-dark-border rounded font-mono capitalize">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Path 3 */}
          <div 
            onClick={() => handlePathClick('DevEx')}
            className="p-6 bg-[#090D17] border border-dark-border/80 hover:border-dark-accent/50 rounded-lg group cursor-pointer transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="w-10 h-10 rounded bg-dark-panel border border-dark-border flex items-center justify-center text-dark-accent">
                  <Cpu className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${getFitBadgeStyle(dxFit)}`}>
                  {dxFit}
                </span>
              </div>
              <h3 className="font-bold text-base text-dark-text group-hover:text-dark-accent transition-colors">
                Developer Experience (DX)
              </h3>
              <p className="text-xs text-dark-muted mt-2 leading-relaxed">
                Build command-line interfaces, compiler configs, automated test runners, and infrastructure that power dev velocity.
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-6 pt-4 border-t border-dark-border/40">
              <span className="text-[9px] font-semibold text-dark-muted uppercase tracking-wider">Required skills</span>
              <div className="flex gap-1.5 flex-wrap">
                {dxSkills.map(s => (
                  <span key={s} className="text-[9px] px-1.5 py-0.5 bg-dark-card border border-dark-border rounded font-mono capitalize">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
