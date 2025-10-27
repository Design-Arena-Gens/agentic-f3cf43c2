import Link from 'next/link';

export function Card({ title, description, href, eyebrow }: { title: string; description: string; href?: string; eyebrow?: string }) {
  const inner = (
    <>
      {eyebrow && <p className="text-xs uppercase tracking-wider text-brand-300">{eyebrow}</p>}
      <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-zinc-300">{description}</p>
      {href && (
        <span className="mt-4 inline-flex items-center gap-1 text-sm text-brand-300">Read more
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className="group rounded-xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
        {inner}
      </Link>
    );
  }

  return (
    <div className="group rounded-xl border border-white/10 bg-white/5 p-6 transition">
      {inner}
    </div>
  );
}
