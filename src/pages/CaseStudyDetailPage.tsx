import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  AlertTriangle,
  Lightbulb,
  Layers,
  BarChart3,
  CheckCircle,
} from 'lucide-react';
import { getDossiers, DossierItem } from '../data/contentLoader';

interface CaseStudyDetailPageProps {
  onLockTarget?: () => void;
}

function parseMarkdownTable(md?: string): { headers: string[]; rows: string[][] } | null {
  if (!md) return null;
  const lines = md
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|') && l.endsWith('|'));

  if (lines.length < 3) return null;

  const parseRow = (line: string) =>
    line
      .slice(1, -1)
      .split('|')
      .map((cell) => cell.replace(/\*\*/g, '').trim());

  const headers = parseRow(lines[0]);
  const rows = lines.slice(2).map(parseRow);

  return { headers, rows };
}

export const CaseStudyDetailPage: React.FC<CaseStudyDetailPageProps> = ({ onLockTarget }) => {
  const { slug } = useParams<{ slug: string }>();
  const dossiers: DossierItem[] = getDossiers();
  const [currentSlide, setCurrentSlide] = useState(0);

  const dossier = dossiers.find(
    (item) => item.slug === slug || item.id === slug
  );

  useEffect(() => {
    setCurrentSlide(0);
  }, [slug]);

  if (!dossier) {
    return (
      <div className="min-h-screen bg-[#071326] text-white pt-32 pb-20 px-4 text-center">
        <h1 className="font-cinzel text-3xl font-bold mb-4">Dossier Not Found</h1>
        <p className="text-white/60 mb-8 font-mono text-sm">
          The requested operational dossier could not be retrieved from the vault.
        </p>
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#00D080] hover:underline uppercase tracking-wider"
        >
          <ArrowLeft className="h-4 w-4" /> Return to Dossiers
        </Link>
      </div>
    );
  }

  const images = (dossier.heroImages || []).filter(Boolean);
  const hasMultipleImages = images.length > 1;
  const activeIndex = images.length > 0 ? currentSlide % images.length : 0;

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const categoryLabel = dossier.category || dossier.tags?.[0];
  const parsedTable = parseMarkdownTable(dossier.whatChangedTable) || dossier.impactTable || null;

  const executionItems: string[] = dossier.executionText
    ? dossier.executionText.split('\n').map((line) => line.trim()).filter(Boolean)
    : dossier.execution || [];

  const stuckItems: string[] = dossier.challenge
    ? dossier.challenge.split('\n').map((line) => line.trim()).filter(Boolean)
    : [];

  return (
    <article className="min-h-screen bg-[#071326] text-white pt-24 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Navigation */}
        <div className="mb-8">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#00D080] hover:underline uppercase tracking-wider mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> All Case Studies
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="rounded border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-xs font-semibold text-white/80 tracking-wider uppercase">
              ENTRY {dossier.id || '01'}
            </span>
            {categoryLabel && (
              <span className="rounded border border-[#00D080]/40 bg-[#00D080]/10 px-2.5 py-1 font-mono text-xs text-[#00D080] tracking-wider uppercase">
                {categoryLabel}
              </span>
            )}
          </div>

          <h1 className="font-cinzel text-3xl font-black sm:text-5xl text-white tracking-tight">
            {dossier.title}
          </h1>
          <p className="mt-4 text-base sm:text-xl text-white/75 leading-relaxed max-w-3xl">
            {dossier.subtitle}
          </p>

          {/* Scope & Client Note Metadata */}
          {(dossier.scope || dossier.clientNote) && (
            <div className="mt-6 rounded-xl border border-white/10 bg-[#0A1931] p-4 sm:p-5 space-y-2 text-sm text-white/80">
              {dossier.scope && (
                <div>
                  <span className="font-mono text-xs font-bold text-[#00D080] uppercase tracking-wider mr-2">
                    Scope:
                  </span>
                  <span>{dossier.scope}</span>
                </div>
              )}
              {dossier.clientNote && (
                <div>
                  <span className="font-mono text-xs font-bold text-[#00D080] uppercase tracking-wider mr-2">
                    Note:
                  </span>
                  <span className="text-white/75">{dossier.clientNote}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Optional Outcome Box */}
        {dossier.outcome && (
          <div className="mb-10 rounded-xl border border-[#00D080]/40 bg-[#00D080]/10 p-6 sm:p-8">
            <span className="font-mono text-xs font-bold text-[#00D080] uppercase tracking-widest block mb-1">
              KEY OUTCOME
            </span>
            <div className="font-cinzel text-2xl sm:text-3xl font-extrabold text-white">
              {dossier.outcome}
            </div>
          </div>
        )}

        {/* Hero Image / Interactive Multi-Image Slider */}
        {images.length > 0 && (
          <div className="mb-10 overflow-hidden rounded-xl border border-white/15 bg-[#0A1931] shadow-2xl">
            <div className="relative aspect-video w-full bg-[#071326]">
              <img
                src={images[activeIndex]}
                alt={`${dossier.title} — Slide ${activeIndex + 1}`}
                className="h-full w-full object-contain"
              />

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#071326]/90 text-white hover:border-[#00D080] hover:text-[#00D080] transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#071326]/90 text-white hover:border-[#00D080] hover:text-[#00D080] transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  <div className="absolute top-3 right-3 rounded border border-white/20 bg-[#071326]/90 px-2.5 py-1 font-mono text-xs font-semibold text-[#00D080]">
                    0{activeIndex + 1} / 0{images.length}
                  </div>
                </>
              )}
            </div>

            {hasMultipleImages && (
              <div className="flex items-center justify-between border-t border-white/10 bg-[#0A1931] px-4 py-3">
                <span className="font-mono text-xs text-white/60 uppercase tracking-wider">
                  Slide {activeIndex + 1} of {images.length}
                </span>
                <div className="flex items-center gap-2">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-7 bg-[#00D080]'
                          : 'w-2.5 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 6 Standard Case Study Sections */}
        <div className="space-y-8 border-t border-white/10 pt-10">

          {/* 1. THE CONTEXT */}
          {dossier.context && (
            <section className="bg-[#0A1931] border border-white/10 rounded-xl p-6 sm:p-8">
              <h2 className="font-mono text-xs sm:text-sm font-bold tracking-[0.18em] text-[#00D080] uppercase mb-4 flex items-center gap-2">
                <Crosshair className="h-4 w-4" />
                THE CONTEXT
              </h2>
              <div className="text-white/85 font-sans text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {dossier.context}
              </div>
            </section>
          )}

          {/* 2. WHAT WAS STUCK */}
          {stuckItems.length > 0 && (
            <section className="bg-[#0A1931] border border-white/10 rounded-xl p-6 sm:p-8">
              <h2 className="font-mono text-xs sm:text-sm font-bold tracking-[0.18em] text-[#00D080] uppercase mb-4 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                WHAT WAS STUCK
              </h2>
              <ul className="space-y-3 text-white/85 text-sm sm:text-base leading-relaxed">
                {stuckItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D080]" />
                    <span>{item.replace(/^[-•*]\s*/, '')}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 3. THE IDEA */}
          {dossier.concept && (
            <section className="bg-[#0A1931] border border-[#00D080]/30 rounded-xl p-6 sm:p-8">
              <h2 className="font-mono text-xs sm:text-sm font-bold tracking-[0.18em] text-[#00D080] uppercase mb-4 flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                THE IDEA
              </h2>
              <div className="text-white/90 font-sans text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {dossier.concept}
              </div>
            </section>
          )}

          {/* 4. WHAT WE DID */}
          {executionItems.length > 0 && (
            <section className="bg-[#0A1931] border border-white/10 rounded-xl p-6 sm:p-8">
              <h2 className="font-mono text-xs sm:text-sm font-bold tracking-[0.18em] text-[#00D080] uppercase mb-4 flex items-center gap-2">
                <Layers className="h-4 w-4" />
                {dossier.executionHeading || 'WHAT WE DID'}
              </h2>
              <ul className="space-y-3.5 text-white/85 text-sm sm:text-base leading-relaxed">
                {executionItems.map((line, i) => {
                  const cleanLine = line.replace(/^[-•*]\s*/, '');
                  const dotIdx = cleanLine.indexOf('. ');
                  if (dotIdx > 0 && dotIdx < 45) {
                    const lead = cleanLine.slice(0, dotIdx + 1);
                    const rest = cleanLine.slice(dotIdx + 2);
                    return (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D080]" />
                        <span>
                          <strong className="text-white font-semibold">{lead}</strong> {rest}
                        </span>
                      </li>
                    );
                  }
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D080]" />
                      <span>{cleanLine}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* 5. WHAT CHANGED (Responsive Table) */}
          {parsedTable && parsedTable.headers.length > 0 && (
            <section className="bg-[#0A1931] border border-white/10 rounded-xl p-6 sm:p-8">
              <h2 className="font-mono text-xs sm:text-sm font-bold tracking-[0.18em] text-[#00D080] uppercase mb-5 flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                {dossier.tableHeading || 'WHAT CHANGED'}
              </h2>
              <div className="overflow-x-auto rounded-lg border border-white/10">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#071326] border-b border-white/15">
                      {parsedTable.headers.map((header, idx) => (
                        <th
                          key={idx}
                          className={`px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-wider ${
                            idx === parsedTable.headers.length - 1
                              ? 'text-[#00D080]'
                              : 'text-white/80'
                          }`}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-sm">
                    {parsedTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3.5 align-top leading-relaxed ${
                              cIdx === 0
                                ? 'font-semibold text-white'
                                : cIdx === row.length - 1
                                ? 'text-white font-medium'
                                : 'text-white/65'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 6. WHY IT WORKED */}
          {dossier.advantage && (
            <section className="bg-[#0A1931] border border-[#00D080]/30 rounded-xl p-6 sm:p-8">
              <h2 className="font-mono text-xs sm:text-sm font-bold tracking-[0.18em] text-[#00D080] uppercase mb-4 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                {dossier.advantageHeading || 'WHY IT WORKED'}
              </h2>
              <div className="text-white/85 font-sans text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {dossier.advantage}
              </div>
            </section>
          )}
        </div>

        {/* CTA Footer */}
        <div className="mt-16 text-center border-t border-white/10 pt-12">
          <h3 className="font-cinzel text-2xl font-bold text-white mb-4">
            Have a Growth Problem to Solve?
          </h3>
          <p className="text-white/70 max-w-lg mx-auto text-sm sm:text-base mb-6">
            Work directly with senior marketing leadership. No agency layers.
          </p>
          <button
            onClick={onLockTarget}
            className="rounded bg-[#00D080] px-6 py-3 font-mono text-xs font-bold tracking-wider text-[#071326] uppercase hover:bg-[#00ba76] transition-colors"
          >
            BOOK A CALL
          </button>
        </div>

      </div>
    </article>
  );
};
