import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Shield, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getDossiers, DossierItem } from '../data/contentLoader';

function getCardHighlight(study: DossierItem): { label: string; text: string } | null {
  if (study.outcome && study.outcome.trim()) {
    return { label: 'KEY OUTCOME', text: study.outcome.trim() };
  }

  if (study.concept && study.concept.trim()) {
    const firstLine = study.concept
      .split('\n')
      .map((line) => line.replace(/^[“"']+|[”"']+$/g, '').trim())
      .find(Boolean);

    if (firstLine) {
      return { label: 'THE IDEA', text: firstLine };
    }
  }

  if (study.scope && study.scope.trim()) {
    return { label: 'SCOPE', text: study.scope.trim() };
  }

  return null;
}

export const CaseStudiesPage: React.FC = () => {
  const dossiers: DossierItem[] = getDossiers();
  const [selectedTag, setSelectedTag] = useState<string>('ALL');

  const allTags = [
    'ALL',
    ...Array.from(
      new Set(
        dossiers.flatMap((d) =>
          d.category ? [d.category] : d.tags || []
        )
      )
    ),
  ];

  const filteredDossiers =
    selectedTag === 'ALL'
      ? dossiers
      : dossiers.filter(
          (d) =>
            d.category === selectedTag || d.tags?.includes(selectedTag)
        );

  return (
    <div className="min-h-screen bg-[#071326] text-white pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Navigation & Header */}
        <div className="mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#00D080] hover:underline uppercase tracking-wider mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Base
          </Link>

          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#00D080] uppercase block mb-2">
            OPERATIONAL DOSSIERS
          </span>
          <h1 className="font-cinzel text-3xl font-extrabold sm:text-5xl text-white">
            Precision Case Studies
          </h1>
          <p className="mt-4 text-white/70 max-w-2xl text-base sm:text-lg">
            Documented transformations, turnkey brand builds, and high-stakes market entries.
          </p>
        </div>

        {/* Category Filters */}
        {allTags.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-12">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded text-xs font-mono tracking-wider transition-all ${
                  selectedTag === tag
                    ? 'bg-[#00D080] text-[#071326] font-bold'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:border-[#00D080]/50'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Dossiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredDossiers.map((study, idx) => {
            const displayImage = study.heroImages?.[0] || '';
            const displayCategory =
              study.category || study.tags?.[0] || 'STRATEGY & EXECUTION';
            const dossierUrl = `/case-studies/${study.slug || study.id}`;
            const entryCode = study.id || `0${idx + 1}`;
            const highlight = getCardHighlight(study);

            return (
              <article
                key={study.id || study.slug || idx}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A1931] overflow-hidden transition-all duration-300 hover:border-[#00D080] hover:shadow-2xl hover:shadow-black/60"
              >
                <div>
                  {/* Dedicated Top 16:9 Visual Frame on Every Card (Keeps Both Columns Perfectly Aligned) */}
                  <Link
                    to={dossierUrl}
                    className="block relative aspect-video w-full overflow-hidden bg-[#071326] border-b border-white/10"
                  >
                    {displayImage ? (
                      <img
                        src={displayImage}
                        alt={study.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="relative h-full w-full flex flex-col justify-between p-6 sm:p-8 bg-[radial-gradient(circle_at_top_right,rgba(0,208,128,0.12),transparent_60%)]">
                        <div className="flex items-center justify-between">
                          <span className="rounded border border-[#00D080]/30 bg-[#00D080]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#00D080] tracking-widest uppercase">
                            CASE DOSSIER // {entryCode}
                          </span>
                          <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
                            EKALAVYA VAULT
                          </span>
                        </div>

                        <div>
                          <span className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase block mb-1.5">
                            {displayCategory}
                          </span>
                          <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-white/90 tracking-tight group-hover:text-[#00D080] transition-colors">
                            {study.title}
                          </div>
                        </div>
                      </div>
                    )}
                  </Link>

                  {/* Lower Content Half (Aligned Across All Cards) */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#00D080]">
                          {idx % 2 === 0 ? (
                            <Shield className="h-5 w-5" />
                          ) : (
                            <Award className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <Link to={dossierUrl}>
                            <h2 className="font-cinzel text-xl font-bold tracking-wide text-white hover:text-[#00D080] transition-colors">
                              {study.title}
                            </h2>
                          </Link>
                          <span className="font-mono text-[10px] tracking-wider text-white/55 uppercase block mt-0.5">
                            {displayCategory}
                          </span>
                        </div>
                      </div>

                      <span className="shrink-0 rounded border border-white/20 bg-[#071326] px-2.5 py-1 font-mono text-[10px] font-semibold text-white/80 tracking-wider uppercase">
                        ENTRY // {entryCode}
                      </span>
                    </div>

                    {highlight && (
                      <div className="mb-4 rounded-lg border border-[#00D080]/30 bg-[#00D080]/10 p-3">
                        <span className="font-mono text-[10px] font-semibold text-[#00D080] block uppercase tracking-wider">
                          {highlight.label}
                        </span>
                        <p className="font-cinzel text-sm sm:text-base font-bold text-white mt-0.5">
                          {highlight.text}
                        </p>
                      </div>
                    )}

                    <p className="text-sm text-white/75 leading-relaxed">
                      {study.subtitle || study.context?.slice(0, 180)}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    to={dossierUrl}
                    className="font-mono text-xs text-[#00D080] font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    Read Full Dossier <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <span className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
                    ENTRY {entryCode}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </div>
  );
};
