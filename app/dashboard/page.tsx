'use client';

import Link from 'next/link';
import { BarChart3, Eye, MousePointerClick, PlusCircle } from 'lucide-react';
import { StatsChart } from '@/components/stats-chart';
import { useApp } from '@/components/providers';
import { formatShortDateTime, getUpvoteCount } from '@/lib/utils';

export default function DashboardPage() {
  const { data, currentUser } = useApp();
  const myExtensions = data.extensions.filter((extension) => extension.userId === currentUser.id);
  const totalUpvotes = myExtensions.reduce((sum, extension) => sum + getUpvoteCount(data, extension.id), 0);
  const totalViews = myExtensions.reduce((sum, extension) => sum + extension.views, 0);
  const totalClicks = myExtensions.reduce((sum, extension) => sum + extension.installClicks, 0);
  const chartData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => ({
    name: day,
    value: Math.max(8, Math.round(totalViews / 7) + index * 3)
  }));

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Maker dashboard</div>
          <h1 className="mt-2 text-4xl font-extrabold">Welcome back, {currentUser.name}</h1>
          <p className="mt-2 text-neutral-600">Manage your submitted extensions and track basic engagement.</p>
        </div>
        <Link href="/submit" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-white">
          <PlusCircle size={18} />
          Submit new extension
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { icon: BarChart3, label: 'Upvotes', value: totalUpvotes },
          { icon: Eye, label: 'Page views', value: totalViews },
          { icon: MousePointerClick, label: 'Install clicks', value: totalClicks }
        ].map((item) => (
          <div key={item.label} className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-neutral-500">{item.label}</div>
                <div className="mt-2 text-4xl font-extrabold">{item.value}</div>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-soft text-accent">
                <item.icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <StatsChart data={chartData} />

        <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
          <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Activity feed</div>
          <div className="mt-4 space-y-4">
            {data.activities.slice(0, 6).map((activity) => (
              <div key={activity.id} className="rounded-2xl bg-soft p-4">
                <div className="font-medium text-neutral-800">{activity.text}</div>
                <div className="mt-1 text-xs text-neutral-500">{formatShortDateTime(activity.createdAt)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[28px] border border-line bg-white p-6 shadow-soft">
        <div className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-accent">My extensions</div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-neutral-500">
                <th className="pb-3">Name</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Launch date</th>
                <th className="pb-3">Upvotes</th>
                <th className="pb-3">Views</th>
                <th className="pb-3">Install clicks</th>
              </tr>
            </thead>
            <tbody>
              {myExtensions.map((extension) => (
                <tr key={extension.id} className="border-b border-line last:border-b-0">
                  <td className="py-4 font-medium">{extension.name}</td>
                  <td className="py-4 capitalize">{extension.status}</td>
                  <td className="py-4">{formatShortDateTime(extension.launchDate)}</td>
                  <td className="py-4">{getUpvoteCount(data, extension.id)}</td>
                  <td className="py-4">{extension.views}</td>
                  <td className="py-4">{extension.installClicks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
