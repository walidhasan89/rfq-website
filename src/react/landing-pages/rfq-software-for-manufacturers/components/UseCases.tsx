interface UseCasesProps {
  darkMode: boolean;
}

// Workflow examples for each manufacturing segment. These describe how the
// product is used, not customers or results — no names or metrics are claimed.
const cases = [
  {
    emoji: '🏭',
    type: 'CNC Machine Shop',
    profile: 'Aerospace & defense work · tight tolerances · drawing-heavy RFQs',
    quote: '"The morning inbox already has RFQs flagged, with part numbers, quantities, and delivery dates pulled out of the drawings and spreadsheets — estimators spend their time pricing the job instead of retyping it."',
    author: 'Inbox-to-quote workflow',
    company: 'How a machine shop uses RFQ AutoPilot',
    metrics: [
      { label: 'RFQ arrival', before: 'Found by hand in the inbox', after: 'Flagged automatically', color: 'green' },
      { label: 'Drawing & spec review', before: 'Read manually, page by page', after: 'Key data extracted for review', color: 'blue' },
      { label: 'Estimating time', before: 'Spent on data entry', after: 'Spent on pricing decisions', color: 'green' },
      { label: 'Final quotation', before: 'Written from scratch', after: 'Draft prepared, human-reviewed', color: 'gold' },
    ],
  },
  {
    emoji: '⚙️',
    type: 'Sheet Metal Fabrication',
    profile: 'Automotive & HVAC OEM work · large multi-level BOMs',
    quote: '"BOMs arrive as Excel files, PDFs, or both. The line items are parsed straight out of the attachment — including multi-level assemblies — and land in a structured view the estimating team can review without retyping a single row."',
    author: 'BOM parsing workflow',
    company: 'How a fabricator uses RFQ AutoPilot',
    metrics: [
      { label: 'BOM entry', before: 'Retyped line by line', after: 'Parsed from the attachment', color: 'green' },
      { label: 'Parent-child structure', before: 'Tracked manually', after: 'Preserved in the extract', color: 'blue' },
      { label: 'Deadline tracking', before: 'Checked by hand', after: 'Flagged on the RFQ', color: 'green' },
      { label: 'Error checking', before: 'Manual proofreading', after: 'Low-confidence fields flagged', color: 'gold' },
    ],
  },
  {
    emoji: '🔌',
    type: 'Contract Electronics Manufacturer',
    profile: 'Defense & medical OEM work · strict part-number accuracy',
    quote: '"A wrong part number on a quote is expensive to fix. Extracted line items are matched against the catalog, and anything the system is not confident about is flagged for a human check before the quotation goes anywhere."',
    author: 'Part-number accuracy workflow',
    company: 'How a contract manufacturer uses RFQ AutoPilot',
    metrics: [
      { label: 'Part numbers', before: 'Typed by hand', after: 'Extracted and matched', color: 'green' },
      { label: 'Spec capture', before: 'Read page by page', after: 'Structured preview', color: 'blue' },
      { label: 'Response prep', before: 'Built from scratch', after: 'Draft prepared for review', color: 'green' },
      { label: 'Final check', before: 'No standard step', after: 'Human review built in', color: 'gold' },
    ],
  },
  {
    emoji: '🔧',
    type: 'Small Job Shop — Owner-Operator',
    profile: 'General machining · the owner handles sales and quoting between jobs',
    quote: '"For a shop where the owner does the quoting, RFQs get surfaced as they arrive instead of being buried under production email. The draft is ready, the prices are yours to set, and you send it from your own address."',
    author: 'Owner-operator workflow',
    company: 'How a small shop uses RFQ AutoPilot',
    metrics: [
      { label: 'Inbox', before: 'Checked between jobs', after: 'RFQs surfaced automatically', color: 'green' },
      { label: 'Quoting', before: 'Evenings spent on admin', after: 'Drafts ready to price', color: 'blue' },
      { label: 'Follow-up', before: 'Often missed', after: 'Tracked in the dashboard', color: 'green' },
      { label: 'Setup', before: 'Separate platform to learn', after: 'Works inside Gmail & Outlook', color: 'gold' },
    ],
  },
];

