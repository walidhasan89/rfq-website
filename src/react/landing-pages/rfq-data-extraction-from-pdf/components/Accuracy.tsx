import { useEffect, useRef } from 'react';

interface AccuracyProps {
  darkMode: boolean;
}

// Per-format handling. Replaces per-format accuracy percentages that could not
// be substantiated; describes how each document class is processed instead.
const accuracyData = [
  { type: 'Clean digital PDF', handling: 'Text layer extracted directly', review: 'Spot-check totals', accent: 'green' },
  { type: 'Formatted RFQ template', handling: 'Field patterns recognized', review: 'Spot-check totals', accent: 'green' },
  { type: 'Scanned document (high quality)', handling: 'OCR with multi-pass processing', review: 'Check flagged fields', accent: 'blue' },
  { type: 'Scanned document (low quality)', handling: 'OCR with image preprocessing', review: 'Low-confidence fields flagged', accent: 'amber' },
  { type: 'Multi-page BOM (50+ lines)', handling: 'Pages merged, structure preserved', review: 'Check continuation pages', accent: 'blue' },
  { type: 'Handwritten annotations', handling: 'Print handwriting supported', review: 'Unclear notes need manual entry', accent: 'amber' },
  { type: 'Mixed format (tables + text)', handling: 'Segments classified and read', review: 'Check table boundaries', accent: 'blue' },
  { type: 'Multi-language document', handling: 'Language detected automatically', review: 'Verify technical terms', accent: 'green' },
];

const edgeCases = [
  {
    icon: '📷',
    title: 'Blurry, Skewed & Low-Resolution Scans',
    challenge: 'Customers scan paper RFQs using old scanners or phone cameras, resulting in blurry text, skewed pages, and shadows.',
    solutions: [
      'Image preprocessing applies de-skewing and contrast enhancement',
      'Multi-pass OCR attempts extraction at different processing levels',
      'Confidence scores drop for unclear sections, flagging for review',
      'AI fills gaps using contextual clues from surrounding text',
      'Original image displayed alongside extracted data for verification',
    ],
  },
  {
    icon: '📊',
    title: 'Merged Cells, Nested Tables & Split Tables',
    challenge: 'PDF RFQs frequently contain tables with merged header cells, nested sub-tables, tables spanning multiple pages, and inconsistent column widths.',
    solutions: [
      'Layout intelligence reconstructs table structure regardless of complexity',
      'Merged cell detection properly assigns data to correct columns',
      'Cross-page table continuation recognized and merged automatically',
      'Nested tables processed hierarchically',
      'Column header inference fills gaps on continuation pages',
    ],
  },
  {
    icon: '📑',
    title: 'Tables Mixed with Paragraphs, Images & Forms',
    challenge: 'Many PDF RFQs combine structured tables with unstructured text paragraphs, embedded images, form fields, and handwritten notes.',
    solutions: [
      'Content segmentation separates tables, text, images, and forms',
      'Each segment processed with the appropriate extraction method',
      'Cross-reference engine links related data across segments',
      'Image-embedded text extracted via specialized OCR',
      'Form field values captured with field label context',
    ],
  },
  {
    icon: '🔀',
    title: 'Unusual Formats, Custom Templates & Vertical Layouts',
    challenge: 'Every buyer organization has its own RFQ template with horizontal tables, vertical layouts, multi-column designs, or completely unstructured formats.',
    solutions: [
      'Template-agnostic extraction works without pre-configured layouts',
      'AI identifies data patterns regardless of visual arrangement',
      'Vertical and horizontal table reading supported',
      'Free-text RFQs parsed using NLP entity extraction',
      'System learns new formats after first exposure',
    ],
  },
  {
    icon: '🌐',
    title: 'Documents in Foreign Languages or Mixed Languages',
    challenge: 'International RFQs arrive in various languages or mix multiple languages within one document, such as English headers with Chinese product descriptions.',
    solutions: [
      'Automatic language detection at document and paragraph level',
      'Multi-language OCR and NLP extraction',
      'Mixed-language processing within single documents',
      'Technical terminology databases across languages',
      'Translation assistance for English-speaking teams',
    ],
  },
];

