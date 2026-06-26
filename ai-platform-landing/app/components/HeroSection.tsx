/* ────────────────────────────────────────────
   Hero Section — NexusAI landing page
   Server component (no client interactivity)
   ──────────────────────────────────────────── */

const STATS = [
  { value: '10M+', label: 'Automations' },
  { value: '99.9%', label: 'Uptime' },
  { value: '500+', label: 'Integrations' },
] as const;

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20"
    >
      {/* ── Animated mesh background ── */}
      <div className="hero-mesh absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* ── Content ── */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Pre-title badge */}
        <span className="hero-anim hero-anim-badge inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium text-forsythia border border-forsythia bg-forsythia/10 mb-8">
          ✦ Next-Gen AI Automation Platform
        </span>

        {/* Headline */}
        <h1 className="hero-anim hero-anim-h1 font-mono text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-arctic-powder mb-6">
          Automate Everything.
          <br />
          <span className="hero-gradient-text">Scale Without Limits.</span>
        </h1>

        {/* Subheading */}
        <p className="hero-anim hero-anim-sub text-lg md:text-xl text-mystic-mint max-w-2xl mx-auto leading-relaxed mb-10">
          The intelligent data automation layer that connects your tools,
          eliminates manual work, and lets your team focus on
          what&nbsp;matters.
        </p>

        {/* CTA buttons */}
        <nav
          aria-label="Primary actions"
          className="hero-anim hero-anim-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <a
            href="#pricing"
            className="hero-cta-primary inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-bold text-oceanic-noir bg-gradient-to-r from-forsythia to-deep-saffron cursor-pointer"
          >
            Start Free Trial →
          </a>
          <button
            type="button"
            className="hero-cta-secondary inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-semibold text-forsythia border border-forsythia bg-transparent cursor-pointer"
          >
            Watch Demo ▷
          </button>
        </nav>

        {/* Stats row */}
        <div className="hero-anim hero-anim-stats flex items-center justify-center gap-6 sm:gap-10">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-6 sm:gap-10">
              {i > 0 && (
                <div
                  className="w-px h-8 bg-arctic-powder/20"
                  aria-hidden="true"
                />
              )}
              <div className="text-center">
                <p className="font-mono text-xl sm:text-2xl font-bold text-arctic-powder">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-mystic-mint/70 mt-0.5">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
