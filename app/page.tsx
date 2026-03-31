'use client';

import Link from 'next/link';
import { ArrowRight, Flame, Sparkles, Trophy } from 'lucide-react';
import { Countdown } from '@/components/countdown';
import { ExtensionCard } from '@/components/extension-card';
import { LiveTicker } from '@/components/live-ticker';
import { NewsletterForm } from '@/components/newsletter-form';
import { useApp } from '@/components/providers';
import { approvedExtensions, getUpvoteCount, sortByUpvotes, todayExtensions } from '@/lib/utils';

export default function HomePage() {
  const { data } = useApp();
  const approved = approvedExtensions(data);
  const today = sortByUpvotes(data, todayExtensions(data));
  const extensionOfTheDay = sortByUpvotes(data, approved)[0];
  const trending = sortByUpvotes(data, approved).slice(0, 4);
  const collections = data.collections;
  const topMakers = [...data.users]
    .filter((user) => user.role !== 'admin')
    .map((user) => ({
      ...user,
      totalUpvotes: data.extensions
        .filter((extension) => extension.userId === user.id)
        .reduce((sum, extension) => sum + getUpvoteCount(data, extension.id), 0)
    }))
    .sort((a, b) => b.totalUpvotes - a.totalUpvotes)
    .slice(0, 3);

  return (
    <div className="bg-[#fffdfa]">
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[1.6fr,1fr]">
        <div className="rounded-[32px] border border-line bg-white p-8 shadow-soft">
          <div className="inline-flex items-center gap-2 rounded-full bg-soft px-4 py-2 text-sm font-bold text-accent">
            <Sparkles size={16} />
            Launch browser extensions with Product Hunt energy
          </div>
          <h1 className="mt-5 max-w-3xl text-5xl font-extrabold tracking-tight text-neutral-900">
            Discover, submit, and spotlight the best Chrome and Firefox extensions.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-neutral-600">
            This demo runs fully on localStorage. Makers can submit products, users can upvote, and admin can approve or reject launches.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/submit" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-white">
              Submit extension
              <ArrowRight size={16} />
            </Link>
            <Link href="/admin" className="rounded-full border border-line px-6 py-3 font-bold text-neutral-700">
              Open admin review
            </Link>
          </div>
          <div className="mt-8">
            <LiveTicker />
          </div>
        </div>

        <Countdown />
      </section>

      {extensionOfTheDay ? (
        <section className="mx-auto max-w-7xl px-6 py-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-accent">
            <Flame size={16} />
            Extension of the day
          </div>
          <ExtensionCard extension={extensionOfTheDay} />
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Launching today</div>
            <h2 className="mt-1 text-3xl font-extrabold">Fresh launches ranked by upvotes</h2>
          </div>
          <Link href="/submit" className="text-sm font-bold text-accent">Submit yours</Link>
        </div>
        <div className="grid gap-4">
          {(today.length ? today : trending).map((extension) => (
            <ExtensionCard key={extension.id} extension={extension} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[1.4fr,1fr]">
        <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
          <div className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-accent">Curated collections</div>
          <div className="grid gap-4 md:grid-cols-2">
            {collections.map((collection) => (
              <div key={collection.id} className="rounded-[24px] bg-soft p-5">
                <h3 className="text-xl font-extrabold">{collection.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{collection.description}</p>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  {collection.extensionIds.length} extension{collection.extensionIds.length === 1 ? '' : 's'} inside
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-accent">
            <Trophy size={16} />
            Top makers
          </div>
          <div className="space-y-4">
            {topMakers.map((maker, index) => (
              <div key={maker.id} className="flex items-center justify-between rounded-2xl bg-soft px-4 py-4">
                <div>
                  <div className="text-sm text-neutral-500">#{index + 1}</div>
                  <div className="font-bold">{maker.name}</div>
                  <div className="text-sm text-neutral-500">{maker.bio}</div>
                </div>
                <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-accent">{maker.totalUpvotes} upvotes</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-accent">Trending this month</div>
        <div className="grid gap-4 md:grid-cols-2">
          {trending.map((extension) => (
            <ExtensionCard key={extension.id} extension={extension} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <NewsletterForm />
      </section>
    </div>
  );
}