export default function UseCases({ darkMode }: UseCasesProps) {
  return (
    <section id="use-cases" className={`py-24 lg:py-32 ${darkMode ? 'bg-[#060b24]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="scroll-animate text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border mb-6 ${
            darkMode ? 'border-blue-500/30 bg-blue-500/10 text-blue-300' : 'border-blue-200 bg-blue-50 text-blue-700'
          }`}>
            Workflow Examples
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-6 ${darkMode ? 'text-white' : 'text-gray-950'}`}>
            How Manufacturers Use RFQ AutoPilot{' '}
            <span className={darkMode ? 'gradient-text-light' : 'gradient-text'}>in Their Quoting Workflow</span>
          </h2>
          <p className={`text-lg max-w-3xl mx-auto leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Different shop sizes, the same inbox-to-quote flow — here is how each segment uses RFQ AutoPilot.
          </p>
        </div>

        {/* Use case cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <div
              key={i}
              className={`scroll-animate scroll-animate-delay-${Math.min(i + 1, 4)} card-3d rounded-2xl p-7 border overflow-hidden transition-all duration-300 ${
                darkMode
                  ? 'bg-white/3 border-white/8 hover:border-blue-500/20'
                  : 'bg-white border-gray-100 shadow-sm hover:shadow-lg hover:shadow-blue-50'
              }`}
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <span className="text-4xl">{c.emoji}</span>
                <div>
                  <h3 className={`text-lg font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{c.type}</h3>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.profile}</p>
                </div>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {c.metrics.map((m, j) => (
                  <div key={j} className={`rounded-xl p-3 border ${
                    darkMode ? 'bg-white/5 border-white/8' : 'bg-gray-50 border-gray-100'
                  }`}>
                    <div className={`text-xs mb-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{m.label}</div>
                    <div className="flex items-center gap-2">
                      {m.before && (
                        <>
                          <span className={`text-xs line-through ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>{m.before}</span>
                          <span className={darkMode ? 'text-gray-600' : 'text-gray-300'}>→</span>
                        </>
                      )}
                      <span className={`text-sm font-extrabold ${
                        m.color === 'green' ? (darkMode ? 'text-green-400' : 'text-green-600') :
                        m.color === 'gold' ? (darkMode ? 'text-yellow-400' : 'text-amber-600') :
                        darkMode ? 'text-blue-400' : 'text-blue-600'
                      }`}>{m.after}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <blockquote className={`relative text-sm leading-relaxed italic mb-4 pl-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <span className={`absolute left-0 top-0 text-3xl leading-none font-serif ${darkMode ? 'text-blue-500/40' : 'text-blue-200'}`}>"</span>
                {c.quote}
              </blockquote>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-2">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div>
                <div className={`text-sm font-bold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{c.author}</div>
                <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{c.company}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className={`scroll-animate mt-16 rounded-2xl p-8 border text-center ${darkMode ? 'border-blue-500/20 bg-blue-500/5' : 'border-blue-100 bg-blue-50/50'}`}>
          <div className={`text-lg font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>From Inbox to Reviewed Quotation Draft</div>
          <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            RFQ AutoPilot detects RFQs, extracts line items from emails and attachments, matches them against your catalog, and prepares quotation drafts — always with human review before sending.
          </div>
          <div className={`text-xs mt-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
            Workflow examples shown above describe product capabilities and do not represent customer testimonials.
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="https://chromewebstore.google.com/detail/rfq-autopilot/akeilceddenpdgocpcmoiemfhpaofebl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl text-base font-bold text-white gradient-brand btn-glow shadow-xl shadow-blue-500/20"
          >
            Add to Chrome — It's Free
          </a>
        </div>
      </div>
    </section>
  );
}
