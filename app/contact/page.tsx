import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <>
      <NavBar />
      <main className="container-responsive py-16">
        <h1 className="text-3xl font-semibold text-white">Contact</h1>
        <p className="mt-2 max-w-2xl text-zinc-300">For media, partnerships, and research inquiries.</p>

        <form className="mt-8 grid gap-4 max-w-xl">
          <div>
            <label className="block text-sm text-zinc-300">Name</label>
            <input className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="Ada Lovelace" />
          </div>
          <div>
            <label className="block text-sm text-zinc-300">Email</label>
            <input type="email" className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="ada@astraspace.gov" />
          </div>
          <div>
            <label className="block text-sm text-zinc-300">Message</label>
            <textarea rows={5} className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="Hello AstraSpace..." />
          </div>
          <button className="rounded-md bg-white text-black px-5 py-2.5 text-sm font-semibold hover:bg-zinc-100 w-fit">Send</button>
          <p className="text-xs text-zinc-500">This is a demo form. For official inquiries, email <Link href="mailto:contact@astraspace.gov" className="text-brand-300">contact@astraspace.gov</Link>.</p>
        </form>
      </main>
      <Footer />
    </>
  );
}
