/* ────────────────────────────────────────────
   Social Proof / Testimonials — server component
   ──────────────────────────────────────────── */

const STATS = [
  { value: '10M+', label: 'Automations Processed' },
  { value: '99.9%', label: 'Average Uptime' },
  { value: '2,400+', label: 'Teams Worldwide' },
] as const;

const TESTIMONIALS = [
  {
    quote:
      "NexusAI cut our data pipeline time by 80%. It\u2019s the automation layer we always needed.",
    name: 'Sarah Chen',
    role: 'CTO, DataFlow Inc.',
    initials: 'SC',
  },
  {
    quote:
      'The multi-model orchestration alone is worth it. We run 3 AI providers in one pipeline seamlessly.',
    name: 'Marcus Johnson',
    role: 'Head of AI, TechScale',
    initials: 'MJ',
  },
  {
    quote:
      'Enterprise security without enterprise complexity. Deployed across 40 teams in under a week.',
    name: 'Priya Patel',
    role: 'VP Engineering, CloudNine',
    initials: 'PP',
  },
] as const;

/* ── Star rating SVG ── */
function StarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="#FFC801"
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="bg-nocturnal py-20 md:py-28 px-6"
    >
      {/* ── Stats row ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl mx-auto text-center mb-20">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="font-mono text-4xl md:text-5xl font-bold text-forsythia mb-2">
              {stat.value}
            </p>
            <p className="text-sm md:text-base text-mystic-mint">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* ── Section heading ── */}
      <header className="text-center mb-12">
        <span className="section-label block mb-3">Testimonials</span>
        <h2 className="font-mono text-3xl sm:text-4xl font-bold text-forsythia mb-3">
          Trusted by Teams Everywhere
        </h2>
        <p className="text-base text-arctic-powder/50 max-w-xl mx-auto">
          See why thousands of engineering teams rely on NexusAI every day.
        </p>
      </header>

      {/* ── Testimonial cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {TESTIMONIALS.map((t) => (
          <blockquote
            key={t.name}
            className="testimonial-card rounded-2xl p-7 bg-oceanic-noir border border-forsythia/15 flex flex-col"
          >
            {/* Star rating */}
            <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>

            {/* Quote */}
            <p className="text-sm md:text-base text-arctic-powder/80 leading-relaxed mb-6 flex-1">
              &ldquo;{t.quote}&rdquo;
            </p>

            {/* Author */}
            <footer className="flex items-center gap-3 mt-auto">
              {/* Avatar — gradient circle with initials */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-forsythia to-deep-saffron flex items-center justify-center shrink-0">
                <span className="font-mono text-sm font-bold text-oceanic-noir">
                  {t.initials}
                </span>
              </div>
              <div>
                <cite className="not-italic font-semibold text-sm text-arctic-powder block">
                  {t.name}
                </cite>
                <span className="text-xs text-mystic-mint/60">
                  {t.role}
                </span>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
