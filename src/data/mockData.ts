import type { CandidateProfile, Job } from '../types';

export const AVAILABLE_SKILLS = [
  'React',
  'TypeScript',
  'Next.js',
  'Testing',
  'Node.js',
  'Accessibility',
  'Design Systems',
  'Tooling',
  'Open Source',
  'APIs'
];

export const AVAILABLE_INTERESTS = [
  'Frontend',
  'Developer Tools',
  'Design Systems',
  'Accessibility',
  'APIs',
  'Open Source'
];

export const DEFAULT_PROFILE: CandidateProfile = {
  name: 'Alex Rivera',
  role: 'Frontend Engineer',
  skills: ['React', 'TypeScript', 'Next.js', 'Design Systems'],
  interests: ['Frontend', 'Developer Tools', 'Design Systems']
};

export const MOCK_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Engineer',
    company: 'SaaSify Inc.',
    location: 'Remote (US/Europe)',
    workStyle: 'Remote',
    experience: 'Senior',
    requiredSkills: ['React', 'TypeScript', 'Next.js'],
    preferredSkills: ['Testing', 'Design Systems'],
    interviewFocus: 'Performance optimization and component architecture',
    nextStep: 'Prepare one example of improving frontend performance.'
  },
  {
    id: 'job-2',
    title: 'Product Engineer',
    company: 'FlowState Dev',
    location: 'Remote (Global)',
    workStyle: 'Remote',
    experience: 'Mid-level',
    requiredSkills: ['React', 'Node.js', 'APIs'],
    preferredSkills: ['TypeScript', 'Testing'],
    interviewFocus: 'Full-stack user workflows & backend API integration',
    nextStep: 'Be ready to explain how you design and scale secure endpoints.'
  },
  {
    id: 'job-3',
    title: 'UI Engineer',
    company: 'PixelCraft Systems',
    location: 'San Francisco, CA',
    workStyle: 'Hybrid',
    experience: 'Mid-level',
    requiredSkills: ['React', 'Design Systems', 'Accessibility'],
    preferredSkills: ['TypeScript', 'Testing'],
    interviewFocus: 'Component API design, WCAG compliance, & micro-interactions',
    nextStep: 'Prepare to walk through building a complex keyboard-navigable component.'
  },
  {
    id: 'job-4',
    title: 'Developer Experience Engineer',
    company: 'ToolChain HQ',
    location: 'Remote (US)',
    workStyle: 'Remote',
    experience: 'Senior',
    requiredSkills: ['TypeScript', 'Tooling', 'Open Source'],
    preferredSkills: ['Node.js', 'Testing'],
    interviewFocus: 'CLI workflows, bundlers, and developer workflow speeds',
    nextStep: 'Prepare a case study of improving feedback loops or build pipeline times.'
  }
];
