import { ArrowDown } from 'lucide-react';

const heroImage =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&auto=format&fit=crop';

export default function Hero() {
  return (
    <section id="top" className="container-x pt-10 md:pt-14">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
        <h1 className="col-span-1 font-sans text-[26px] font-semibold uppercase leading-[1.15] tracking-wide text-brand-ink md:col-span-7 md:text-[34px]">
          Every recipe is thoughtfully
          <br className="hidden md:block" /> prepared to highlight the
          <br className="hidden md:block" /> natural flavors, honoring
          <br className="hidden md:block" /> the rich culinary.
        </h1>

        <p className="col-span-1 text-sm leading-relaxed text-brand-muted md:col-span-4 md:pt-3">
          Our menu celebrates the authentic flavors and culinary traditions
          that bring people together, making every meal a memorable
          experience.
        </p>

        <div className="col-span-1 hidden md:col-span-1 md:flex md:justify-end">
          <a
            href="#menu"
            className="group flex flex-col items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-brand-muted"
          >
            <span className="[writing-mode:vertical-rl]">Menu</span>
            <span className="block h-14 w-px bg-brand-ink/30 transition group-hover:bg-brand-maroon" />
            <ArrowDown size={14} className="transition group-hover:text-brand-maroon" />
          </a>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden rounded-xl shadow-card">
        <img
          src={heroImage}
          alt="Flavor Haven dining room"
          className="h-[360px] w-full object-cover md:h-[520px]"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/20 via-transparent to-transparent" />
      </div>
    </section>
  );
}
