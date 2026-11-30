import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface Props { darkMode: boolean }

const securityFeatures = [
  {
    icon: '🔐',
    title: 'Encryption in Transit & At Rest',
    subtitle: 'Data Protection',
    items: ['AES-256 encryption at rest', 'TLS 1.3 for data in transit', 'Encrypted database storage', 'Secure API connections'],
    color: '#3b82f6',
  },
  {
    icon: '🏢',
    title: 'Data Handling',
    subtitle: 'Your Controls',
    items: ['Data processed only when you use a feature', 'Extracted data not kept permanently', 'Account deletion on request', 'Privacy requests handled per our policy'],
    color: '#10b981',
  },
  {
    icon: '👤',
    title: 'Access & Control',
    subtitle: 'Permissions',
    items: ['Account access through your email login', 'Data processed only when you use a feature', 'Minimal permissions requested', 'No access to contacts or calendar'],
    color: '#8b5cf6',
  },
  {
    icon: '🌍',
    title: 'International Processing',
    subtitle: 'Where Data Is Handled',
    items: ['Providers may operate in other countries', 'Contractual safeguards used where required', 'Account deletion on request', 'Privacy requests handled per our policy'],
    color: '#f59e0b',
  },
  {
    icon: '🔍',
    title: 'Privacy Practices',
    subtitle: 'No Training on Your Data',
    items: ['RFQ content not used to train AI models', 'Shared only with providers operating the service', 'Email content not stored permanently', 'Confidentiality maintained by default'],
    color: '#ef4444',
  },
];

const certBadges = [
  { name: 'TLS 1.3', sub: 'In Transit', icon: '🔒', color: '#3b82f6' },
  { name: 'AES-256', sub: 'At Rest', icon: '🛡️', color: '#10b981' },
  { name: 'No AI Training', sub: 'On Your Data', icon: '🚫', color: '#8b5cf6' },
  { name: 'Deletion', sub: 'On Request', icon: '🗂️', color: '#f59e0b' },
];

export default function SecuritySection({ darkMode }: Props) {
  const { ref, isVisible } = useReveal();

  return (
    <section className={`relative py-28 overflow-hidden ${darkMode ? 'bg-[#050912]' : 'bg-white'}`}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="glow-orb" style={{
          width: '500px', height: '500px',
          top: '-100px', right: '-200px',
          background: darkMode
            ? 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div ref={ref as React.RefObject<HTMLDivElement>} className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            🔒 Security & Data Handling
          </div>
          <h2 className={`text-4xl lg:text-5xl font-extrabold tracking-tight mb-5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Security and Data Handling for{' '}
            <span className="gradient-text">Your RFQ Data</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Your customer RFQs contain sensitive commercial information. RFQ AutoPilot processes them with encryption in transit and at rest, keeps human review in the loop, and never uses your RFQ content to train AI models.
          </p>
        </div>

        {/* Security grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {securityFeatures.map((feat, i) => (
            <SecurityCard key={i} feat={feat} darkMode={darkMode} index={i} />
          ))}
        </div>

        {/* Trust statement */}
        <TrustStatement darkMode={darkMode} />

        {/* Cert badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {certBadges.map((badge, i) => (
            <div key={i}
              className={`flex items-center gap-3 px-5 py-3 rounded-xl border
                ${darkMode ? 'bg-slate-900/60 border-white/[0.07]' : 'bg-white border-slate-200'}`}
            >
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{badge.name}</p>
                <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>{badge.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecurityCard({ feat, darkMode, index }: { feat: typeof securityFeatures[0], darkMode: boolean, index: number }) {
  const { ref, isVisible } = useReveal();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal reveal-delay-${(index % 5) + 1} ${isVisible ? 'visible' : ''} relative p-6 rounded-2xl border card-3d
        ${darkMode ? 'bg-slate-900/60 border-white/[0.07] hover:border-white/12' : 'bg-slate-50 border-slate-200/80 hover:shadow-sm'}`}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${feat.color}, transparent)` }} />
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ background: `${feat.color}18` }}>
          {feat.icon}
        </div>
        <div>
          <p className="text-xs font-medium" style={{ color: feat.color }}>{feat.subtitle}</p>
          <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{feat.title}</p>
        </div>
      </div>
      <ul className="space-y-1.5">
        {feat.items.map((item, j) => (
          <li key={j} className={`flex items-start gap-2 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: feat.color }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TrustStatement({ darkMode }: { darkMode: boolean }) {
  const { ref, isVisible } = useReveal();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal ${isVisible ? 'visible' : ''} rounded-2xl p-8 lg:p-10 border text-center
        ${darkMode ? 'bg-slate-900/60 border-white/[0.07]' : 'bg-slate-50 border-slate-200/80'}`}>
      <div className="text-4xl mb-4">🛡️</div>
      <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Zero-Knowledge Architecture</h3>
      <p className={`text-base leading-relaxed max-w-3xl mx-auto italic ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
        "RFQ AutoPilot processes your customer requests within your email environment with zero-knowledge architecture. We never access, store, or analyze your RFQ content for any purpose other than providing the service to you."
      </p>
    </div>
  );
}
