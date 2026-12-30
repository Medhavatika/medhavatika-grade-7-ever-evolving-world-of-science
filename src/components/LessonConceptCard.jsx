/**
 * Authentic MedhāVatika Lesson Concept Card matching Screenshot 3:
 * Pure white rounded card, bold forest-green numbered heading, thin green divider,
 * short clear paragraph, punchy bullet list, and soft mint left-bordered 💡 callout.
 */
export default function LessonConceptCard({ number, title, intro, bullets, funFact }) {
  return (
    <article className="bg-white border border-mv-border rounded-2xl p-6 sm:p-8 shadow-card mt-5">
      <h2 className="font-display text-2xl sm:text-[30px] font-extrabold text-mv-forest leading-tight">
        {number}. {title}
      </h2>
      <div className="h-[2.5px] bg-mv-ruleGreen rounded-full mt-2.5 mb-5" />

      <p className="text-sm sm:text-[15px] text-mv-slate leading-relaxed">{intro}</p>

      {bullets?.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm sm:text-[15px] text-mv-ink">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-mv-ink mt-2.5 shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      {funFact && (
        <div className="mt-5 rounded-xl bg-mv-tipBg border-l-4 border-mv-tipBorder px-4 py-3 text-xs sm:text-sm text-mv-slate flex items-start gap-2 leading-relaxed">
          <span aria-hidden="true" className="text-base leading-none mt-0.5">
            💡
          </span>
          <span>{funFact}</span>
        </div>
      )}
    </article>
  );
}
