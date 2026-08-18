import React, { useState, useEffect } from 'react';
import type { Job, CandidateProfile } from '../types';
import { calculateMatch } from '../utils/matchEngine';
import { Briefcase, MapPin, Search, Sparkles } from 'lucide-react';

interface OpportunityExplorerProps {
  jobs: Job[];
  profile: CandidateProfile;
  onSelectJob: (job: Job) => void;
  onScrollToSandbox: () => void;
  initialRoleFilter: string;
}

export const OpportunityExplorer: React.FC<OpportunityExplorerProps> = ({
  jobs,
  profile,
  onSelectJob,
  onScrollToSandbox,
  initialRoleFilter,
}) => {
  // Filter States
  const [filterRole, setFilterRole] = useState<string>('All');
  const [filterStyle, setFilterStyle] = useState<string>('All');
  const [filterExp, setFilterExp] = useState<string>('All');

  // Synchronize with external Career Path changes
  useEffect(() => {
    setFilterRole(initialRoleFilter);
  }, [initialRoleFilter]);

  // Perform filtering
  const filteredJobs = jobs.filter(job => {
    // Role filter matches title keywords
    if (filterRole !== 'All') {
      if (filterRole === 'Frontend' && !job.title.includes('Frontend') && !job.title.includes('UI')) {
        return false;
      }
      if (filterRole === 'DevEx' && !job.title.includes('Experience') && !job.title.includes('Tooling')) {
        return false;
      }
      if (filterRole === 'Product' && !job.title.includes('Product')) {
        return false;
      }
    }

    // Work style filter
    if (filterStyle !== 'All' && job.workStyle !== filterStyle) {
      return false;
    }

    // Experience filter
    if (filterExp !== 'All' && job.experience !== filterExp) {
      return false;
    }

    return true;
  });

  const handleJobCardClick = (job: Job) => {
    onSelectJob(job);
    onScrollToSandbox();
  };

  return (
    <section id="explorer" className="py-20 border-t border-dark-border/60 bg-dark-bg">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="text-[10px] font-semibold text-dark-accent uppercase tracking-widest block mb-3">
              Browse Sandbox Listings
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-text tracking-tight">
              Explore opportunities in your stack.
            </h2>
            <p className="text-xs text-dark-muted mt-2">
              All jobs listed are sandboxed demonstration roles to test the Match Lens analysis engine.
            </p>
          </div>
          
          <div className="text-[10px] font-semibold uppercase tracking-wider text-dark-accent bg-dark-accent/15 px-3 py-1.5 border border-dark-accent/25 rounded-full inline-flex items-center gap-1.5 self-start md:self-auto">
            <Search className="w-3.5 h-3.5" />
            <span>Showing {filteredJobs.length} Fictional Roles</span>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-dark-panel border border-dark-border rounded-lg mb-8">
          {/* Role Category */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider">
              Engineering Domain
            </label>
            <select
              value={filterRole}
              onChange={e => setFilterRole(e.target.value)}
              className="bg-dark-card border border-dark-border text-xs text-dark-text rounded px-3 py-2 focus:ring-2 focus:ring-dark-accent focus:outline-none cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Frontend">Frontend / UI Engineering</option>
              <option value="DevEx">Developer Experience (DX)</option>
              <option value="Product">Product Engineering</option>
            </select>
          </div>

          {/* Work Style */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider">
              Work Location Style
            </label>
            <select
              value={filterStyle}
              onChange={e => setFilterStyle(e.target.value)}
              className="bg-dark-card border border-dark-border text-xs text-dark-text rounded px-3 py-2 focus:ring-2 focus:ring-dark-accent focus:outline-none cursor-pointer"
            >
              <option value="All">All Locations</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          {/* Experience level */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold text-dark-muted uppercase tracking-wider">
              Experience Target
            </label>
            <select
              value={filterExp}
              onChange={e => setFilterExp(e.target.value)}
              className="bg-dark-card border border-dark-border text-xs text-dark-text rounded px-3 py-2 focus:ring-2 focus:ring-dark-accent focus:outline-none cursor-pointer"
            >
              <option value="All">All Levels</option>
              <option value="Mid-level">Mid-level</option>
              <option value="Senior">Senior</option>
            </select>
          </div>
        </div>

        {/* Opportunities Cards Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map(job => {
              const analysis = calculateMatch(profile, job);
              const { fit, strongMatches, opportunities: gaps } = analysis;

              // Determine fit colors
              let fitColorClass = 'text-slate-400 border-slate-700/60 bg-slate-900/60';
              if (fit === 'Strong Fit') {
                fitColorClass = 'text-dark-accent border-dark-accent/20 bg-dark-accent/5';
              } else if (fit === 'Good Fit') {
                fitColorClass = 'text-dark-gap border-dark-gap/20 bg-dark-gap/5';
              }

              return (
                <div
                  key={job.id}
                  onClick={() => handleJobCardClick(job)}
                  className="flex flex-col justify-between p-6 bg-dark-panel border border-dark-border/80 hover:border-slate-600 rounded-lg shadow-sm group cursor-pointer transition-all duration-300 relative overflow-hidden"
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="font-bold text-base text-dark-text group-hover:text-dark-accent transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-xs text-dark-muted font-mono mt-0.5">{job.company}</p>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border uppercase tracking-wider ${fitColorClass}`}>
                      {fit}
                    </span>
                  </div>

                  <div className="flex gap-4 text-xs text-dark-muted mb-6">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      {job.workStyle} · {job.experience}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-dark-border/40">
                    <div className="flex items-center gap-2 text-[10px] font-semibold tracking-wider text-dark-accent uppercase">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Inspect Match Lens</span>
                    </div>
                    <div className="text-[10px] text-dark-muted font-mono">
                      {strongMatches.length} matches · {gaps.length} gaps
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center p-12 bg-dark-panel border border-dashed border-dark-border rounded-lg">
            <p className="text-sm text-dark-muted italic">
              No matching sandbox roles found. Try resetting your filter settings.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
