import { useEffect, useRef } from 'react';
import { Check, Monitor, Shield, Layers } from 'lucide-react';

interface Props { darkMode: boolean; }

const workSurfaces = [
  { version: 'Outlook on the web', support: 'Supported', note: 'Works alongside your existing setup' },
  { version: 'Gmail (Google Workspace & personal)', support: 'Supported', note: 'Works inside your inbox' },
  { version: 'Shared team inboxes', support: 'Supported', note: 'sales@, quotes@, rfq@' },
  { version: 'Delegated & alias accounts', support: 'Supported', note: 'Common team configurations' },
];

const attachmentFormats = [
  { plan: 'PDF documents', deployment: 'Text-based and scanned (OCR)' },
  { plan: 'Excel workbooks', deployment: '.xlsx and .csv line items' },
  { plan: 'Word documents', deployment: '.doc and .docx RFQ files' },
  { plan: 'Images & scans', deployment: 'Screenshots and photos of RFQs' },
];

const ourSystems = [
  { name: 'Microsoft Excel', icon: '📊', items: ['Export extracted line items to Excel', 'CSV export for your spreadsheets', 'Quote comparison sheets from your data'] },
  { name: 'Email Attachments', icon: '📎', items: ['PDF, Excel, Word and scanned documents parsed', 'Line items extracted into a structured view', 'Low-confidence fields flagged for review'] },
  { name: 'Quotation Drafts', icon: '📝', items: ['Quotation replies prepared as drafts', 'Your existing email signature stays in place', 'You review and send from your own address'] },
];

export default function Compatibility({ darkMode }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-up, .fade-in').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="compatibility" ref={ref} className={`py-24 lg:py-32 relative overflow-hidden ${darkMode ? 'section-alt-dark' : 'section-alt-light'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="fade-up flex justify-center mb-4">
            <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium badge-gradient ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
              <Layers size={14} className="text-blue-500" />
              Email & File Workflow
            </span>
          </div>
          <h2 className={`fade-up stagger-1 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Works With{' '}
            <span className="gradient-text">Your Existing Setup</span>
          </h2>
          <p className={`fade-up stagger-2 text-base leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            RFQ AutoPilot works with the email setup your team already uses — including Outlook on the web — alongside your existing Microsoft 365 configuration. There is nothing new for your IT team to install or configure.
          </p>
        </div>

        {/* Two tables side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Outlook Versions */}
          <div className="fade-up">
            <div className={`rounded-3xl overflow-hidden border h-full ${darkMode ? 'border-slate-700' : 'border-slate-200'} shadow-lg`}>
              <div className={`px-6 py-5 flex items-center gap-3 border-b ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center">
                  <Monitor size={18} className="text-white" />
                </div>
                <div>
                  <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Where RFQ AutoPilot Works</h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Inside the tools your team already uses</p>
                </div>
              </div>
              <div className="overflow-x-auto table-scroll">
                <table className={`w-full text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <tbody className={`divide-y ${darkMode ? 'divide-slate-800' : 'divide-slate-100'}`}>
                    {workSurfaces.map((row, i) => (
                      <tr key={i} className={`transition-colors ${darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-blue-50/20'}`}>
                        <td className={`px-5 py-3.5 font-medium ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{row.version}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            row.support === 'Supported'
                              ? darkMode ? 'bg-green-500/10 text-green-400' : 'bg-green-50 text-green-700'
                              : darkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-700'
                          }`}>
                            <Check size={10} />
                            {row.support}
                          </span>
                        </td>
                        <td className={`px-5 py-3.5 text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* M365 Plans */}
          <div className="fade-up stagger-2">
            <div className={`rounded-3xl overflow-hidden border h-full ${darkMode ? 'border-slate-700' : 'border-slate-200'} shadow-lg`}>
              <div className={`px-6 py-5 flex items-center gap-3 border-b ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center">
                  <Shield size={18} className="text-white" />
                </div>
                <div>
                  <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Attachment Formats</h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>What the extraction engine reads</p>
                </div>
              </div>
              <div className="overflow-x-auto table-scroll">
                <table className={`w-full text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <tbody className={`divide-y ${darkMode ? 'divide-slate-800' : 'divide-slate-100'}`}>
                    {attachmentFormats.map((row, i) => (
                      <tr key={i} className={`transition-colors ${darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-blue-50/20'}`}>
                        <td className={`px-5 py-3.5 font-medium ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{row.plan}</td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-500/10 text-green-500 text-sm">✓</span>
                        </td>
                        <td className={`px-5 py-3.5 text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{row.deployment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Microsoft Ecosystem Integration */}
        <div className="fade-up">
          <h3 className={`text-xl font-bold text-center mb-8 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Works With <span className="gradient-text">Your Files and Systems</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ourSystems.map((integration, i) => (
              <div key={i} className={`fade-up stagger-${(i % 3) + 1} card-3d p-6 rounded-2xl border transition-all duration-300 ${
                darkMode
                  ? 'bg-slate-900/50 border-slate-800 hover:border-blue-500/30'
                  : 'bg-white border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-lg hover:shadow-blue-500/5'
              }`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{integration.icon}</span>
                  <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{integration.name}</h4>
                </div>
                <ul className="space-y-2">
                  {integration.items.map((item, j) => (
                    <li key={j} className={`flex items-start gap-2 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      <Check size={13} className="text-blue-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Security Callout */}
        <div className={`mt-16 fade-up p-8 rounded-3xl border ${darkMode ? 'bg-blue-900/10 border-blue-500/20' : 'bg-blue-50 border-blue-100'}`}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl btn-gradient flex items-center justify-center flex-shrink-0">
              <Shield size={22} className="text-white" />
            </div>
            <div>
              <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>How Your Data Is Handled</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  'TLS 1.3 encryption in transit',
                  'AES-256 encryption at rest',
                  'OAuth 2.0 sign-in',
                  'No password storage',
                  'Minimal required permissions',
                  'No access to contacts or calendar',
                  'RFQ content not used to train AI models',
                  'No permanent email storage',
                  'Human review before sending',
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-2 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <Check size={13} className="text-green-500 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
