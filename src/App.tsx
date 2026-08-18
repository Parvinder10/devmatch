import { useState } from 'react';
import type { Job, CandidateProfile } from './types';
import { DEFAULT_PROFILE, MOCK_JOBS } from './data/mockData';
import { calculateMatch } from './utils/matchEngine';

// Components
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductPreview } from './components/ProductPreview';
import { ProblemSection } from './components/ProblemSection';
import { DeepDiveSection } from './components/DeepDiveSection';
import { OpportunityExplorer } from './components/OpportunityExplorer';
import { CareerPaths } from './components/CareerPaths';
import { HowItWorks } from './components/HowItWorks';
import { MiniDemo } from './components/MiniDemo';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { DebugDrawer } from './components/DebugDrawer';

function App() {
  // Global React States
  const [profile, setProfile] = useState<CandidateProfile>(DEFAULT_PROFILE);
  const [selectedJob, setSelectedJob] = useState<Job>(MOCK_JOBS[0]);
  const [explorerCategory, setExplorerCategory] = useState<string>('All');

  // Handle skill toggling
  const handleToggleSkill = (skill: string) => {
    setProfile(prev => {
      const skills = prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill];
      return { ...prev, skills };
    });
  };

  // Handle interest toggling
  const handleToggleInterest = (interest: string) => {
    setProfile(prev => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  // Select job
  const handleSelectJob = (job: Job) => {
    setSelectedJob(job);
  };

  // Scroll to section helper
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Derived match analytics for the selected job (used for debug drawer)
  const activeMatch = calculateMatch(profile, selectedJob);

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text selection:bg-dark-accent/25 selection:text-white">
      {/* Fixed Navigation Bar */}
      <Navbar onNavClick={handleScrollToSection} />

      {/* Hero Section */}
      <div id="hero">
        <Hero onCtaClick={handleScrollToSection} />
      </div>

      {/* Main Sandbox Interactive Experience */}
      <section id="sandbox" className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
        <div className="mb-10 text-center md:text-left max-w-xl">
          <span className="text-[10px] font-semibold text-dark-accent uppercase tracking-widest block mb-2">
            Signature Workspace
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark-text">
            Interact with the Match Lens.
          </h2>
          <p className="text-xs text-dark-muted mt-2 leading-relaxed">
            Configure your developer capabilities on the left, click opportunities in the center feed, and read the explainable Match Lens fit parameters on the right.
          </p>
        </div>

        {/* Dashboard Grid */}
        <ProductPreview
          profile={profile}
          selectedJob={selectedJob}
          onToggleSkill={handleToggleSkill}
          onToggleInterest={handleToggleInterest}
          onSelectJob={handleSelectJob}
        />
      </section>

      {/* Problem Section */}
      <ProblemSection />

      {/* Deep Dive Section */}
      <DeepDiveSection />

      {/* Career Paths Pathway Selection */}
      <CareerPaths
        profile={profile}
        onSelectCategory={setExplorerCategory}
        onScrollToExplorer={() => handleScrollToSection('explorer')}
      />

      {/* Opportunity Explorer with synced filters */}
      <OpportunityExplorer
        jobs={MOCK_JOBS}
        profile={profile}
        onSelectJob={handleSelectJob}
        onScrollToSandbox={() => handleScrollToSection('sandbox')}
        initialRoleFilter={explorerCategory}
      />

      {/* How it Works step-by-step layout */}
      <HowItWorks />

      {/* Mini Demo Component */}
      <div id="mini-demo">
        <MiniDemo />
      </div>

      {/* FAQ Accordions */}
      <FAQ />

      {/* Final CTA Banner */}
      <FinalCTA onCtaClick={handleScrollToSection} />

      {/* Footer Nodes */}
      <Footer onNavClick={handleScrollToSection} />

      {/* Diagnostic Debug console (Easter Egg, triggers via Ctrl+Shift+D) */}
      <DebugDrawer
        profile={profile}
        selectedJob={selectedJob}
        match={activeMatch}
      />
    </div>
  );
}

export default App;
