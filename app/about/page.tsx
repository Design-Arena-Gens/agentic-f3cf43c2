import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  return (
    <>
      <NavBar />
      <main className="container-responsive py-16">
        <h1 className="text-3xl font-semibold text-white">About AstraSpace</h1>
        <p className="mt-4 max-w-3xl text-zinc-300">
          AstraSpace is a public space agency advancing scientific discovery and human exploration. Our teams span launch
          vehicles, spacecraft, robotics, Earth observation, and astrophysics. We partner globally to push the frontier of
          knowledge and develop technologies that benefit life on Earth.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">Vision</h2>
            <p className="mt-2 text-zinc-300">Sustainable presence in deep space and accessible space for all.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">Values</h2>
            <p className="mt-2 text-zinc-300">Safety, openness, scientific rigor, and international cooperation.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
