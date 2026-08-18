import React from 'react';
import type { Job, CandidateProfile } from '../types';
import { calculateMatch } from '../utils/matchEngine';
import { MapPin, Briefcase, ChevronRight } from 'lucide-react';

interface OpportunityFeedProps {
  jobs: Job[];
  selectedJobId: string;
  onSelectJob: (job: Job) => void;
  profile: CandidateProfile;
}

export const OpportunityFeed: React.FC<OpportunityFeedProps> = ({
  jobs,
  selectedJobId,
  onSelectJob,
  profile,
}) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5 pb-2 border-b border-dark-border/60">
        <h4 className="text-xs font-semibold text-dark-text uppercase tracking-wider">Opportunity Feed</h4>
        <p className="text-xs text-dark-muted">
          Select an opportunity below to inspect the dynamic match breakdown in the Match Lens panel.
        </p>
      </div>

      <div className="flex flex-col gap-3" role="tablist" aria-label="Job Opportunity Listings">
        {jobs.map(job => {
          const isSelected = job.id === selectedJobId;
          const matchAnalysis = calculateMatch(profile, job);
          const { fit } = matchAnalysis;

          // Determine fit badge colors
          let fitBadgeStyles = 'bg-slate-900 border-slate-700/60 text-slate-400';
          if (fit === 'Strong Fit') {
            fitBadgeStyles = 'bg-dark-accent/10 border-dark-accent/30 text-dark-accent';
          } else if (fit === 'Good Fit') {
            fitBadgeStyles = 'bg-dark-gap/10 border-dark-gap/30 text-dark-gap';
          }

          return (
            <button
              key={job.id}
              onClick={() => onSelectJob(job)}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`match-lens-panel-${job.id}`}
              id={`job-tab-${job.id}`}
              className={`flex flex-col text-left p-5 rounded-lg border transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-dark-accent/50 ${
                isSelected
                  ? 'bg-dark-card border-dark-accent shadow-[0_0_15px_rgba(16,185,129,0.06)]'
                  : 'bg-dark-panel hover:bg-dark-panel/80 hover:border-slate-700 border-dark-border'
              }`}
            >
              {/* Header: Title and Fit Badge */}
              <div className="flex items-start justify-between w-full gap-3">
                <div>
                  <h3 className="font-semibold text-sm text-dark-text leading-snug group-hover:text-white transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-xs text-dark-muted font-mono mt-0.5">{job.company}</p>
                </div>
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${fitBadgeStyles}`}>
                  {fit}
                </span>
              </div>

              {/* Subtitle details */}
              <div className="flex items-center gap-4 mt-3 text-xs text-dark-muted">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" />
                  {job.workStyle} · {job.experience}
                </span>
              </div>

              {/* Required Technology tags */}
              <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-dark-border/40 w-full">
                {job.requiredSkills.map(skill => {
                  const hasSkill = profile.skills.some(
                    s => s.toLowerCase() === skill.toLowerCase()
                  );
                  return (
                    <span
                      key={skill}
                      className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                        hasSkill
                          ? 'bg-dark-accent/10 text-dark-accent border border-dark-accent/20'
                          : 'bg-dark-bg/60 text-dark-muted border border-dark-border/40'
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
                {job.preferredSkills.slice(0, 1).map(skill => {
                  const hasSkill = profile.skills.some(
                    s => s.toLowerCase() === skill.toLowerCase()
                  );
                  return (
                    <span
                      key={skill}
                      className={`text-[10px] px-2 py-0.5 rounded font-mono border border-dashed ${
                        hasSkill
                          ? 'bg-dark-accent/15 text-dark-accent border-dark-accent/30'
                          : 'bg-dark-bg/30 text-dark-muted border-dark-border/20'
                      }`}
                      title="Preferred skill"
                    >
                      {skill}*
                    </span>
                  );
                })}
              </div>

              {/* Interactive Prompt Arrow */}
              <div className="flex items-center justify-end w-full mt-3 text-[10px] font-semibold tracking-wider text-dark-accent uppercase gap-1 self-end">
                <span>Why this role?</span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isSelected ? 'translate-x-0.5' : 'translate-x-0'}`} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="text-[10px] text-dark-muted mt-2 border border-dashed border-dark-border/60 p-3 rounded bg-dark-panel/40">
        <span className="font-semibold text-dark-text block mb-1">Honesty Disclaimer:</span>
        These listings represent mock user sandbox data. Clicking listings demonstrates client-side calculation; no external server requests are made.
      </div>
    </div>
  );
};
