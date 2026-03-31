'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { ExtensionItem } from '@/lib/types';
import { useApp } from './providers';
import { UpvoteButton } from './upvote-button';
import { formatDate } from '@/lib/utils';

export function ExtensionCard({ extension }: { extension: ExtensionItem }) {
  const { data } = useApp();
  const maker = data.users.find((user) => user.id === extension.userId);

  return (
    <article className="rounded-[28px] border border-line bg-white p-5 shadow-soft transition hover:-translate-y-0.5">
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-soft">
          <Image src={extension.iconUrl} alt={extension.name} fill className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/extensions/${extension.id}`} className="text-lg font-extrabold hover:text-accent">
              {extension.name}
            </Link>
            <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-accent">{extension.browserType}</span>
            <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-neutral-600">{extension.category}</span>
          </div>
          <p className="mt-2 text-sm font-medium text-neutral-800">{extension.tagline}</p>
          <p className="mt-2 line-clamp-2 text-sm text-neutral-500">{extension.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
            <span>By {maker?.name ?? 'Unknown maker'}</span>
            <span>Launch {formatDate(extension.launchDate)}</span>
            <a href={extension.storeLink} target="_blank" className="inline-flex items-center gap-1 font-medium text-accent">
              Open store
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
        <UpvoteButton extensionId={extension.id} />
      </div>
    </article>
  );
}
