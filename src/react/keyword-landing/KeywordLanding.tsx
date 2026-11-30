import { useEffect, useState } from 'react';
import { pricingPlans, site } from '@/data/site';
import type { LandingSeo } from '@/data/landingSeo';
import type { KeywordPage } from '@/data/keywordLandings';
import LandingNavbar from '@/react/landing-pages/shared/LandingNavbar';
import PromoVideo from '@/react/components/PromoVideo';

type Props = {
  seo: LandingSeo;
  page: KeywordPage;
};

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '/#contact' },
];

function money(amount: number) {
  return amount === 0 ? '$0' : `$${amount.toFixed(2)}`;
}

export default function KeywordLanding({ seo, page }: Props) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('rfq-theme');
    const next = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(next);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('rfq-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const ink = darkMode ? 'text-slate-100' : 'text-slate-950';
  const muted = darkMode ? 'text-slate-300' : 'text-slate-600';
  const card = darkMode ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-white';
  const canvas = darkMode ? 'bg-[#06091a] text-slate-100' : 'bg-white text-slate-950';

  return (
    <div className={canvas} style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <LandingNavbar darkMode={darkMode} toggleDarkMode={() => setDarkMode((value) => !value)} links={navLinks} />

      <main>
        <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.16),transparent_55%)]" />
          <div className="relative mx-auto max-w-4xl text-center">
            <nav className={`mb-6 text-sm ${muted}`} aria-label="Breadcrumb">
              <a className="font-semibold text-blue-600" href="/">Home</a>
              <span aria-hidden="true"> / </span>
              <span>{page.eyebrow}</span>
            </nav>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">{page.eyebrow}</p>
            <h1 className={`text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl ${ink}`}>
              {page.h1}{' '}
              <span className="keyword-gradient-text">{page.h1Accent}</span>
            </h1>
            <p className={`mx-auto mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl ${muted}`}>{page.lede}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/25"
                href={site.chromeStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Add to Chrome — free plan
              </a>
              <a className={`inline-flex items-center justify-center rounded-2xl border px-6 py-3.5 text-base font-semibold ${card}`} href="/#pricing">
                View pricing
              </a>
            </div>
          </div>
        </section>

        {page.slug === 'rfq-software' && <PromoVideo />}

        {page.comparison && (
          <section className="px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="comparison-heading">
            <div className="mx-auto max-w-6xl">
              <h2 id="comparison-heading" className={`text-3xl font-extrabold tracking-tight ${ink}`}>
                Side by side, from public pages
              </h2>
              <p className={`mt-3 max-w-3xl leading-relaxed ${muted}`}>{page.comparison.caption}</p>
              <div className="compare-scroll mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="compare-table w-full border-collapse text-left text-sm">
                  <caption className="sr-only">{page.comparison.caption}</caption>
                  <thead className={darkMode ? 'bg-white/10' : 'bg-slate-50'}>
                    <tr>
                      <th className="px-4 py-3 font-bold" scope="col">Topic</th>
                      <th className="px-4 py-3 font-bold" scope="col">{page.comparison.leftName}</th>
                      <th className="px-4 py-3 font-bold" scope="col">{page.comparison.rightName}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {page.comparison.rows.map((row) => (
                      <tr key={row.label} className={darkMode ? 'border-t border-white/10' : 'border-t border-slate-200'}>
                        <th className="px-4 py-3 align-top font-semibold" scope="row">{row.label}</th>
                        <td className={`px-4 py-3 align-top leading-relaxed ${muted}`} data-label={page.comparison?.leftName}>{row.left}</td>
                        <td className={`px-4 py-3 align-top leading-relaxed ${muted}`} data-label={page.comparison?.rightName}>{row.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={`mt-3 text-sm ${muted}`}>{page.comparison.asOf}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {page.comparison.sources.map((source) => (
                  <li key={source.href} className={`rounded-2xl border p-4 ${card}`}>
                    <a className="font-bold text-blue-600" href={source.href} target="_blank" rel="noopener noreferrer">
                      {source.label}
                    </a>
                    <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{source.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {page.sections.map((section) => (
          <section key={section.heading} id={section.id} className="px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">{section.eyebrow}</p>
              <h2 className={`mt-2 text-3xl font-extrabold tracking-tight ${ink}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className={`mt-4 text-base leading-7 ${muted}`}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className={`mt-4 list-disc space-y-2 pl-5 leading-7 ${muted}`}>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.links && (
                <ul className="mt-6 grid gap-3">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <a className="font-bold text-blue-600" href={link.href}>
                        {link.label}
                      </a>
                      <p className={`text-sm ${muted}`}>{link.note}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <section id="how-it-works" className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className={`text-3xl font-extrabold tracking-tight ${ink}`}>{page.stepsTitle}</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {page.steps.map((step, index) => (
                <li key={step.title} className={`rounded-2xl border p-5 ${card}`}>
                  <p className="text-sm font-bold text-blue-600">Step {index + 1}</p>
                  <h3 className={`mt-1 text-xl font-bold ${ink}`}>{step.title}</h3>
                  <p className={`mt-2 leading-relaxed ${muted}`}>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className={`text-3xl font-extrabold tracking-tight ${ink}`}>{page.featuresHeading}</h2>
            <p className={`mt-3 max-w-3xl leading-relaxed ${muted}`}>{page.featuresIntro}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {seo.features.map((feature) => (
                <li key={feature} className={`rounded-2xl border p-4 font-semibold leading-snug ${card}`}>{feature}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className={`text-3xl font-extrabold tracking-tight ${ink}`}>{page.audiencesTitle}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {page.audiences.map((audience) => (
                <article key={audience.title} className={`rounded-2xl border p-5 ${card}`}>
                  <h3 className={`text-xl font-bold ${ink}`}>{audience.title}</h3>
                  <p className={`mt-2 leading-relaxed ${muted}`}>{audience.body}</p>
                  <a
                    className="mt-3 inline-flex font-bold text-blue-600"
                    href={audience.href}
                    target={audience.href.startsWith('http') ? '_blank' : undefined}
                    rel={audience.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {audience.label}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className={`text-3xl font-extrabold tracking-tight ${ink}`}>Free plan, then Solo or Pro</h2>
            <p className={`mt-3 max-w-3xl leading-relaxed ${muted}`}>
              Prices match the rest of this site. Solo is also ${pricingPlans[1].yearly}/year and Pro is ${pricingPlans[2].yearly}/year.
            </p>
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <article key={plan.id} className={`rounded-2xl border p-5 ${card} ${plan.popular ? 'ring-2 ring-blue-600' : ''}`}>
                  <h3 className={`text-xl font-bold ${ink}`}>{plan.name}</h3>
                  <p className="mt-1 text-3xl font-extrabold text-blue-600">{money(plan.monthly)}<span className={`text-base font-semibold ${muted}`}>{plan.monthly === 0 ? '' : '/month'}</span></p>
                  <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{plan.description}</p>
                  <ul className={`mt-4 space-y-2 text-sm leading-relaxed ${muted}`}>
                    {plan.features.map((feature) => (
                      <li key={feature.text}>{feature.text}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className={`text-3xl font-extrabold tracking-tight ${ink}`}>Questions</h2>
            <div className="mt-6 space-y-6">
              {seo.faq.map((item) => (
                <article key={item.question}>
                  <h3 className={`text-lg font-bold ${ink}`}>{item.question}</h3>
                  <p className={`mt-2 leading-7 ${muted}`}>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-28 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl bg-blue-600 px-6 py-10 text-center text-white sm:px-10">
            <h2 className="text-3xl font-extrabold tracking-tight">Start with the free Chrome plan</h2>
            <p className="mx-auto mt-3 max-w-2xl text-blue-50">
              Install RFQ AutoPilot, run a real request through detection and the quote builder, and decide on Solo or Pro after you have seen the workflow.
            </p>
            <a
              className="mt-6 inline-flex rounded-2xl bg-white px-6 py-3.5 font-bold text-blue-700"
              href={site.chromeStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to Chrome
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
