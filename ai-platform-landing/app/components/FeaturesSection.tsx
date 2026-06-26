'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

/* ────────────────────────────────────────────
   Features data
   ──────────────────────────────────────────── */
const FEATURES = [
  {
    id: 0,
    title: 'AI Automation Engine',
    description:
      'Orchestrate multi-step workflows with intelligent decision trees that adapt in real-time.',
    icon: 'automation',
    size: 'large',
  },
  {
    id: 1,
    title: 'Real-time Data Sync',
    description:
      'Sub-100ms latency data synchronization across all your connected systems.',
    icon: 'sync',
    size: 'small',
  },
  {
    id: 2,
    title: 'Multi-model Orchestration',
    description:
      'Seamlessly chain GPT-4, Claude, Gemini, and custom models in a single pipeline.',
    icon: 'orchestration',
    size: 'small',
  },
  {
    id: 3,
    title: 'Enterprise Security',
    description:
      'SOC2 Type II certified with end-to-end encryption, RBAC, and full audit trails.',
    icon: 'security',
    size: 'small',
  },
  {
    id: 4,
    title: 'Analytics Dashboard',
    description:
      'Real-time performance metrics with customizable dashboards and automated reports.',
    icon: 'analytics',
    size: 'small',
  },
  {
    id: 5,
    title: 'API Integration Layer',
    description:
      'Connect to 500+ services via REST, GraphQL, and WebSocket with zero config.',
    icon: 'api',
    size: 'large',
  },
] as const;

/* ────────────────────────────────────────────
   SVG Icons (inline, zero dependencies)
   ──────────────────────────────────────────── */
function FeatureIcon({ icon, className = 'w-8 h-8' }: { icon: string; className?: string }) {
  const stroke = '#FFC801';
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'automation':
      return (
        <svg {...props}>
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case 'sync':
      return (
        <svg {...props}>
          <polyline points="23 4 23 10 17 10" />
          <polyline points="1 20 1 14 7 14" />
          <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
        </svg>
      );
    case 'orchestration':
      return (
        <svg {...props}>
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="5" cy="19" r="2.5" />
          <circle cx="19" cy="19" r="2.5" />
          <line x1="12" y1="7.5" x2="5" y2="16.5" />
          <line x1="12" y1="7.5" x2="19" y2="16.5" />
          <line x1="7.5" y1="19" x2="16.5" y2="19" />
        </svg>
      );
    case 'security':
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'analytics':
      return (
        <svg {...props}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
          <line x1="3" y1="20" x2="21" y2="20" />
        </svg>
      );
    case 'api':
      return (
        <svg {...props}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14.5" y1="4" x2="9.5" y2="20" />
        </svg>
      );
    default:
      return null;
  }
}

/* ────────────────────────────────────────────
   Chevron icon for accordion
   ──────────────────────────────────────────── */
