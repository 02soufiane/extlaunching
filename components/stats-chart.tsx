'use client';

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function StatsChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="h-72 rounded-[28px] border border-line bg-white p-4 shadow-soft">
      <div className="mb-4 px-2">
        <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Weekly trend</div>
        <h3 className="mt-1 text-xl font-extrabold">Views & traction snapshot</h3>
      </div>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="value" stroke="#f26522" fill="#fbd8c6" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
