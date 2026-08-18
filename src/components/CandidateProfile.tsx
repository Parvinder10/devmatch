import React from 'react';
import type { CandidateProfile } from '../types';
import { AVAILABLE_SKILLS, AVAILABLE_INTERESTS } from '../data/mockData';
import { Check, Plus, User } from 'lucide-react';

interface CandidateProfileProps {
  profile: CandidateProfile;
  onToggleSkill: (skill: string) => void;
  onToggleInterest: (interest: string) => void;
}

export const CandidateProfileComponent: React.FC<CandidateProfileProps> = ({
  profile,
  onToggleSkill,
  onToggleInterest,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent, type: 'skill' | 'interest', value: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (type === 'skill') {
        onToggleSkill(value);
      } else {
        onToggleInterest(value);
      }
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-dark-panel border border-dark-border rounded-lg shadow-sm h-full">
      {/* Profile Header */}
      <div className="flex items-center gap-4 pb-5 border-b border-dark-border/60">
        <div className="w-12 h-12 rounded-full bg-dark-card border border-dark-border flex items-center justify-center text-dark-accent">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-semibold text-dark-text text-base leading-tight">{profile.name}</h3>
          <p className="text-xs text-dark-muted mt-0.5">{profile.role}</p>
        </div>
      </div>

      {/* Skills Section */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold text-dark-text uppercase tracking-wider">Developer Skills</h4>
          <span className="text-[10px] text-dark-muted font-mono bg-dark-card px-1.5 py-0.5 rounded border border-dark-border/40">
            {profile.skills.length} selected
          </span>
        </div>
        <p className="text-xs text-dark-muted leading-relaxed">
          Toggle skills to see how they impact your fit and update the Match Lens recommendations instantly.
        </p>
        <div className="flex flex-wrap gap-2 mt-1" role="group" aria-label="Skills Selector">
          {AVAILABLE_SKILLS.map(skill => {
            const isSelected = profile.skills.includes(skill);
            return (
              <button
                key={skill}
                onClick={() => onToggleSkill(skill)}
                onKeyDown={(e) => handleKeyDown(e, 'skill', skill)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-dark-accent ${
                  isSelected
                    ? 'bg-dark-accent/10 border-dark-accent/40 text-dark-accent'
                    : 'bg-dark-card/40 border-dark-border text-dark-muted hover:border-slate-600 hover:text-dark-text'
                }`}
                aria-pressed={isSelected}
              >
                {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interests Section */}
      <div className="flex flex-col gap-3 pt-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold text-dark-text uppercase tracking-wider">Career Interests</h4>
          <span className="text-[10px] text-dark-muted font-mono bg-dark-card px-1.5 py-0.5 rounded border border-dark-border/40">
            {profile.interests.length} selected
          </span>
        </div>
        <p className="text-xs text-dark-muted leading-relaxed">
          Interests align with roles to calculate your edge score and customize your direction paths.
        </p>
        <div className="flex flex-wrap gap-2 mt-1" role="group" aria-label="Interests Selector">
          {AVAILABLE_INTERESTS.map(interest => {
            const isSelected = profile.interests.includes(interest);
            return (
              <button
                key={interest}
                onClick={() => onToggleInterest(interest)}
                onKeyDown={(e) => handleKeyDown(e, 'interest', interest)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-dark-accent ${
                  isSelected
                    ? 'bg-dark-accent/10 border-dark-accent/40 text-dark-accent'
                    : 'bg-dark-card/40 border-dark-border text-dark-muted hover:border-slate-600 hover:text-dark-text'
                }`}
                aria-pressed={isSelected}
              >
                {isSelected ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-dark-accent"></span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                )}
                {interest}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
