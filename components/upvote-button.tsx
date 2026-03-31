'use client';

import { ArrowUp } from 'lucide-react';
import { useApp } from './providers';
import { getUpvoteCount, hasUpvoted } from '@/lib/utils';

export function UpvoteButton({ extensionId }: { extensionId: string }) {
  const { data, toggleUpvote } = useApp();
  const active = hasUpvoted(data, extensionId);
  const total = getUpvoteCount(data, extensionId);

  return (
    <button
      onClick={() => toggleUpvote(extensionId)}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${active ? 'border-accent bg-accent text-white' : 'border-line bg-white text-neutral-700 hover:border-accent hover:text-accent'}`}
    >
      <ArrowUp size={16} />
      {total}
    </button>
  );
}
