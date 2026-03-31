'use client';

import Image from 'next/image';
import { useParams } from 'next/navigation';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useApp } from '@/components/providers';
import { UpvoteButton } from '@/components/upvote-button';
import { formatDate } from '@/lib/utils';

export default function ExtensionDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? '';
  const { data, addComment, trackInstall, trackView } = useApp();
  const [comment, setComment] = useState('');

  const extension = useMemo(() => data.extensions.find((item) => item.id === id), [data.extensions, id]);
  const comments = data.comments.filter((item) => item.extensionId === id);
  const maker = data.users.find((user) => user.id === extension?.userId);

  useEffect(() => {
    if (id) trackView(id);
  }, [id, trackView]);

  if (!extension) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20">
        <div className="rounded-[28px] border border-line bg-white p-8 text-center shadow-soft">
          <h1 className="text-3xl font-extrabold">Extension not found</h1>
          <p className="mt-3 text-neutral-600">This item may not exist in the current local demo data.</p>
        </div>
      </div>
    );
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!comment.trim()) return;
    addComment(id, comment.trim());
    setComment('');
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="rounded-[32px] border border-line bg-white p-8 shadow-soft">
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <div className="relative h-24 w-24 overflow-hidden rounded-[28px] bg-soft">
            <Image src={extension.iconUrl} alt={extension.name} fill className="object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-4xl font-extrabold">{extension.name}</h1>
              <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-accent">{extension.browserType}</span>
              <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-neutral-600">{extension.category}</span>
            </div>
            <p className="mt-3 text-lg font-medium text-neutral-800">{extension.tagline}</p>
            <p className="mt-3 max-w-3xl text-neutral-600">{extension.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-neutral-500">
              <span>By {maker?.name ?? 'Unknown maker'}</span>
              <span>Launch {formatDate(extension.launchDate)}</span>
              <span>{extension.views} views</span>
              <span>{extension.installClicks} install clicks</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <UpvoteButton extensionId={extension.id} />
              <a
                href={extension.storeLink}
                target="_blank"
                onClick={() => trackInstall(extension.id)}
                className="rounded-full bg-accent px-6 py-3 font-bold text-white"
              >
                Try extension
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
          <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Discussion</div>
          <form onSubmit={onSubmit} className="mt-4">
            <textarea
              rows={4}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Leave a comment"
              className="w-full rounded-2xl border border-line px-4 py-3 outline-none focus:border-accent"
            />
            <button className="mt-3 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white">Post comment</button>
          </form>
          <div className="mt-5 space-y-4">
            {comments.map((item) => {
              const user = data.users.find((profile) => profile.id === item.userId);
              return (
                <div key={item.id} className="rounded-2xl bg-soft p-4">
                  <div className="font-bold">{user?.name ?? 'User'}</div>
                  <div className="mt-1 text-sm text-neutral-600">{item.content}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
          <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Maker profile</div>
          <h3 className="mt-3 text-xl font-extrabold">{maker?.name ?? 'Unknown maker'}</h3>
          <p className="mt-2 text-sm text-neutral-600">{maker?.bio}</p>
          <a href={extension.websiteUrl} target="_blank" className="mt-5 inline-flex rounded-full border border-line px-4 py-2 text-sm font-bold text-neutral-700">
            Visit website
          </a>
        </div>
      </div>
    </div>
  );
}
