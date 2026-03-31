'use client';

import { useEffect, useMemo, useState } from 'react';
import { upcomingCountDownTarget } from '@/lib/utils';

function getDiffParts(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function Countdown() {
  const target = useMemo(() => upcomingCountDownTarget(), []);
  const [parts, setParts] = useState(getDiffParts(target));

  useEffect(() => {
    const timer = setInterval(() => setParts(getDiffParts(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
      <div className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-accent">Next batch</div>
      <h3 className="text-2xl font-extrabold">Next launch batch drops Monday</h3>
      <p className="mt-2 text-sm text-neutral-500">A live countdown that keeps makers and voters coming back.</p>
      <div className="mt-6 grid grid-cols-4 gap-3 text-center">
        {Object.entries(parts).map(([key, value]) => (
          <div key={key} className="rounded-3xl bg-soft p-4">
            <div className="text-2xl font-extrabold">{String(value).padStart(2, '0')}</div>
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">{key}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
