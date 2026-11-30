import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface Props { darkMode: boolean }

// Process comparison. Replaces performance metrics that could not be substantiated.
const metrics = [
  { metric: 'RFQ handling', manual: 'Manual inbox scanning', ai: 'Detected automatically', better: true },
  { metric: 'Data entry', manual: 'Typed by hand', ai: 'Extracted from attachments', better: true },
  { metric: 'Line item matching', manual: 'Manual catalog lookup', ai: 'Matched to your catalog', better: true },
  { metric: 'Attachment formats', manual: 'Opened and read one by one', ai: 'PDF, Excel, Word & scans', better: true },
  { metric: 'After-hours processing', manual: 'Not available', ai: 'Drafts ready for morning review', better: true },
  { metric: 'Validation checks', manual: 'Manual and inconsistent', ai: 'Low-confidence fields flagged', better: true },
  { metric: 'Quotation drafting', manual: 'Written from scratch', ai: 'Draft prepared for review', better: true },
  { metric: 'Team onboarding', manual: 'Process training required', ai: 'Works inside your inbox', better: true },
];

const stats = [
  { icon: '⚡', value: 'Auto', label: 'RFQ detection in your inbox' },
  { icon: '🎯', value: 'Multi-format', label: 'Extraction from emails & attachments' },
  { icon: '📈', value: 'Structured', label: 'Line items ready for review' },
  { icon: '🧾', value: 'Reviewed', label: 'Human sign-off before sending' },
];

export default function ComparisonSection({ darkMode }: Props) {
  const { ref, isVisible } = useReveal();

  return (
    <section className={`relative py-28 overflow-hidden ${darkMode ? 'bg-[#050912]' : 'bg-white'}`}>
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="glow-orb" style={{
          width: '500px', height: '500px',
          bottom: '-100px', left: '-150px',
          background: darkMode
            ? 'radial-gradient(circle, rgba(29,78,216,0.1) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-medium bg-blue-500/10 border border-blue-500/20 text-blue-400">
            📊 Performance Comparison
          </div>
          <h2 className={`text-4xl lg:text-5xl font-extrabold tracking-tight mb-5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            AI RFQ Automation vs.{' '}
            <span className="gradient-text">Manual Processing</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            See how{' '}
            <a href="https://rfqautopilot.com/rfq-automation-software" className="text-blue-500 hover:text-blue-400 underline underline-offset-2 transition-colors">
              intelligent RFQ parsing
            </a>{' '}
            transforms your quotation workflow. According to{' '}
            <a href="https://www.mckinsey.com/capabilities/operations/our-insights/the-next-frontier-of-ai-in-procurement" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-400 underline underline-offset-2 transition-colors">
              McKinsey's AI in procurement research
            </a>
            , automation delivers measurable improvements in speed, accuracy, and team capacity.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} darkMode={darkMode} delay={i} />
          ))}
        </div>

        {/* Comparison table */}
        <CompTable darkMode={darkMode} />

        {/* Testimonial callout */}
        <TestimonialCallout darkMode={darkMode} />
      </div>
    </section>
  );
}

function StatCard({ stat, darkMode, delay }: { stat: typeof stats[0], darkMode: boolean, delay: number }) {
  const { ref, isVisible } = useReveal();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal reveal-delay-${delay + 1} ${isVisible ? 'visible' : ''} p-6 rounded-2xl border text-center card-3d
        ${darkMode ? 'bg-slate-900/60 border-white/[0.07]' : 'bg-slate-50 border-slate-200/80'}`}
    >
      <div className="text-3xl mb-2">{stat.icon}</div>
      <div className="text-3xl font-black gradient-text mb-1">{stat.value}</div>
      <div className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{stat.label}</div>
    </div>
  );
}

function CompTable({ darkMode }: { darkMode: boolean }) {
  const { ref, isVisible } = useReveal();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={`reveal ${isVisible ? 'visible' : ''} mb-12 rounded-2xl overflow-hidden border
      ${darkMode ? 'border-white/[0.07]' : 'border-slate-200/80'}`}>
      {/* Table header */}
      <div className="grid grid-cols-3 p-4 lg:p-5"
        style={{ background: 'var(--gradient-brand)' }}>
        <div className="text-white font-semibold text-sm">Metric</div>
        <div className="text-white font-semibold text-sm text-center">Manual Processing</div>
        <div className="text-white font-bold text-sm text-center">RFQ AutoPilot AI ✨</div>
      </div>

      {/* Rows */}
      {metrics.map((row, i) => (
        <div
          key={i}
          className={`grid grid-cols-3 p-4 lg:p-5 table-row-hover transition-colors duration-200 border-t
            ${darkMode ? 'border-white/[0.04]' : 'border-slate-100'}
            ${i % 2 === 0 ? (darkMode ? 'bg-white/[0.01]' : 'bg-white') : (darkMode ? 'bg-transparent' : 'bg-slate-50/50')}`}
        >
          <div className={`text-sm font-medium pr-4 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{row.metric}</div>
          <div className={`text-sm text-center flex items-center justify-center gap-1.5 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
            <span className="w-2 h-2 rounded-full bg-red-400 shrink-0 hidden sm:block" />
            {row.manual}
          </div>
          <div className="text-sm font-semibold text-center flex items-center justify-center gap-1.5 text-blue-500">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 hidden sm:block" />
            {row.ai}
          </div>
        </div>
      ))}
    </div>
  );
}

function TestimonialCallout({ darkMode }: { darkMode: boolean }) {
  const { ref, isVisible } = useReveal();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={`reveal ${isVisible ? 'visible' : ''}`}>
      <div className={`relative rounded-2xl p-8 lg:p-10 overflow-hidden border
        ${darkMode ? 'border-blue-500/20' : 'border-blue-100'}`}
        style={{
          background: darkMode
            ? 'linear-gradient(135deg, rgba(30,58,138,0.3) 0%, rgba(29,78,216,0.15) 100%)'
            : 'linear-gradient(135deg, rgba(239,246,255,1) 0%, rgba(219,234,254,0.8) 100%)',
        }}>
        <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
          <div className="text-9xl select-none">💡</div>
        </div>
        <p className="text-sm font-semibold text-blue-500 mb-3">💡 How the Workflow Fits Together</p>
        <blockquote className={`text-xl lg:text-2xl font-semibold leading-snug mb-4 max-w-3xl ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          "RFQ emails are detected on arrival, line items are extracted and matched against your catalog, and a quotation draft is prepared for your team to review and send."
        </blockquote>
        <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          — Workflow example: AI RFQ processing in practice
        </p>
      </div>
    </div>
  );
}
