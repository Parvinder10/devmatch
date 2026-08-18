export interface CandidateProfile {
  name: string;
  role: string;
  skills: string[];
  interests: string[];
}

export type WorkStyle = 'Remote' | 'Hybrid' | 'On-site';
export type ExperienceLevel = 'Junior' | 'Mid-level' | 'Senior';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  workStyle: WorkStyle;
  experience: ExperienceLevel;
  requiredSkills: string[];
  preferredSkills: string[];
  interviewFocus: string;
  nextStep: string;
}

export type MatchFit = 'Strong Fit' | 'Good Fit' | 'Explore';

export interface MatchAnalysis {
  fit: MatchFit;
  strongMatches: string[];
  yourEdge: string[];
  opportunities: string[]; // gaps
  interviewFocus: string;
  nextStep: string;
}
