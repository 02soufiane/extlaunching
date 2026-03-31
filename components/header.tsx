'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Rocket, ShieldCheck } from 'lucide-react';
import { useApp } from './providers';

const links = [
  { href: '/', label: 'Home' },
  { href: '/submit', label: 'Submit' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/admin', label: 'Admin' }
];

export function Header() {
  const pathname = usePathname();
  const { currentUser, data, switchUser, resetDemo } = useApp();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-3 font-extrabold tracking-tight">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-white shadow-soft">
            <Rocket size={20} />
          </div>
          <div>
            <div className="text-lg">ExtLaunch</div>
            <div className="text-xs font-medium text-neutral-500">Launchpad for browser extensions</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${pathname === link.href ? 'bg-soft text-accent' : 'text-neutral-600 hover:bg-neutral-100'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <select
            value={currentUser.id}
            onChange={(event) => switchUser(event.target.value)}
            className="rounded-full border border-line bg-white px-4 py-2 text-sm outline-none"
          >
            {data.users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} {user.role === 'admin' ? '(Admin)' : ''}
              </option>
            ))}
          </select>
          <button
            onClick={resetDemo}
            className="hidden rounded-full border border-line px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 md:inline-flex"
          >
            Reset demo
          </button>
          <div className="hidden items-center gap-2 rounded-full bg-soft px-4 py-2 text-sm font-medium text-accent md:flex">
            <ShieldCheck size={16} />
            Local-only mode
          </div>
        </div>
      </div>
    </header>
  );
}
