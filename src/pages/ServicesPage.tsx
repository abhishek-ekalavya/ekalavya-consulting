import React, { useState } from 'react';
import { ArrowRight, Shield, Award, Target, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HowWeWork } from '../components/HowWeWork';
import { getDossiers, DossierItem } from '../data/contentLoader';

interface ServicesPageProps {
  onLockTarget: () => void;
  onSelectLongGame?: () => void;
  onSelectShortGame?: () => void;
  onSelectSmartGame?: () => void;
}

const servicesFaqItems = [
  {
    question: 'What is a fractional CMO?',
    answer:
      'A senior marketing head you bring in part-time, with the strategy, budget control and team leadership of a full-time CMO.',
  },
  {
    question: 'How is it different from an agency?',
    answer:
      'An agency delivers a service. A fractional CMO owns the plan and the result, and manages agencies and vendors for you.',
  },
  {
    question: 'Can I hire you for just one project?',
    answer:
      'Yes. Specialised Execution is built for one asset or one campaign.',
  },
  {
    question: 'What does AI automation mean in marketing?',
    answer:
      'Systems that follow up new leads in seconds, draft and schedule content in your brand voice, and send weekly reports on spend, leads and sales.',
  },
  {
    question: 'Which industries do you work in?',
    answer:
      'Any industry. We have worked with brands in real estate, hospitality, manufacturing, automotive, agri inputs, FMCG and sports, and the approach carries across sectors. Our founder, Abhishek Bhowmick, has 22+ years of marketing experience with global brands. Tell us your category on the first call and we will show you how we would approach it.',
  },
  {
    question: 'Where are you based?',
    answer:
      'Mumbai, working remote first with brands across India and the Middle East.',
  },
  {
    question: 'What does it cost?',
    answer:
      'It depends on the scope. We quote after the first call.',
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onLockTarget }) => {
  const allDossiers: DossierItem[] = getDossiers();
  const featured = allDossiers.filter((d) => d.featured);
  const displayStudies = (featured.length > 0 ? featured : allDossiers).slice(0, 3);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const getCardIcon = (index: number) => {
    if (index === 0) return <Shield className="h-5 w-5" />;
    if (index === 1) return <Award className="h-5 w-5" />;
    return <Target className="h-5 w-5" />;
  };

  return (
    <div className="bg-[#0A1931] min-h-screen">
      {/* 1. Starts directly with Three Parts, Simple Precision, Zero Waste through Book a Call */}
      <HowWeWork onLockTarget={onLockTarget} />

      {/* 2. Three Featured Case Study Cards (Aligned identically to the 3 columns above) */}
      <section
        id="services-featured-case-studies"
        aria-label="Featured Case Studies"
        className="w-full bg-[#0A1931] border-b border-white/10 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 sm:mb-16 max-w-3xl text-center">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#00D080] uppercase block mb-3">
              VERIFIED CASE STUDIES
            </span>
            <h2 className="font-cinzel text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Proof of Precision
            </h2>
            <p className="mt-4 text-base text-white/75 sm:text-lg">
              Not theory. Battlefield results.
            </p>
          </div>

          {/* 3-column grid matching HowWeWork alignment */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-8">
            {displayStudies.map((study, index) => {
              const displayImage = study.heroImages?.[0] || '';
              const displayCategory = study.tags?.[0] || 'BRAND ARCHITECTURE & GTM';
              const displayOutcome = study.outcome || 'Strategic Turnkey Launch';
              const displaySummary = study.subtitle || study.context?.slice(0, 160) || '';

              return (
                <div
                  key={study.id || study.slug || index}
                  className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#071326] overflow-hidden transition-all duration-300 hover:border-[#00D080] hover:shadow-2xl hover:shadow-black/60"
                >
                  {displayImage && (
                    <div className="relative h-[180px] w-full overflow-hidden rounded-t-xl bg-[#0A1931]">
                      <img
                        src={displayImage}
                        alt={study.title}
                        className="h-full w-full object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-[#0A1931]/60 transition-opacity duration-300"
                        aria-hidden="true"
                      />
                      <div className="absolute top-3 left-3 z-10">
                        <span className="rounded border border-white/20 bg-[#0A1931]/80 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] font-semibold text-white/80 tracking-wider uppercase">
                          DOSSIER // 0{index + 1}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#00D080]">
                            {getCardIcon(index)}
                          </div>
                          <div>
                            <h3 className="font-cinzel text-lg font-bold tracking-wide text-white">
                              {study.title}
                            </h3>
                            <span className="font-mono text-[10px] tracking-wider text-white/50 uppercase block">
                              {displayCategory}
                            </span>
                          </div>
                        </div>

                        {!displayImage && (
                          <span className="rounded border border-white/20 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/60 tracking-wider uppercase">
                            DOSSIER // 0{index + 1}
                          </span>
                        )}
                      </div>

                      <div className="mb-4 rounded-lg border border-[#00D080]/30 bg-[#00D080]/10 p-3">
                        <span className="font-mono text-xs font-semibold text-[#00D080] block uppercase tracking-wider">
                          OUTCOME METRIC
                        </span>
                        <p className="font-cinzel text-base font-bold text-white mt-1">
                          {displayOutcome}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-white/70 line-clamp-3">
                        {displaySummary}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                      <Link
                        to="/case-studies"
                        className="font-mono text-xs font-bold text-[#00D080] group-hover:text-[#00ba76] inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>View Execution</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <span className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
                        DOSSIER
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Services FAQs (Matches Clearing The Fog styling) */}
      <section
        id="services-faq-section"
        aria-label="Frequently Asked Questions"
        className="w-full bg-[#0A1931] border-b border-white/10 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 sm:mb-16 max-w-3xl text-center">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#00D080] uppercase block mb-3">
              MECHANICS &amp; HESITATIONS
            </span>
            <h2 className="font-cinzel text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Clearing The Fog
            </h2>
            <p className="mt-4 text-base text-white/75 sm:text-lg">
              Direct answers on how we work, what we build, and where we fit.
            </p>
          </div>

          <div className="space-y-4">
            {servicesFaqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={idx}
                  id={`services-faq-item-${idx + 1}`}
                  className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-[#00D080] bg-[#071326] shadow-lg shadow-black/40'
                      : 'border-white/10 bg-[#071326]/60 hover:border-white/25 hover:bg-[#071326]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-xs font-bold text-[#00D080] sm:text-sm pt-0.5">
                        {num}.
                      </span>
                      <span className="font-cinzel text-base font-bold leading-snug text-white sm:text-lg">
                        {item.question}
                      </span>
                    </div>

                    <div
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-all ${
                        isOpen
                          ? 'border-[#00D080] bg-[#00D080] text-black shadow-md shadow-[#00D080]/30'
                          : 'border-[#00D080]/40 bg-[#00D080]/10 text-[#00D080] hover:bg-[#00D080]/20'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/10 px-5 sm:px-6 pb-6 pt-4 text-white/80">
                        <p className="text-sm leading-relaxed sm:text-base pl-8 sm:pl-9">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
