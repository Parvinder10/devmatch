import type { CandidateProfile, Job, MatchAnalysis, MatchFit } from '../types';

export function calculateMatch(profile: CandidateProfile, job: Job): MatchAnalysis {
  const profileSkillsSet = new Set(profile.skills.map(s => s.toLowerCase()));
  
  // 1. Calculate Strong Matches
  // These are skills that the job requires or prefers, and the candidate possesses
  const requiredMatched = job.requiredSkills.filter(skill => 
    profileSkillsSet.has(skill.toLowerCase())
  );
  
  const preferredMatched = job.preferredSkills.filter(skill => 
    profileSkillsSet.has(skill.toLowerCase())
  );

  const strongMatches = [...requiredMatched];
  
  // 2. Calculate Gaps (Opportunities)
  // Required skills that the candidate doesn't have selected
  const opportunities = job.requiredSkills.filter(skill => 
    !profileSkillsSet.has(skill.toLowerCase())
  );

  // 3. Calculate Your Edge
  // Preferred skills that the candidate has, plus interest alignments
  const yourEdge: string[] = [];
  
  // Add preferred skills that are matched
  preferredMatched.forEach(skill => {
    yourEdge.push(`Proficient in ${skill} (preferred skill)`);
  });

  // Align interests
  const profileInterestsSet = new Set(profile.interests.map(i => i.toLowerCase()));
  
  if (job.title.includes('UI') && profileInterestsSet.has('design systems')) {
    yourEdge.push('Strong interest in Design Systems matches UI focus');
  }
  if (job.title.includes('Developer Experience') && profileInterestsSet.has('developer tools')) {
    yourEdge.push('Interest in Developer Tools aligns with internal tool building');
  }
  if (job.title.includes('Product') && profileInterestsSet.has('apis')) {
    yourEdge.push('Interest in APIs maps well to full-stack feature delivery');
  }
  if (job.workStyle === 'Remote' && profileInterestsSet.has('open source')) {
    yourEdge.push('Open source experience indicates strong self-direction');
  }

  // If no specific edge is computed, provide a general one based on existing matching skills
  if (yourEdge.length === 0) {
    if (requiredMatched.length > 0) {
      yourEdge.push(`Solid foundation in core tools: ${requiredMatched.join(', ')}`);
    } else {
      yourEdge.push('Eager to expand skills into this domain');
    }
  }

  // 4. Calculate overall fit category qualitatively
  let fit: MatchFit = 'Explore';
  const totalRequired = job.requiredSkills.length;
  const matchedRequiredCount = requiredMatched.length;

  if (matchedRequiredCount === totalRequired) {
    fit = 'Strong Fit';
  } else if (matchedRequiredCount >= totalRequired - 1) {
    fit = 'Good Fit';
  } else {
    fit = 'Explore';
  }

  // 5. Dynamic Interview Focus and Next Steps
  let interviewFocus = job.interviewFocus;
  let nextStep = job.nextStep;

  if (opportunities.length > 0) {
    const primaryGap = opportunities[0];
    interviewFocus = `Address gap in ${primaryGap} and showcase rapid learning capacity`;
    
    if (primaryGap === 'Testing') {
      nextStep = 'Study unit testing strategies (e.g. Vitest, React Testing Library) and write a mock suite.';
    } else if (primaryGap === 'TypeScript') {
      nextStep = 'Prepare an example of refactoring a complex JS component to typed TS.';
    } else if (primaryGap === 'Next.js') {
      nextStep = 'Build a simple server-rendered route using Next.js App Router to understand SSR basics.';
    } else if (primaryGap === 'Node.js' || primaryGap === 'APIs') {
      nextStep = 'Review asynchronous request handling and design a basic Express/Fastify API endpoint.';
    } else if (primaryGap === 'Design Systems') {
      nextStep = 'Research component documentation, design tokens, and basic theme setups.';
    } else if (primaryGap === 'Accessibility') {
      nextStep = 'Check out standard semantic elements and run an accessibility audit with Lighthouse/axe-core.';
    } else if (primaryGap === 'Tooling') {
      nextStep = 'Familiarize yourself with bundlers like Vite or ESBuild and setup a basic config file.';
    } else if (primaryGap === 'Open Source') {
      nextStep = 'Find a small open-source project and look through their contribution/PR guidelines.';
    } else {
      nextStep = `Review core fundamentals of ${primaryGap} before speaking with the hiring manager.`;
    }
  } else if (preferredMatched.length === 0 && job.preferredSkills.length > 0) {
    // Has all required skills, but none of the preferred
    const primaryPreferred = job.preferredSkills[0];
    interviewFocus = `Emphasize strong required skills while addressing exposure to ${primaryPreferred}`;
    nextStep = `Read up on ${primaryPreferred} architectures to demonstrate structural familiarity during discussion.`;
  }

  return {
    fit,
    strongMatches,
    yourEdge,
    opportunities,
    interviewFocus,
    nextStep
  };
}
