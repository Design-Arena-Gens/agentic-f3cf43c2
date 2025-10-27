import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/missions', label: 'Missions' },
  { href: '/news', label: 'News' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 backdrop-blur bg-black/40">
      <div className="container-responsive flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-brand-500 animate-pulse"></span>
          <span className="text-white font-semibold tracking-wide">AstraSpace</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <button className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white">Menu</button>
        </div>
      </div>
    </header>
  );
}
