import { ReactNode } from 'react';

export function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section className="container-responsive py-16">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-white">{title}</h2>
        {subtitle && <p className="mt-2 text-zinc-400 max-w-2xl">{subtitle}</p>}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
    </section>
  );
}
