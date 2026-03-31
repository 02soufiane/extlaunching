'use client';

import { CheckCircle2, XCircle } from 'lucide-react';
import { useApp } from '@/components/providers';
import { formatShortDateTime } from '@/lib/utils';

export default function AdminPage() {
  const { data, currentUser, changeStatus } = useApp();
  const pending = data.extensions.filter((extension) => extension.status === 'pending');
  const reviewed = data.extensions.filter((extension) => extension.status !== 'pending');
  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Admin dashboard</div>
        <h1 className="mt-2 text-4xl font-extrabold">Approve or reject launch requests</h1>
        <p className="mt-3 text-neutral-600">
          Switch to the Admin user in the top right to test approvals. No real auth is used in this demo.
        </p>
      </div>

      {!isAdmin ? (
        <div className="rounded-[28px] border border-line bg-white p-6 text-neutral-700 shadow-soft">
          You are currently viewing as a maker. Change the user switcher to <strong>Admin</strong> to review submissions.
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
          <div className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-accent">Pending requests</div>
          <div className="space-y-4">
            {pending.length ? pending.map((extension) => (
              <div key={extension.id} className="rounded-[24px] bg-soft p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-extrabold">{extension.name}</h2>
                    <p className="mt-1 font-medium text-neutral-700">{extension.tagline}</p>
                    <p className="mt-2 text-sm text-neutral-500">{extension.description}</p>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-neutral-500">
                      <span>{extension.browserType}</span>
                      <span>{extension.category}</span>
                      <span>Launch {formatShortDateTime(extension.launchDate)}</span>
                    </div>
                  </div>
                  {isAdmin ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => changeStatus(extension.id, 'approved')}
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-white"
                      >
                        <CheckCircle2 size={16} />
                        Approve
                      </button>
                      <button
                        onClick={() => changeStatus(extension.id, 'rejected')}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-bold text-neutral-700"
                      >
                        <XCircle size={16} />
                        Reject
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            )) : <p className="text-neutral-500">No pending items right now.</p>}
          </div>
        </div>

        <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
          <div className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-accent">Recently reviewed</div>
          <div className="space-y-4">
            {reviewed.slice(0, 8).map((extension) => (
              <div key={extension.id} className="rounded-2xl bg-soft p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold">{extension.name}</div>
                    <div className="text-sm text-neutral-500">{extension.category}</div>
                  </div>
                  <div className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${extension.status === 'approved' ? 'bg-green-100 text-green-700' : extension.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {extension.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
