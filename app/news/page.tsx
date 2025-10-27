import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { Section } from '@/components/Section';
import { Card } from '@/components/Card';
import { news } from '@/content/news';

export default function NewsPage() {
  return (
    <>
      <NavBar />
      <main>
        <section className="container-responsive py-16">
          <h1 className="text-3xl font-semibold text-white">News</h1>
          <p className="mt-2 text-zinc-400 max-w-2xl">Updates from AstraSpace across launch, R&D, and partnerships.</p>
        </section>
        <Section title="Highlights" subtitle="Recent announcements and research notes.">
          {news.map((n) => (
            <Card key={n.title} title={n.title} description={n.description} eyebrow={n.eyebrow} href={n.href} />
          ))}
        </Section>
      </main>
      <Footer />
    </>
  );
}
