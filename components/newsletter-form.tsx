'use client';

import { FormEvent, useState } from 'react';
import { useApp } from './providers';

export function NewsletterForm() {
  const { joinNewsletter } = useApp();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    joinNewsletter(email.trim());
    setEmail('');
    setDone(true);
  };

  return (
    <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft">
      <div className="text-sm font-bold uppercase tracking-[0.25em] text-accent">Newsletter</div>
      <h3 className="mt-2 text-2xl font-extrabold">Top extensions in your inbox every Monday</h3>
      <p className="mt-2 text-sm text-neutral-500">This demo stores emails in localStorage only for testing.</p>
      <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3 md:flex-row">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          className="h-12 flex-1 rounded-full border border-line px-5 outline-none focus:border-accent"
        />
        <button className="h-12 rounded-full bg-accent px-6 font-bold text-white">Join newsletter</button>
      </form>
      {done ? <p className="mt-3 text-sm font-medium text-green-600">Saved in local demo storage.</p> : null}
    </div>
  );
}
