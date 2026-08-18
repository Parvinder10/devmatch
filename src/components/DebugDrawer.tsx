import React, { useEffect, useState } from 'react';
import type { CandidateProfile, Job, MatchAnalysis } from '../types';

interface DebugDrawerProps {
  profile: CandidateProfile;
  selectedJob: Job;
  match: MatchAnalysis;
}

export const DebugDrawer: React.FC<DebugDrawerProps> = ({ profile, selectedJob, match }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle debug drawer on Ctrl + Shift + D
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 h-96 bg-[#0E1524] border-t border-dark-border text-xs font-mono z-50 flex flex-col shadow-2xl animate-slide-up"
      role="dialog"
      aria-label="Developer Debug Console"
    >
      <div className="flex items-center justify-between px-4 py-2 bg-[#080C16] border-b border-dark-border">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-dark-text font-bold uppercase tracking-wider text-[10px]">DevMatch Score Diagnostics</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-dark-muted hover:text-white px-2 py-0.5 border border-dark-border rounded bg-dark-panel hover:bg-red-950/20 hover:border-red-900 transition-colors"
          aria-label="Close Debug Drawer"
        >
          [ESC] Close
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 overflow-y-auto flex-1 select-text">
        {/* Column 1: Candidate State */}
        <div className="flex flex-col gap-2 p-3 bg-dark-panel rounded border border-dark-border">
          <h3 className="text-dark-accent font-semibold border-b border-dark-border pb-1">CANDIDATE_PROFILE</h3>
          <pre className="text-[10px] leading-relaxed text-slate-300 whitespace-pre-wrap">
            {JSON.stringify(profile, null, 2)}
          </pre>
        </div>

        {/* Column 2: Selected Job State */}
        <div className="flex flex-col gap-2 p-3 bg-dark-panel rounded border border-dark-border">
          <h3 className="text-sky-400 font-semibold border-b border-dark-border pb-1">ACTIVE_JOB_LISTING</h3>
          <pre className="text-[10px] leading-relaxed text-slate-300 whitespace-pre-wrap">
            {JSON.stringify(
              {
                id: selectedJob.id,
                title: selectedJob.title,
                requiredSkills: selectedJob.requiredSkills,
                preferredSkills: selectedJob.preferredSkills,
              },
              null,
              2
            )}
          </pre>
        </div>

        {/* Column 3: Compute Matrix */}
        <div className="flex flex-col gap-2 p-3 bg-dark-panel rounded border border-dark-border">
          <h3 className="text-dark-gap font-semibold border-b border-dark-border pb-1">COMPUTED_MATCH_LENS</h3>
          <pre className="text-[10px] leading-relaxed text-slate-300 whitespace-pre-wrap">
            {JSON.stringify(match, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};
