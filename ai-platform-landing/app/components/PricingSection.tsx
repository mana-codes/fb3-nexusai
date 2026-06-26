'use client';

import { useRef, useState, useCallback } from 'react';

/* ────────────────────────────────────────────
   Pricing Matrix — single source of truth
   ──────────────────────────────────────────── */
const PRICING_MATRIX = {
  tiers: [
    {
      id: 'starter' as const,
      name: 'Starter',
      baseUSD: 29,
      features: [
        '5 Automation Workflows',
        '10K API Calls/month',
        'Basic Analytics',
        'Email Support',
        '99.5% Uptime SLA',
      ],
      cta: 'Start Free Trial',
      highlighted: false,
    },
    {
      id: 'pro' as const,
      name: 'Pro',
      baseUSD: 79,
      features: [
        'Unlimited Workflows',
        '500K API Calls/month',
        'Advanced Analytics',
        'Priority Support',
        '99.9% Uptime SLA',
        'Custom Integrations',
      ],
      cta: 'Get Started',
      highlighted: true,
    },
    {
      id: 'enterprise' as const,
      name: 'Enterprise',
      baseUSD: 199,
      features: [
        'Unlimited Everything',
        'Unlimited API Calls',
        'Enterprise Analytics',
        'Dedicated Support',
        '99.99% Uptime SLA',
        'Custom AI Models',
        'SSO & SAML',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ],
  annualMultiplier: 0.8,
  currencies: {
    USD: { symbol: '$', tariff: 1.0, label: 'USD' },
    INR: { symbol: '₹', tariff: 83.5, label: 'INR' },
    EUR: { symbol: '€', tariff: 0.92, label: 'EUR' },
  },
} as const;

type TierId = (typeof PRICING_MATRIX.tiers)[number]['id'];
type CurrencyKey = keyof typeof PRICING_MATRIX.currencies;
type BillingMode = 'monthly' | 'annual';

const CURRENCY_OPTIONS: { key: CurrencyKey; display: string }[] = [
  { key: 'INR', display: '₹ INR' },
  { key: 'USD', display: '$ USD' },
  { key: 'EUR', display: '€ EUR' },
];

/* ── Helpers ─────────────────────────────── */

function formatPrice(amount: number, currencyKey: CurrencyKey): string {
  if (currencyKey === 'INR') return amount.toLocaleString('en-IN');
  return amount.toLocaleString();
}

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16.667 5L7.5 14.167L3.333 10"
        stroke="#FF9932"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Component ───────────────────────────── */

export default function PricingSection() {
  /* ── Single useState for control visuals only ── */
  const [controls, setControls] = useState<{
    billing: BillingMode;
    currency: CurrencyKey;
  }>({ billing: 'monthly', currency: 'USD' });

  /* ── Refs for state isolation ── */
  const billingRef = useRef<BillingMode>('monthly');
  const currencyRef = useRef<CurrencyKey>('USD');

  /* ── DOM refs for direct text‑node mutation ── */
  const priceRefs = useRef<Record<TierId, HTMLSpanElement | null>>({
    starter: null,
    pro: null,
    enterprise: null,
  });
  const symbolRefs = useRef<Record<TierId, HTMLSpanElement | null>>({
    starter: null,
    pro: null,
    enterprise: null,
  });
  const periodRefs = useRef<Record<TierId, HTMLSpanElement | null>>({
    starter: null,
    pro: null,
    enterprise: null,
  });
  const savingsRefs = useRef<Record<TierId, HTMLSpanElement | null>>({
    starter: null,
    pro: null,
    enterprise: null,
  });

  /* ── Price updater — writes to refs, never triggers render ── */
  const updatePrices = useCallback(() => {
    const billing = billingRef.current;
    const currencyKey = currencyRef.current;
    const currency = PRICING_MATRIX.currencies[currencyKey];
    const isAnnual = billing === 'annual';

    PRICING_MATRIX.tiers.forEach((tier) => {
      const id = tier.id;
      const displayPrice = isAnnual
        ? Math.round(tier.baseUSD * PRICING_MATRIX.annualMultiplier * currency.tariff)
        : Math.round(tier.baseUSD * currency.tariff);

      if (symbolRefs.current[id]) {
        symbolRefs.current[id]!.textContent = currency.symbol;
      }
      if (priceRefs.current[id]) {
        priceRefs.current[id]!.textContent = formatPrice(displayPrice, currencyKey);
      }
      if (periodRefs.current[id]) {
        periodRefs.current[id]!.textContent = '/mo';
      }
      if (savingsRefs.current[id]) {
        if (isAnnual) {
          const annualTotal = displayPrice * 12;
          savingsRefs.current[id]!.textContent = `${currency.symbol}${formatPrice(annualTotal, currencyKey)} billed annually`;
          savingsRefs.current[id]!.style.display = 'block';
        } else {
          savingsRefs.current[id]!.textContent = '';
          savingsRefs.current[id]!.style.display = 'none';
        }
      }
    });
  }, []);

  /* ── Control handlers ── */
  const handleCurrencyChange = useCallback(
    (currency: CurrencyKey) => {
      currencyRef.current = currency;
      setControls((prev) => ({ ...prev, currency }));
      updatePrices();
    },
    [updatePrices],
  );

  const handleBillingChange = useCallback(
    (billing: BillingMode) => {
      billingRef.current = billing;
      setControls((prev) => ({ ...prev, billing }));
      updatePrices();
    },
    [updatePrices],
  );

  /* ── Keyboard navigation for control groups ── */
  const handleCurrencyKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const keys: CurrencyKey[] = ['INR', 'USD', 'EUR'];
      const idx = keys.indexOf(controls.currency);
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        next = (idx + 1) % keys.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        next = (idx - 1 + keys.length) % keys.length;
      }
      if (next >= 0) {
        handleCurrencyChange(keys[next]);
        const buttons = (e.currentTarget as HTMLElement).querySelectorAll('button');
        (buttons[next] as HTMLElement)?.focus();
      }
    },
    [controls.currency, handleCurrencyChange],
  );

  const handleBillingKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const next: BillingMode = controls.billing === 'monthly' ? 'annual' : 'monthly';
        handleBillingChange(next);
        const buttons = (e.currentTarget as HTMLElement).querySelectorAll('button');
        const targetIdx = next === 'monthly' ? 0 : 1;
        (buttons[targetIdx] as HTMLElement)?.focus();
      }
    },
    [controls.billing, handleBillingChange],
  );

  /* ── Initial prices (USD monthly) for first paint ── */
  const initCurrency = PRICING_MATRIX.currencies.USD;

  return (
    <section id="pricing" aria-label="Pricing" className="py-20 md:py-28 px-6">
      {/* ── Section header ── */}
      <header className="text-center mb-14">
        <span className="section-label block mb-3">Pricing</span>
        <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-forsythia mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-base md:text-lg text-arctic-powder/60 max-w-2xl mx-auto leading-relaxed">
          Choose the plan that scales with your ambition. Upgrade or
          downgrade&nbsp;anytime.
        </p>
      </header>

      {/* ── Controls row ── */}
      <nav
        aria-label="Pricing controls"
        className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-14"
      >
        {/* Currency switcher */}
        <div
          role="group"
          aria-label="Currency selector"
          className="inline-flex rounded-xl bg-nocturnal p-1 gap-1"
          onKeyDown={handleCurrencyKeyDown}
        >
          {CURRENCY_OPTIONS.map(({ key, display }) => (
            <button
              key={key}
              type="button"
              aria-pressed={controls.currency === key}
              onClick={() => handleCurrencyChange(key)}
              className={`
                px-4 py-2 rounded-lg text-sm font-semibold
                transition-all duration-200 cursor-pointer
                ${
                  controls.currency === key
                    ? 'bg-gradient-to-r from-forsythia to-deep-saffron text-oceanic-noir shadow-md'
                    : 'text-arctic-powder/60 hover:text-arctic-powder'
                }
              `}
            >
              {display}
            </button>
          ))}
        </div>

        {/* Billing toggle */}
        <div
          role="group"
          aria-label="Billing period"
          className="inline-flex rounded-xl bg-nocturnal p-1 gap-1"
          onKeyDown={handleBillingKeyDown}
        >
          <button
            type="button"
            aria-pressed={controls.billing === 'monthly'}
            onClick={() => handleBillingChange('monthly')}
            className={`
              px-5 py-2 rounded-lg text-sm font-semibold
              transition-all duration-200 cursor-pointer
              ${
                controls.billing === 'monthly'
                  ? 'bg-gradient-to-r from-forsythia to-deep-saffron text-oceanic-noir shadow-md'
                  : 'text-arctic-powder/60 hover:text-arctic-powder'
              }
            `}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={controls.billing === 'annual'}
            onClick={() => handleBillingChange('annual')}
            className={`
              px-5 py-2 rounded-lg text-sm font-semibold
              transition-all duration-200 cursor-pointer
              flex items-center gap-2
              ${
                controls.billing === 'annual'
                  ? 'bg-gradient-to-r from-forsythia to-deep-saffron text-oceanic-noir shadow-md'
                  : 'text-arctic-powder/60 hover:text-arctic-powder'
              }
            `}
          >
            Annual
            <span
              className={`
                text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap
                ${
                  controls.billing === 'annual'
                    ? 'bg-oceanic-noir/20 text-oceanic-noir'
                    : 'bg-forsythia/15 text-forsythia'
                }
              `}
            >
              Save 20%
            </span>
          </button>
        </div>
      </nav>

      {/* ── Pricing cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
        {PRICING_MATRIX.tiers.map((tier) => {
          const initialPrice = Math.round(tier.baseUSD * initCurrency.tariff);

          return (
            <article
              key={tier.id}
              className={`
                pricing-card relative rounded-2xl p-8 bg-nocturnal
                ${
                  tier.highlighted
                    ? 'pricing-card--highlighted border-2 border-forsythia'
                    : 'border border-arctic-powder/10'
                }
              `}
            >
              {/* "Most Popular" badge */}
              {tier.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-forsythia text-oceanic-noir text-xs font-bold font-mono px-4 py-1 rounded-full whitespace-nowrap shadow-lg shadow-forsythia/20">
                  Most Popular
                </span>
              )}

              {/* Tier name */}
              <h3 className="font-mono text-lg font-semibold text-arctic-powder mb-6 tracking-wide">
                {tier.name}
              </h3>

              {/* Price display */}
              <div className="flex items-baseline mb-1">
                <span
                  ref={(el) => {
                    symbolRefs.current[tier.id] = el;
                  }}
                  className="text-2xl font-mono font-bold text-forsythia mr-0.5"
                >
                  {initCurrency.symbol}
                </span>
                <span
                  ref={(el) => {
                    priceRefs.current[tier.id] = el;
                  }}
                  className="text-5xl font-mono font-bold text-forsythia leading-none"
                >
                  {initialPrice}
                </span>
                <span
                  ref={(el) => {
                    periodRefs.current[tier.id] = el;
                  }}
                  className="text-arctic-powder/40 text-sm ml-1.5 font-medium"
                >
                  /mo
                </span>
              </div>

              {/* Annual savings line */}
              <span
                ref={(el) => {
                  savingsRefs.current[tier.id] = el;
                }}
                className="text-sm text-deep-saffron block h-5"
                style={{ display: 'none' }}
              />

              {/* Spacer */}
              <div className="h-5" aria-hidden="true" />

              {/* Divider */}
              <hr className="border-arctic-powder/10 mb-6" />

              {/* Features list */}
              <ul className="space-y-3.5 mb-8" role="list">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-arctic-powder/75 text-sm leading-snug"
                  >
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <button
                type="button"
                className={`
                  w-full py-3.5 px-6 rounded-xl font-semibold text-sm
                  transition-all duration-200 cursor-pointer hover:scale-[1.03]
                  ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-forsythia to-deep-saffron text-oceanic-noir hover:shadow-lg hover:shadow-forsythia/25'
                      : 'border border-forsythia/30 text-forsythia hover:bg-forsythia/10 hover:border-forsythia/50'
                  }
                `}
              >
                {tier.cta}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
