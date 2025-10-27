import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { Card } from '@/components/Card';

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Section
          title="Featured Missions"
          subtitle="A glimpse into our current explorations across cislunar space and beyond."
        >
          <Card title="Lunar Gateway" description="Building a permanent outpost orbiting the Moon to support sustained exploration." href="/missions#lunar-gateway" eyebrow="Cislunar" />
          <Card title="Europa Probe" description="Peering beneath the icy crust to search for habitable oceans." href="/missions#europa" eyebrow="Outer Planets" />
          <Card title="Solar Sentinel" description="Tracking solar storms to protect Earth and deep-space assets." href="/missions#solar-sentinel" eyebrow="Heliophysics" />
        </Section>
        <Section
          title="Latest News"
          subtitle="Announcements, research highlights, and mission updates from AstraSpace."
        >
          <Card title="Astra IX Launch Confirmed" description="Our heavy-lift vehicle readies for a Q4 launch from LC-39." href="/news#astra-ix" />
          <Card title="Cryogenic Engine Breakthrough" description="New turbine design boosts efficiency by 7% in hot-fire tests." href="/news#cryogenic" />
          <Card title="CubeSat Constellation" description="University partners join our low-cost Earth observation network." href="/news#cubesat" />
        </Section>
        <Section
          title="Our Focus"
          subtitle="We combine science, engineering, and international collaboration to unlock the cosmos."
        >
          <Card title="Human Exploration" description="Lunar surface campaigns and Mars transit architecture." />
          <Card title="Robotic Science" description="Planetary probes, telescopes, and smallsat swarms." />
          <Card title="Earth Systems" description="Climate monitoring and disaster response from orbit." />
        </Section>
      </main>
      <Footer />
    </>
  );
}
