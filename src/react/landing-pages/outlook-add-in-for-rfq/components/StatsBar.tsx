import { useEffect, useRef } from 'react';

interface Props { darkMode: boolean; }

// Capability tiles. The previous market-size and outcome metrics could not be
// substantiated and were replaced with product facts.
const stats = [
  { value: 'Free', label: 'Plan to start' },
  { value: 'Inbox', label: 'RFQ detection inside Outlook' },
  { value: 'Drafted', label: 'Quotation replies prepared' },
  { value: 'Reviewed', label: 'Human approval before sending' },
];

export default function StatsBar({ darkMode }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`py-16 relative overflow-hidden ${darkMode ? 'bg-[#020817]' : 'bg-white'}`}>
      <div className={`absolute inset-0 ${
        darkMode
          ? 'bg-gradient-to-r from-blue-900/20 via-transparent to-indigo-900/20'
          : 'bg-gradient-to-r from-blue-50/60 via-transparent to-indigo-50/60'
      }`} />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className={`fade-up stagger-${i + 1} text-center`}>
              <div className={`text-4xl lg:text-5xl font-black mb-2 gradient-text`}>
                {stat.value}
              </div>
              <div className={`text-sm font-medium ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
