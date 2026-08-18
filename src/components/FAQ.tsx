import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: 'What is DevMatch?',
      answer: 'DevMatch is a fictional developer opportunity platform built as a take-home frontend assignment. It demonstrates how developers can map their personal skillset and career paths to specific roles using qualitative fit logic rather than arbitrary numerical percentage indicators.',
    },
    {
      question: 'How does Match Lens work?',
      answer: 'The Match Lens is a dynamic analysis engine. It compares your active developer profile skills and interests directly with the job requirements. Instead of giving you a flat percentage, it classifies alignment (Strong Fit, Good Fit, Explore), points out exact technical gaps, and provides custom actionable preparation advice for each interview.',
    },
    {
      question: 'Does DevMatch automatically apply for jobs?',
      answer: 'No. DevMatch is a sandbox interface designed for interactive evaluation and stack mapping. It does not submit applications, store tracking cookies, or connect to external production candidate systems. All listings are mocked for demo purposes.',
    },
    {
      question: 'Can I change my skills and interests?',
      answer: 'Yes! The developer profile sidebar allows you to toggle any combinations of skills and interests. Toggling elements recalculates alignment, updates card states, and rebuilds the Match Lens analysis panels in real-time.',
    },
    {
      question: 'Does DevMatch use my resume?',
      answer: 'In this sandbox demonstration, fit calculations are derived dynamically from the active checkbox toggles on your profile. The project runs completely in the client browser and does not parse or upload resume documents.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleAccordion(index);
    }
  };

  return (
    <section id="faq" className="py-20 border-t border-dark-border/60 bg-dark-bg">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 text-center mx-auto">
          <span className="text-[10px] font-semibold text-dark-accent uppercase tracking-widest block mb-3">
            Diagnostics FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-dark-muted mt-2">
            Honest, transparent answers about the sandboxed application and match engines.
          </p>
        </div>

        {/* Accordion List */}
        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="border border-dark-border bg-dark-panel rounded-lg overflow-hidden transition-all duration-200"
              >
                {/* Header Button */}
                <button
                  onClick={() => toggleAccordion(index)}
                  onKeyDown={e => handleKeyDown(e, index)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold text-dark-text hover:text-dark-accent transition-colors focus:outline-none focus:ring-2 focus:ring-dark-accent cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-btn-${index}`}
                >
                  <span>{item.question}</span>
                  <ChevronDown className={`w-4 h-4 text-dark-muted transition-transform duration-300 ${isOpen ? 'rotate-180 text-dark-accent' : 'rotate-0'}`} />
                </button>

                {/* Content Panel */}
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-btn-${index}`}
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-48 border-t border-dark-border/60' : 'max-h-0'
                  }`}
                >
                  <p className="p-5 text-xs text-dark-muted leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
