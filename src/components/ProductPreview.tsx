import React, { useState } from 'react';
import type { Job, CandidateProfile } from '../types';
import { MOCK_JOBS } from '../data/mockData';
import { CandidateProfileComponent } from './CandidateProfile';
import { OpportunityFeed } from './OpportunityFeed';
import { MatchLens } from './MatchLens';
import { Sparkles, User, Briefcase, Eye } from 'lucide-react';

interface ProductPreviewProps {
  profile: CandidateProfile;
  selectedJob: Job;
  onToggleSkill: (skill: string) => void;
  onToggleInterest: (interest: string) => void;
  onSelectJob: (job: Job) => void;
}

export const ProductPreview: React.FC<ProductPreviewProps> = ({
  profile,
  selectedJob,
  onToggleSkill,
  onToggleInterest,
  onSelectJob,
}) => {
  // Mobile active tab state
  const [activeTab, setActiveTab] = useState<'profile' | 'feed' | 'match'>('feed');

  const handleSelectJobOnMobile = (job: Job) => {
    onSelectJob(job);
    setActiveTab('match'); // Auto-switch tab to Match Lens for best UX
  };

  return (
    <div className="w-full bg-dark-bg border border-dark-border/80 rounded-xl overflow-hidden shadow-2xl relative">
      {/* Premium Dashboard Header Chrome */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#090D17] border-b border-dark-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
          </div>
          <span className="text-xs text-dark-muted font-mono ml-4">devmatch_sandbox_v1.0.4</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-dark-accent bg-dark-accent/15 px-2.5 py-1 rounded-full border border-dark-accent/20">
          <Sparkles className="w-3 h-3" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">Interactive Live App</span>
        </div>
      </div>

      {/* Mobile Tab Selectors (visible only on mobile/tablet) */}
      <div className="flex border-b border-dark-border md:hidden bg-dark-panel/40">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'profile'
              ? 'border-dark-accent text-dark-accent bg-dark-panel/20'
              : 'border-transparent text-dark-muted hover:text-dark-text'
          }`}
          aria-selected={activeTab === 'profile'}
          role="tab"
        >
          <User className="w-4 h-4" />
          <span>Profile</span>
        </button>
        <button
          onClick={() => setActiveTab('feed')}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'feed'
              ? 'border-dark-accent text-dark-accent bg-dark-panel/20'
              : 'border-transparent text-dark-muted hover:text-dark-text'
          }`}
          aria-selected={activeTab === 'feed'}
          role="tab"
        >
          <Briefcase className="w-4 h-4" />
          <span>Feed</span>
        </button>
        <button
          onClick={() => setActiveTab('match')}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'match'
              ? 'border-dark-accent text-dark-accent bg-dark-panel/20'
              : 'border-transparent text-dark-muted hover:text-dark-text'
          }`}
          aria-selected={activeTab === 'match'}
          role="tab"
        >
          <Eye className="w-4 h-4" />
          <span>Match Lens</span>
        </button>
      </div>

      {/* Main Dashboard Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-0 min-h-[580px] bg-dark-panel/25">
        {/* Column 1: Candidate Profile */}
        <div 
          className={`col-span-1 md:col-span-3 border-r border-dark-border h-full ${
            activeTab === 'profile' ? 'block' : 'hidden md:block'
          }`}
        >
          <CandidateProfileComponent
            profile={profile}
            onToggleSkill={onToggleSkill}
            onToggleInterest={onToggleInterest}
          />
        </div>

        {/* Column 2: Opportunity Feed */}
        <div 
          className={`col-span-1 md:col-span-4 border-r border-dark-border p-6 overflow-y-auto max-h-[640px] h-full ${
            activeTab === 'feed' ? 'block' : 'hidden md:block'
          }`}
        >
          <OpportunityFeed
            jobs={MOCK_JOBS}
            selectedJobId={selectedJob.id}
            onSelectJob={handleSelectJobOnMobile}
            profile={profile}
          />
        </div>

        {/* Column 3: Match Lens */}
        <div 
          className={`col-span-1 md:col-span-5 max-h-[640px] h-full overflow-y-auto ${
            activeTab === 'match' ? 'block' : 'hidden md:block'
          }`}
        >
          <MatchLens
            selectedJob={selectedJob}
            profile={profile}
            isOpenOnMobile={activeTab === 'match'}
            onCloseMobile={() => setActiveTab('feed')}
          />
        </div>
      </div>
    </div>
  );
};
