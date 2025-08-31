import { useState } from 'react'
import { Check, Minus } from 'lucide-react'

const TIERS = [
  {
    name: 'Starter',
    price: '₹9,999',
    tagline: 'Perfect for a quick launch',
    features: [
      ['One-page landing', true],
      ['Mobile friendly', true],
      ['Contact form', true],
      ['Basic SEO + OG', false],
      ['Custom domain + SSL', false],
      ['Integrations (CRM/Chat)', false],
      ['Support SLA', false],
    ],
    cta: 'Choose Starter',
  },
  {
    name: 'Business',
    price: '₹19,999',
    tagline: 'Best for growing teams',
    features: [
      ['One-page landing', true],
      ['Mobile friendly', true],
      ['Contact form', true],
      ['Basic SEO + OG', true],
      ['Custom domain + SSL', true],
      ['Integrations (CRM/Chat)', false],
      ['Support SLA', false],
    ],
    cta: 'Choose Business',
  },
  {
    name: 'Enterprise',
    price: '₹39,999+',
    tagline: 'Custom sections & support',
    features: [
      ['One-page landing', true],
      ['Mobile friendly', true],
      ['Contact form', true],
      ['Basic SEO + OG', true],
      ['Custom domain + SSL', true],
      ['Integrations (CRM/Chat)', true],
      ['Support SLA', true],
    ],
    cta: 'Choose Enterprise',
  },
]

export default function Pricing() {
  // default to the middle tier initially
  const [selected, setSelected] = useState(1)

  function select(i) {
    setSelected(i)
    // optionally scroll focus to the CTA for quick conversion
    // setTimeout(() => document.getElementById(`tier-cta-${i}`)?.focus(), 0)
  }

  return (
    <section id="pricing" className="section">
      <div className="container-default">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold">Pricing</h2>
          <p className="mt-2 text-slate-600">Simple tiers. Scale when you’re ready.</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TIERS.map((t, i) => {
            const isSelected = selected === i
            return (
              <article
                key={t.name}
                onClick={() => select(i)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && select(i)}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                className={[
                  'relative card p-6 transition cursor-pointer outline-none',
                  'hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(2,6,23,0.12)]',
                  isSelected ? 'ring-2 ring-indigo-500/80 bg-white/95' : 'ring-1 ring-slate-200/60',
                  isSelected ? 'glass-border' : '',
                ].join(' ')}
              >
                {isSelected && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow">
                    Selected
                  </span>
                )}

                <header className="pb-5 border-b border-slate-100">
                  <h3 className="text-xl font-semibold">{t.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{t.tagline}</p>
                  <div className="mt-4 flex items-end gap-1">
                    <span className="text-3xl font-bold">{t.price}</span>
                    <span className="text-slate-500 text-sm">/ project</span>
                  </div>
                </header>

                <ul className="mt-6 space-y-3 text-sm">
                  {t.features.map(([label, ok]) => (
                    <li key={label} className="flex items-start gap-2">
                      {ok ? (
                        <Check className="mt-0.5 h-4 w-4 text-indigo-600" />
                      ) : (
                        <Minus className="mt-0.5 h-4 w-4 text-slate-300" />
                      )}
                      <span className={ok ? 'text-slate-700' : 'text-slate-400'}>{label}</span>
                    </li>
                  ))}
                </ul>

                <a
                  id={`tier-cta-${i}`}
                  href="#contact"
                  className={[
                    'mt-6 w-full btn',
                    isSelected ? 'btn-primary' : 'btn-outline',
                  ].join(' ')}
                >
                  {t.cta}
                </a>
              </article>
            )
          })}
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          Prices shown are sample placeholders. Final quote depends on scope.
        </p>
      </div>
    </section>
  )
}
