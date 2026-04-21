import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#menu', label: 'Menu' },
  { href: '#reservation', label: 'Reservation' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="container-x pt-6 md:pt-10">
      <div className="flex items-start justify-between gap-6">
        <a href="#top" className="font-display leading-none tracking-tightest text-brand-maroon">
          <span className="block text-[11vw] font-bold md:text-[108px]">Flavor Haven</span>
        </a>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="mt-3 rounded-md border border-brand-ink/10 bg-white/60 p-2 text-brand-ink md:hidden"
        >
          <Menu size={20} />
        </button>
      </div>

      <div className="mt-3 hidden items-center justify-between md:flex">
        <nav className="flex items-center gap-8 text-sm text-brand-ink">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition hover:text-brand-maroon"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-8 text-sm text-brand-ink">
          <span className="flex items-center gap-2">
            <span className="font-semibold text-brand-maroon">En</span>
            <span className="text-brand-muted">/</span>
            <span className="text-brand-muted">No</span>
          </span>
          <a href="tel:+16254231061" className="tracking-wide hover:text-brand-maroon">
            +1 625 423 - 1061
          </a>
        </div>
      </div>
      <span className="hairline mt-4 hidden md:block" />

      {/* Mobile drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-brand-ink/50 md:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-72 bg-brand-cream p-6 shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold text-brand-maroon">
                Flavor Haven
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="rounded-md p-2 text-brand-ink"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-5 text-base">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-brand-ink hover:text-brand-maroon"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mt-10 space-y-2 text-sm text-brand-muted">
              <div>En / No</div>
              <a href="tel:+16254231061" className="block text-brand-ink">
                +1 625 423 - 1061
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
