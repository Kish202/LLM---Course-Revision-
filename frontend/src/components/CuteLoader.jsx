import { useEffect, useState } from 'react';

const MESSAGES = [
  'Waking up your study buddy',
  'Dusting off the coursebooks',
  'Sharpening the pencils',
  'Brewing some brain juice',
  'Almost there',
];

const CuteLoader = ({ fullScreen = false }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setMessageIndex((i) => (i + 1) % MESSAGES.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`flex flex-col items-center justify-center gap-6 ${
        fullScreen ? 'h-screen bg-gradient-to-b from-sky-50 to-indigo-50' : 'py-16'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="relative w-56 h-56">
        <span className="cute-sparkle absolute top-4 left-4 text-yellow-400 text-3xl">✦</span>
        <span className="cute-sparkle absolute top-10 right-3 text-pink-400 text-2xl" style={{ animationDelay: '0.6s' }}>✦</span>
        <span className="cute-sparkle absolute bottom-16 left-1 text-sky-400 text-xl" style={{ animationDelay: '1.2s' }}>✦</span>

        <svg viewBox="0 0 120 120" className="cute-bounce absolute inset-0 m-auto w-40 h-40">
          {/* Back cover */}
          <rect x="18" y="22" width="84" height="70" rx="10" fill="#4f46e5" />
          {/* Pages */}
          <rect x="24" y="26" width="72" height="62" rx="6" fill="#ffffff" />
          <g className="cute-page">
            <rect x="60" y="26" width="36" height="62" rx="6" fill="#eef2ff" />
          </g>
          {/* Front cover */}
          <rect x="18" y="30" width="84" height="66" rx="10" fill="#6366f1" />
          <rect x="18" y="30" width="10" height="66" rx="5" fill="#4338ca" />

          {/* Face */}
          <g className="cute-blink">
            <ellipse cx="50" cy="58" rx="5" ry="6" fill="#1e1b4b" />
            <ellipse cx="76" cy="58" rx="5" ry="6" fill="#1e1b4b" />
            <circle cx="52" cy="56" r="1.8" fill="#ffffff" />
            <circle cx="78" cy="56" r="1.8" fill="#ffffff" />
          </g>
          <ellipse cx="42" cy="70" rx="5" ry="3" fill="#f9a8d4" opacity="0.8" />
          <ellipse cx="84" cy="70" rx="5" ry="3" fill="#f9a8d4" opacity="0.8" />
          <path d="M57 69 Q63 75 69 69" stroke="#1e1b4b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>

        <div className="cute-shadow absolute bottom-2 left-1/2 w-28 h-4 rounded-full bg-indigo-900/15" />
      </div>

      <p className="text-slate-600 font-semibold text-lg">
        {MESSAGES[messageIndex]}
        <span className="cute-dots" />
      </p>
    </div>
  );
};

export default CuteLoader;
