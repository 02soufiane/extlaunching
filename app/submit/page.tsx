'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/components/providers';

export default function SubmitPage() {
  const { data, addExtension } = useApp();
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    description: '',
    tagline: '',
    storeLink: '',
    websiteUrl: '',
    iconUrl: '',
    browserType: 'Chrome',
    category: data.categories[0],
    launchDate: new Date().toISOString().slice(0, 10)
  });
  const [done, setDone] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    addExtension({
      ...form,
      launchDate: new Date(form.launchDate).toISOString(),
      browserType: form.browserType as 'Chrome' | 'Firefox' | 'Both'
    });
    setDone(true);
    setTimeout(() => router.push('/dashboard'), 800);
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="rounded-[32px] border border-line bg-white p-8 shadow-soft">
        <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Submit extension</div>
        <h1 className="mt-2 text-4xl font-extrabold">Request a launch slot</h1>
        <p className="mt-3 text-neutral-600">
          In this local test version, makers submit products and the admin decides whether to approve or reject them.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            ['name', 'Extension name'],
            ['tagline', 'Tagline'],
            ['storeLink', 'Chrome Web Store / Firefox Add-ons link'],
            ['websiteUrl', 'Website URL'],
            ['iconUrl', 'Icon URL']
          ].map(([key, label]) => (
            <label key={key} className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
              {label}
              <input
                required
                value={form[key as keyof typeof form] as string}
                onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                className="h-12 rounded-2xl border border-line px-4 outline-none focus:border-accent"
              />
            </label>
          ))}

          <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
            Browser type
            <select
              value={form.browserType}
              onChange={(event) => setForm((current) => ({ ...current, browserType: event.target.value }))}
              className="h-12 rounded-2xl border border-line px-4 outline-none focus:border-accent"
            >
              <option>Chrome</option>
              <option>Firefox</option>
              <option>Both</option>
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
            Category
            <select
              value={form.category}
              onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
              className="h-12 rounded-2xl border border-line px-4 outline-none focus:border-accent"
            >
              {data.categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700 md:col-span-2">
            Description
            <textarea
              required
              rows={5}
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              className="rounded-2xl border border-line px-4 py-3 outline-none focus:border-accent"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
            Launch date
            <input
              type="date"
              required
              value={form.launchDate}
              onChange={(event) => setForm((current) => ({ ...current, launchDate: event.target.value }))}
              className="h-12 rounded-2xl border border-line px-4 outline-none focus:border-accent"
            />
          </label>

          <div className="flex items-end">
            <button className="h-12 rounded-full bg-accent px-6 font-bold text-white">Submit for review</button>
          </div>
        </form>

        {done ? <p className="mt-5 text-sm font-medium text-green-600">Submitted. Check the dashboard or admin panel.</p> : null}
      </div>
    </div>
  );
}