function ChevronIcon() {
  return (
    <svg
      className="accordion-chevron w-5 h-5 shrink-0"
      viewBox="0 0 20 20"
      fill="#FFC801"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/* ────────────────────────────────────────────
   FeaturesSection component
   ──────────────────────────────────────────── */
export default function FeaturesSection() {
  /* ── Context lock: plain mutable ref (not state) ── */
  const activeIndexRef = useRef(0);

  /* ── Single state for accordion UI ── */
  const [accordionOpen, setAccordionOpen] = useState<number | null>(null);
  const accordionOpenRef = useRef<number | null>(null);

  /* ── Layout tracking ── */
  const sectionRef = useRef<HTMLElement>(null);
  const wasMobileRef = useRef<boolean | null>(null);

  /* Keep accordion ref in sync with state */
  useEffect(() => {
    accordionOpenRef.current = accordionOpen;
  }, [accordionOpen]);

  /* ── ResizeObserver — context lock ── */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0].contentRect.width;
      const isMobile = width < 768;

      /* First observation — set initial state */
      if (wasMobileRef.current === null) {
        wasMobileRef.current = isMobile;
        if (isMobile) {
          setAccordionOpen(activeIndexRef.current);
        }
        return;
      }

      /* Detect threshold crossing */
      if (wasMobileRef.current !== isMobile) {
        if (isMobile) {
          /* Desktop → Mobile: close all, then open at activeIndex */
          setAccordionOpen(activeIndexRef.current);
        } else {
          /* Mobile → Desktop: transfer open panel to activeIndex */
          if (accordionOpenRef.current !== null) {
            activeIndexRef.current = accordionOpenRef.current;
          }
        }
        wasMobileRef.current = isMobile;
      }
    });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /* ── Bento: track hovered card ── */
  const handleCardMouseEnter = useCallback((id: number) => {
    activeIndexRef.current = id;
  }, []);

  /* ── Accordion: toggle panel ── */
  const handleAccordionToggle = useCallback((id: number) => {
    setAccordionOpen((prev) => {
      const next = prev === id ? null : id;
      activeIndexRef.current = id;
      return next;
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-label="Features"
      className="py-20 md:py-28 px-6"
    >
      {/* ── Section header ── */}
      <header className="text-center mb-14">
        <span className="section-label block mb-3">Features</span>
        <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-forsythia mb-4">
          Powerful Features
        </h2>
        <p className="text-base md:text-lg text-arctic-powder/60 max-w-2xl mx-auto leading-relaxed">
          Everything you need to automate, orchestrate, and scale
          your&nbsp;AI&nbsp;workflows.
        </p>
      </header>

      {/* ── Desktop: Bento Grid ── */}
      <div className="features-bento hidden md:grid grid-cols-3 gap-5 max-w-6xl mx-auto">
        {FEATURES.map((feature) => (
          <article
            key={feature.id}
            onMouseEnter={() => handleCardMouseEnter(feature.id)}
            className={`
              feature-card rounded-2xl p-8
              ${feature.size === 'large' ? 'md:col-span-2' : ''}
            `}
          >
            <div className="mb-5">
              <FeatureIcon icon={feature.icon} className="w-10 h-10" />
            </div>
            <h3 className="font-mono text-lg font-semibold text-arctic-powder mb-3 tracking-wide">
              {feature.title}
            </h3>
            <p className="text-sm text-arctic-powder/60 leading-relaxed">
              {feature.description}
            </p>
          </article>
        ))}
      </div>

      {/* ── Mobile: Accordion ── */}
      <div
        className="features-accordion md:hidden max-w-lg mx-auto"
        role="region"
        aria-label="Features accordion"
      >
        {FEATURES.map((feature) => {
          const isOpen = accordionOpen === feature.id;

          return (
            <div
              key={feature.id}
              className={`
                accordion-item rounded-xl overflow-hidden
                ${isOpen ? 'accordion-item--open' : ''}
              `}
            >
              <button
                id={`accordion-header-${feature.id}`}
                type="button"
                onClick={() => handleAccordionToggle(feature.id)}
                aria-expanded={isOpen}
                aria-controls={`accordion-body-${feature.id}`}
                className="
                  accordion-header w-full flex items-center
                  justify-between p-4 bg-nocturnal text-arctic-powder
                  font-mono text-sm font-semibold cursor-pointer
                  transition-colors duration-200
                  hover:bg-nocturnal/80
                "
              >
                <span className="flex items-center gap-3">
                  <FeatureIcon icon={feature.icon} className="w-5 h-5" />
                  {feature.title}
                </span>
                <ChevronIcon />
              </button>

              <div
                id={`accordion-body-${feature.id}`}
                role="region"
                aria-labelledby={`accordion-header-${feature.id}`}
                className="accordion-body bg-nocturnal"
              >
                <div className="px-4 pb-4 pt-1 text-sm text-arctic-powder/60 leading-relaxed">
                  {feature.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
