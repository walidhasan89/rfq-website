import { useEffect, useRef, useState, type ReactNode } from 'react';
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

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, revealed };
}

function Badge({ darkMode, children }: { darkMode: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${
        darkMode ? 'border-blue-700/50 bg-blue-950/60 text-blue-300' : 'border-blue-200 bg-blue-50 text-blue-700'
      }`}
    >
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
      {children}
    </span>
  );
}

function SectionShell({
  id,
  darkMode,
  tone = 'base',
  children,
}: {
  id?: string;
  darkMode: boolean;
  tone?: 'base' | 'alt' | 'hero';
  children: ReactNode;
}) {
  const bg =
    tone === 'hero'
      ? darkMode
        ? 'bg-[#06091a]'
        : 'bg-white'
      : tone === 'alt'
        ? darkMode
          ? 'bg-[#080c1e]'
          : 'bg-slate-50'
        : darkMode
          ? 'bg-[#06091a]'
          : 'bg-white';

  return (
    <section id={id} className={`relative overflow-hidden py-20 lg:py-28 ${bg}`}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute left-1/2 top-0 h-[480px] w-[780px] -translate-x-1/2 rounded-full blur-3xl ${
            darkMode ? 'bg-blue-600/15' : 'bg-blue-200/50'
          }`}
        />
        <div
          className={`absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full blur-3xl ${
            darkMode ? 'bg-indigo-700/10' : 'bg-indigo-100/70'
          }`}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(59,130,246,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.7) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export default function KeywordLanding({ seo, page }: Props) {
  const [darkMode, setDarkMode] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const heroReveal = useReveal<HTMLDivElement>();
  const bodyReveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    const stored = localStorage.getItem('rfq-theme');
    const next = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(next);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('rfq-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const ink = darkMode ? 'text-white' : 'text-slate-950';
  const muted = darkMode ? 'text-slate-400' : 'text-slate-600';
  const card = darkMode
    ? 'border-blue-900/40 bg-blue-950/20 backdrop-blur-sm'
    : 'border-slate-200/80 bg-white shadow-sm shadow-slate-200/40';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#06091a] text-slate-100' : 'bg-white text-slate-950'}`}
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      <LandingNavbar darkMode={darkMode} toggleDarkMode={() => setDarkMode((value) => !value)} links={navLinks} />

      <main>
        <SectionShell tone="hero" darkMode={darkMode}>
          <div
            ref={heroReveal.ref}
            className={`section-reveal pt-16 text-center ${heroReveal.revealed ? 'revealed' : ''}`}
          >
            <nav className={`mb-6 text-sm ${muted}`} aria-label="Breadcrumb">
              <a className="font-semibold text-blue-500 hover:underline" href="/">
                Home
              </a>
              <span aria-hidden="true"> / </span>
              <span>{page.eyebrow}</span>
            </nav>

            <div className="mb-6 flex justify-center">
              <Badge darkMode={darkMode}>{page.eyebrow}</Badge>
            </div>

            <h1
              className={`mx-auto max-w-5xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl ${ink}`}
            >
              {page.h1} <span className="gradient-text">{page.h1Accent}</span>
            </h1>

            <p className={`mx-auto mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl ${muted}`}>{page.lede}</p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                className="btn-glow animate-gradient-shift group inline-flex items-center gap-3 rounded-2xl px-7 py-4 text-base font-bold text-white gradient-brand shadow-xl transition-all duration-300 hover:scale-105"
                href={site.chromeStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Add to Chrome — It&apos;s Free
              </a>
              <a
                className={`inline-flex items-center justify-center rounded-2xl border px-7 py-4 text-base font-semibold transition-colors ${
                  darkMode
                    ? 'border-blue-800/60 bg-blue-950/30 text-slate-200 hover:border-blue-600'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
                }`}
                href="#pricing"
              >
                View pricing
              </a>
            </div>

            <div className={`mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm ${muted}`}>
              {['No credit card required', 'Works with Gmail & Outlook', 'Free plan available'].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <span className="text-emerald-500">✓</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </SectionShell>

        {page.slug === 'rfq-software' && <PromoVideo />}

        {page.comparison && (
          <SectionShell darkMode={darkMode} tone="alt">
            <div ref={bodyReveal.ref} className={`section-reveal ${bodyReveal.revealed ? 'revealed' : ''}`}>
              <div className="mb-10 max-w-3xl">
                <Badge darkMode={darkMode}>Public comparison</Badge>
                <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${ink}`}>
                  Side by side, from <span className="gradient-text">public pages</span>
                </h2>
                <p className={`mt-4 leading-relaxed ${muted}`}>{page.comparison.caption}</p>
              </div>

              <div
                className={`compare-scroll overflow-x-auto rounded-2xl border ${
                  darkMode ? 'border-blue-900/40' : 'border-slate-200'
                }`}
              >
                <table className="compare-table w-full border-collapse text-left text-sm">
                  <caption className="sr-only">{page.comparison.caption}</caption>
                  <thead className={darkMode ? 'bg-blue-950/40' : 'bg-slate-50'}>
                    <tr>
                      <th className={`px-5 py-4 font-bold ${ink}`} scope="col">
                        Topic
                      </th>
                      <th className={`px-5 py-4 font-bold ${ink}`} scope="col">
                        {page.comparison.leftName}
                      </th>
                      <th className={`px-5 py-4 font-bold ${ink}`} scope="col">
                        {page.comparison.rightName}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {page.comparison.rows.map((row) => (
                      <tr
                        key={row.label}
                        className={darkMode ? 'border-t border-blue-900/30' : 'border-t border-slate-200'}
                      >
                        <th className={`px-5 py-4 align-top font-semibold ${ink}`} scope="row">
                          {row.label}
                        </th>
                        <td className={`px-5 py-4 align-top leading-relaxed ${muted}`} data-label={page.comparison?.leftName}>
                          {row.left}
                        </td>
                        <td className={`px-5 py-4 align-top leading-relaxed ${muted}`} data-label={page.comparison?.rightName}>
                          {row.right}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className={`mt-3 text-sm ${muted}`}>{page.comparison.asOf}</p>

              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {page.comparison.sources.map((source) => (
                  <li key={source.href} className={`card-hover rounded-2xl border p-5 ${card}`}>
                    <a
                      className="font-bold text-blue-500 hover:underline"
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {source.label}
                    </a>
                    <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{source.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </SectionShell>
        )}

        {page.sections.map((section, index) => (
          <SectionShell key={section.heading} id={section.id} darkMode={darkMode} tone={index % 2 === 0 ? 'base' : 'alt'}>
            <div className="mx-auto max-w-3xl">
              <Badge darkMode={darkMode}>{section.eyebrow}</Badge>
              <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${ink}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className={`mt-4 text-base leading-7 sm:text-lg ${muted}`}>
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-6 grid gap-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className={`flex items-start gap-3 rounded-xl border p-4 ${card}`}>
                      <span className="mt-0.5 text-emerald-500">✓</span>
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.links && (
                <ul className="mt-6 grid gap-3">
                  {section.links.map((link) => (
                    <li key={link.href} className={`rounded-2xl border p-4 ${card}`}>
                      <a className="font-bold text-blue-500 hover:underline" href={link.href}>
                        {link.label}
                      </a>
                      <p className={`mt-1 text-sm ${muted}`}>{link.note}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </SectionShell>
        ))}

        <SectionShell id="how-it-works" darkMode={darkMode} tone="alt">
          <div className="mb-12 text-center">
            <Badge darkMode={darkMode}>Simple process</Badge>
            <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${ink}`}>
              {page.stepsTitle.includes('—') ? (
                <>
                  {page.stepsTitle.split('—')[0]}— <span className="gradient-text">{page.stepsTitle.split('—')[1]}</span>
                </>
              ) : (
                <>
                  {page.stepsTitle} <span className="gradient-text">step by step</span>
                </>
              )}
            </h2>
          </div>
          <ol className="grid gap-5 md:grid-cols-2">
            {page.steps.map((step, index) => (
              <li key={step.title} className={`card-hover rounded-2xl border p-6 ${card}`}>
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl text-sm font-extrabold text-white gradient-brand">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h3 className={`text-xl font-bold ${ink}`}>{step.title}</h3>
                <p className={`mt-2 leading-relaxed ${muted}`}>{step.body}</p>
              </li>
            ))}
          </ol>
        </SectionShell>

        <SectionShell darkMode={darkMode} tone="base">
          <div className="mb-12 text-center">
            <Badge darkMode={darkMode}>Capabilities</Badge>
            <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${ink}`}>
              {page.featuresHeading}
            </h2>
            <p className={`mx-auto mt-4 max-w-3xl leading-relaxed ${muted}`}>{page.featuresIntro}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {seo.features.map((feature) => (
              <li key={feature} className={`card-hover rounded-2xl border p-5 ${card}`}>
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg text-white gradient-brand">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className={`font-semibold leading-snug ${ink}`}>{feature}</p>
              </li>
            ))}
          </ul>
        </SectionShell>

        <SectionShell darkMode={darkMode} tone="alt">
          <div className="mb-12 text-center">
            <Badge darkMode={darkMode}>Who it&apos;s for</Badge>
            <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${ink}`}>
              {page.audiencesTitle}
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {page.audiences.map((audience) => (
              <article key={audience.title} className={`card-hover rounded-2xl border p-6 ${card}`}>
                <h3 className={`text-xl font-bold ${ink}`}>{audience.title}</h3>
                <p className={`mt-3 leading-relaxed ${muted}`}>{audience.body}</p>
                <a
                  className="mt-4 inline-flex font-bold text-blue-500 hover:underline"
                  href={audience.href}
                  target={audience.href.startsWith('http') ? '_blank' : undefined}
                  rel={audience.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {audience.label} →
                </a>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="pricing" darkMode={darkMode} tone="base">
          <div className="mb-12 text-center">
            <Badge darkMode={darkMode}>Simple transparent pricing</Badge>
            <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${ink}`}>
              Free plan, then <span className="gradient-text">Solo or Pro</span>
            </h2>
            <p className={`mx-auto mt-4 max-w-3xl leading-relaxed ${muted}`}>
              Prices match the rest of this site. Solo is also ${pricingPlans[1].yearly}/year and Pro is $
              {pricingPlans[2].yearly}/year.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <article
                key={plan.id}
                className={`card-hover relative rounded-2xl border p-6 ${card} ${
                  plan.popular ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold text-white gradient-brand">
                    Most popular
                  </span>
                )}
                <h3 className={`text-xl font-bold ${ink}`}>{plan.name}</h3>
                <p className="mt-2 text-4xl font-extrabold text-blue-500">
                  {money(plan.monthly)}
                  <span className={`text-base font-semibold ${muted}`}>{plan.monthly === 0 ? '' : '/month'}</span>
                </p>
                <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{plan.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className={`flex items-start gap-2 text-sm leading-relaxed ${muted}`}>
                      <span className="mt-0.5 text-emerald-500">✓</span>
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={site.chromeStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 flex items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                    plan.popular
                      ? 'btn-glow text-white gradient-brand'
                      : darkMode
                        ? 'border border-blue-800/60 bg-blue-950/40 text-slate-100 hover:border-blue-600'
                        : 'border border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-300'
                  }`}
                >
                  Add to Chrome
                </a>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="faq" darkMode={darkMode} tone="alt">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <Badge darkMode={darkMode}>FAQ</Badge>
              <h2 className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${ink}`}>
                Questions, <span className="gradient-text">answered</span>
              </h2>
            </div>
            <div className={`rounded-2xl border px-5 sm:px-6 ${card}`}>
              {seo.faq.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={item.question}
                    className={`border-b last:border-b-0 ${darkMode ? 'border-blue-900/30' : 'border-slate-100'}`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="flex w-full items-start justify-between gap-4 py-5 text-left"
                    >
                      <span className={`text-base font-semibold leading-snug ${isOpen ? ink : darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {item.question}
                      </span>
                      <span
                        className={`mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          darkMode ? 'bg-blue-950 text-blue-300' : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className={`pb-5 leading-7 ${muted}`}>{item.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </SectionShell>

        <SectionShell darkMode={darkMode} tone="base">
          <div className="mx-auto max-w-4xl text-center">
            <Badge darkMode={darkMode}>Get started today</Badge>
            <h2 className={`mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl ${ink}`}>
              Start with the <span className="gradient-text">free Chrome plan</span>
            </h2>
            <p className={`mx-auto mt-5 max-w-2xl text-lg leading-relaxed ${muted}`}>
              Install RFQ AutoPilot, run a real request through detection and the quote builder, and decide on Solo or
              Pro after you have seen the workflow.
            </p>
            <a
              className="btn-glow animate-gradient-shift mt-8 inline-flex items-center gap-3 rounded-2xl px-8 py-4 text-lg font-bold text-white gradient-brand shadow-2xl shadow-blue-500/30 transition-all duration-300 hover:scale-105"
              href={site.chromeStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to Chrome — It&apos;s Free
            </a>
          </div>
        </SectionShell>
      </main>
    </div>
  );
}