export default function Accuracy({ darkMode }: AccuracyProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative py-24 lg:py-32 overflow-hidden ${darkMode ? 'bg-slate-950' : 'bg-slate-50'}`}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/2 right-0 w-96 h-96 rounded-full blur-3xl ${darkMode ? 'bg-blue-900/15' : 'bg-blue-100/60'}`} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 border ${
            darkMode ? 'bg-blue-950/40 border-blue-700/30 text-blue-400' : 'bg-blue-50 border-blue-200 text-blue-700'
          }`}>
            🎯 ACCURACY & RELIABILITY
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            <span className="gradient-text">Built for the Toughest PDF Formats</span>
            <br />— Here's How Each One Is Handled
          </h2>
          <p className={`text-lg max-w-3xl mx-auto leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            PDF RFQs come in every imaginable format. Clean digital documents, blurry scans, hand-annotated forms, multi-page spreadsheets. RFQ AutoPilot handles them with OCR and document-intelligence processing optimized for procurement documents — and flags anything low-confidence for human review.
          </p>
        </div>

        {/* Accuracy table */}
        <div className={`reveal rounded-3xl overflow-hidden mb-16 ${
          darkMode ? 'bg-slate-900 border border-white/8' : 'bg-white border border-slate-200 shadow-xl shadow-slate-900/5'
        }`}>
          <div className={`px-6 py-5 border-b ${darkMode ? 'border-white/8 bg-slate-950/50' : 'border-slate-100 bg-slate-50/80'}`}>
            <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>How Each Format Is Handled</h3>
          </div>
          <div className="overflow-x-auto">
            <table className={`w-full accuracy-table text-sm`}>
              <thead>
                <tr className={`${darkMode ? 'bg-slate-800/60' : 'bg-slate-50'}`}>
                  <th className={`text-left px-6 py-4 font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Document Type</th>
                  <th className={`text-left px-6 py-4 font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>How It's Read</th>
                  <th className={`text-left px-6 py-4 font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>What to Review</th>
                </tr>
              </thead>
              <tbody>
                {accuracyData.map((row) => (
                  <tr key={row.type} className={`border-t transition-colors duration-150 ${
                    darkMode ? 'border-white/5 hover:bg-white/3' : 'border-slate-100 hover:bg-slate-50/80'
                  }`}>
                    <td className={`px-6 py-4 font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{row.type}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                        row.accent === 'green'
                          ? (darkMode ? 'bg-green-500/10 text-green-400' : 'bg-green-50 text-green-700')
                          : row.accent === 'amber'
                            ? (darkMode ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-50 text-amber-700')
                            : (darkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-700')
                      }`}>{row.handling}</span>
                    </td>
                    <td className={`px-6 py-4 text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{row.review}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Edge cases */}
        <div className="mb-16">
          <h3 className={`text-2xl font-bold text-center mb-10 reveal ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Edge Case Handling
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {edgeCases.map((ec, idx) => (
              <div
                key={ec.title}
                className={`reveal group rounded-2xl p-6 transition-all duration-300 card-3d border ${
                  darkMode
                    ? 'bg-slate-900 border-white/8 hover:border-blue-500/30'
                    : 'bg-white border-slate-200 hover:border-blue-300/60 shadow-sm hover:shadow-lg'
                }`}
                style={{ transitionDelay: `${idx * 0.07}s` }}
              >
                <div className="text-3xl mb-4">{ec.icon}</div>
                <h4 className={`font-bold text-base mb-3 leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {ec.title}
                </h4>
                <p className={`text-sm mb-4 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  <span className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Challenge:</span> {ec.challenge}
                </p>
                <ul className="space-y-2">
                  {ec.solutions.map((sol) => (
                    <li key={sol} className={`flex items-start gap-2.5 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      <span className="text-blue-500 mt-0.5 flex-shrink-0 font-bold">→</span>
                      {sol}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Review note */}
        <div className={`reveal rounded-3xl overflow-hidden relative ${
          darkMode ? 'bg-gradient-to-br from-blue-950/60 to-slate-900 border border-blue-700/30' : 'bg-gradient-to-br from-blue-50 to-white border border-blue-200'
        }`}>
          <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-blue-600 to-transparent" />
          <div className="relative p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6">
            <div className="text-5xl flex-shrink-0">🛡️</div>
            <div>
              <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Human Review Before Sending
              </h3>
              <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Every extraction is presented for review before it is used in a quote, and low-confidence fields are flagged so your team can verify them.
                The extraction engine is purpose-tuned for{' '}
                <a href="https://rfqautopilot.com/rfq-software-for-manufacturers" className="text-blue-500 hover:underline font-medium">manufacturing</a> and procurement RFQ workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
