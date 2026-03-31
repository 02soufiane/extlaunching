export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-10 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
        <p>Built for testing on Vercel with localStorage only.</p>
        <p>Next.js + App Router + Tailwind + local mock data.</p>
      </div>
    </footer>
  );
}
