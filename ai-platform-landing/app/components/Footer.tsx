/* ────────────────────────────────────────────
   Footer — server component
   ──────────────────────────────────────────── */

const FOOTER_SECTIONS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'API Docs', href: '#' },
      { label: 'Changelog', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Security', href: '#' },
      { label: 'GDPR', href: '#' },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer
      id="site-footer"
      className="bg-[#0D1F28] border-t border-forsythia/15 pt-16 pb-10 px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* ── Brand column ── */}
        <div>
          <a
            href="#"
            className="font-mono text-xl font-bold text-forsythia inline-block"
          >
            NexusAI
          </a>
          <p className="text-sm text-mystic-mint/60 mt-3 leading-relaxed max-w-[220px]">
            The intelligent data automation layer for modern teams.
          </p>
          <p className="text-xs text-mystic-mint/35 mt-8">
            © 2026 NexusAI. All rights reserved.
          </p>
        </div>

        {/* ── Link columns ── */}
        {FOOTER_SECTIONS.map((section) => (
          <nav key={section.title} aria-label={`${section.title} links`}>
            <h3 className="font-mono text-sm font-semibold text-arctic-powder mb-4 tracking-wide uppercase">
              {section.title}
            </h3>
            <ul className="space-y-3" role="list">
              {section.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="footer-link text-sm text-mystic-mint/70 hover:text-forsythia transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
