import React from 'react';
import type { Job, CandidateProfile, MatchAnalysis } from '../types';
import { calculateMatch } from '../utils/matchEngine';
import { CheckCircle2, AlertCircle, Sparkles, Target, ArrowRight, CornerDownRight } from 'lucide-react';

interface MatchLensProps {
  selectedJob: Job;
  profile: CandidateProfile;
  isOpenOnMobile?: boolean;
  onCloseMobile?: () => void;
}

export const MatchLens: React.FC<MatchLensProps> = ({
  selectedJob,
  profile,
  isOpenOnMobile = false,
  onCloseMobile,
}) => {
  const analysis: MatchAnalysis = calculateMatch(profile, selectedJob);
  const { fit, strongMatches, yourEdge, opportunities, interviewFocus, nextStep } = analysis;

  // Fit-specific styles and badges
  let fitBadgeStyle = 'border-slate-800 text-slate-400 bg-slate-900/60';
  let fitText = '';
  if (fit === 'Strong Fit') {
    fitBadgeStyle = 'border-dark-accent/30 text-dark-accent bg-dark-accent/10';
    fitText = 'You possess all primary engineering competencies required for this role.';
  } else if (fit === 'Good Fit') {
    fitBadgeStyle = 'border-dark-gap/30 text-dark-gap bg-dark-gap/10';
    fitText = 'You have a near-complete match with only minor skill overlap gaps.';
  } else {
    fitBadgeStyle = 'border-blue-500/30 text-blue-400 bg-blue-500/10';
    fitText = 'This role is a growth opportunity to stretch and gain new skills.';
  }

  return (
    <div 
      className={`flex flex-col bg-dark-panel border border-dark-border rounded-lg shadow-sm h-full overflow-hidden ${
        isOpenOnMobile ? 'block' : 'hidden md:flex'
      }`}
      role="tabpanel"
      id={`match-lens-panel-${selectedJob.id}`}
      aria-labelledby={`job-tab-${selectedJob.id}`}
    >
      {/* Panel Header */}
      <div className="p-6 border-b border-dark-border/60 bg-dark-card/50 flex flex-col gap-2 relative">
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="absolute top-4 right-4 md:hidden text-xs text-dark-muted hover:text-white px-2 py-1 border border-dark-border rounded bg-dark-panel"
            aria-label="Close panel"
          >
            Close
          </button>
        )}
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-dark-accent" />
          <h4 className="text-xs font-semibold text-dark-text uppercase tracking-wider">Match Lens™</h4>
        </div>
        <div className="mt-2">
          <h3 className="font-bold text-lg text-dark-text leading-tight">{selectedJob.title}</h3>
          <p className="text-xs text-dark-muted font-mono mt-0.5">{selectedJob.company} · {selectedJob.location}</p>
        </div>
        
        {/* Fit Banner */}
        <div className={`mt-4 p-3.5 rounded border flex flex-col gap-1 ${fitBadgeStyle}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider">{fit}</span>
          </div>
          <p className="text-[11px] leading-relaxed opacity-90 mt-0.5">{fitText}</p>
        </div>
      </div>

      {/* Panel Body */}
      <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6 scrollbar-thin">
        {/* Strong Matches */}
        <div className="flex flex-col gap-2.5">
          <h5 className="text-[11px] font-semibold text-dark-muted uppercase tracking-wider">Strong Matches</h5>
          {strongMatches.length > 0 ? (
            <ul className="flex flex-col gap-2" role="list">
              {strongMatches.map(skill => (
                <li key={skill} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-dark-accent shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-dark-text font-medium">{skill}</strong> — Fully matches core requirements.
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-dark-muted italic">No core skill matches selected in your profile.</p>
          )}
        </div>

        {/* Your Edge */}
        <div className="flex flex-col gap-2.5">
          <h5 className="text-[11px] font-semibold text-dark-muted uppercase tracking-wider">Your Edge</h5>
          <ul className="flex flex-col gap-2" role="list">
            {yourEdge.map((edge, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-dark-accent shrink-0 mt-2"></div>
                <span>{edge}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Opportunities (Gaps) */}
        <div className="flex flex-col gap-2.5">
          <h5 className="text-[11px] font-semibold text-dark-muted uppercase tracking-wider">Opportunities for Growth</h5>
          {opportunities.length > 0 ? (
            <ul className="flex flex-col gap-2" role="list">
              {opportunities.map(skill => (
                <li key={skill} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <AlertCircle className="w-4 h-4 text-dark-gap shrink-0 mt-0.5" />
                  <span>
                    Missing <strong className="text-dark-text font-medium">{skill}</strong> in your profile.
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-dark-accent shrink-0 mt-0.5" />
              <span>Zero technical skill gaps. You satisfy all required competencies.</span>
            </div>
          )}
        </div>

        {/* Interview Focus */}
        <div className="flex flex-col gap-2.5 pt-4 border-t border-dark-border/40">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-dark-gap" />
            <h5 className="text-[11px] font-semibold text-dark-muted uppercase tracking-wider">Suggested Interview Focus</h5>
          </div>
          <div className="bg-dark-card/40 border border-dark-border/60 rounded p-3 flex gap-2">
            <CornerDownRight className="w-4 h-4 text-dark-gap shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300 leading-relaxed font-mono">
              {interviewFocus}
            </p>
          </div>
        </div>

        {/* Next Step */}
        <div className="flex flex-col gap-2.5 pt-4 border-t border-dark-border/40">
          <h5 className="text-[11px] font-semibold text-dark-muted uppercase tracking-wider">Next Step Action Plan</h5>
          <div className="bg-dark-accent/5 border border-dark-accent/20 rounded p-4 flex flex-col gap-2.5">
            <p className="text-xs text-slate-300 leading-relaxed">
              Before applying, complete this targeting recommendation:
            </p>
            <div className="flex items-start gap-2 bg-dark-bg/60 border border-dark-border p-2.5 rounded text-xs text-dark-accent font-mono font-medium">
              <ArrowRight className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{nextStep}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
