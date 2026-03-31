'use client';

import { useApp } from './providers';

export function LiveTicker() {
  const { data } = useApp();
  const items = data.activities.slice(0, 8);

  return (
    <div className="overflow-hidden rounded-full border border-line bg-soft px-4 py-3">
      <div className="flex min-w-max animate-[ticker_26s_linear_infinite] gap-8 text-sm font-medium text-neutral-700">
        {[...items, ...items].map((item, index) => (
          <div key={`${item.id}-${index}`} className="whitespace-nowrap">
            <span className="mr-2 text-accent">●</span>
            {item.text}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
