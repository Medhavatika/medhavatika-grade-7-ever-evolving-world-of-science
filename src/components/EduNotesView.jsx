import { ArrowLeft, BookOpen, Printer } from 'lucide-react';
import { EDUNOTES_SECTIONS } from '../data/masteryData.js';
import { GRADE7_ROADMAP } from '../data/webData.js';

export default function EduNotesView({ onNavigate }) {
  return (
    <div className="space-y-6">
      <div className="mv-lesson-banner rounded-2xl p-6 sm:p-8 text-white">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-mv-mint">
          Learning Essentials · Quick Revision
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1 flex items-center gap-2.5">
          <BookOpen className="w-7 h-7 text-mv-mint" /> EduNotes: Chapter 01 Summary
        </h1>
        <p className="text-sm text-white/85 mt-2 max-w-2xl">
          A crisp, printable study guide covering every core idea from{' '}
          <em>The Ever-Evolving World of Science</em>.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {EDUNOTES_SECTIONS.map((sec) => (
          <div
            key={sec.title}
            className="bg-white border border-mv-border rounded-2xl p-5 shadow-card"
          >
            <h2 className="font-display font-bold text-base text-mv-tealDeep mb-2.5">
              {sec.title}
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-mv-slate leading-relaxed">
              {sec.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-mv-emerald mt-2 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="bg-mv-mintSoft border border-mv-mintBorder rounded-2xl p-5 shadow-card">
          <h2 className="font-display font-bold text-base text-mv-tealDeep mb-2">
            At a Glance: Key Scientific Terms
          </h2>
          <dl className="space-y-2 text-xs sm:text-sm">
            <div>
              <dt className="font-bold text-mv-emeraldDark">Hypothesis</dt>
              <dd className="text-mv-tealDeep">A testable prediction based on careful observation.</dd>
            </div>
            <div>
              <dt className="font-bold text-mv-emeraldDark">Fair Test</dt>
              <dd className="text-mv-tealDeep">An experiment where only one variable changes at a time.</dd>
            </div>
            <div>
              <dt className="font-bold text-mv-emeraldDark">Natural Indicator</dt>
              <dd className="text-mv-tealDeep">A substance like turmeric (haldi) that shifts colour with acids or bases.</dd>
            </div>
            <div>
              <dt className="font-bold text-mv-emeraldDark">Evidence</dt>
              <dd className="text-mv-tealDeep">Measured results gathered from observing or testing — never guesswork.</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="bg-white border border-mv-border rounded-2xl p-5 shadow-card">
        <h2 className="font-display font-bold text-base text-mv-tealDeep mb-3">
          Grade 7 Curiosity Chapters Preview (02–12)
        </h2>
        <div className="flex flex-wrap gap-2">
          {GRADE7_ROADMAP.map((r) => (
            <span
              key={r.ch}
              className="text-xs bg-mv-mist border border-mv-border rounded-full px-3 py-1 text-mv-tealDeep"
            >
              <strong>Ch. {r.ch}:</strong> {r.name}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-mv-border text-sm font-semibold text-mv-tealDeep hover:border-mv-emerald"
        >
          <ArrowLeft className="w-4 h-4" /> Close EduNotes
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mv-tealDeep text-white text-sm font-semibold hover:bg-mv-tealHover"
        >
          <Printer className="w-4 h-4" /> Print EduNotes
        </button>
      </div>
    </div>
  );
}
