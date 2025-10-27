import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { Section } from '@/components/Section';
import { Card } from '@/components/Card';
import { missions } from '@/content/missions';

export default function MissionsPage() {
  const domains = [
    { key: 'Cislunar', title: 'Cislunar', subtitle: 'Sustained presence around the Moon.' },
    { key: 'Planetary', title: 'Planetary Science', subtitle: 'Robotic explorers unlocking our solar system.' },
    { key: 'Heliophysics', title: 'Heliophysics', subtitle: 'Understanding the Sun-Earth connection.' },
  ] as const;

  return (
    <>
      <NavBar />
      <main>
        <section className="container-responsive py-16">
          <h1 className="text-3xl font-semibold text-white">Missions</h1>
          <p className="mt-2 text-zinc-400 max-w-2xl">Our portfolio spans human spaceflight, planetary science, astrophysics, and heliophysics. Explore mission briefs below.</p>
        </section>

        {domains.map((d) => (
          <Section key={d.key} title={d.title} subtitle={d.subtitle}>
            {missions.filter((m) => m.domain === d.key).map((m) => (
              <Card key={m.title} title={m.title} description={m.description} eyebrow={m.eyebrow} href={m.href} />
            ))}
          </Section>
        ))}
      </main>
      <Footer />
    </>
  );
}
