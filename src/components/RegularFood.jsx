import { regularFood } from '../data/regularFood.js';

export default function RegularFood() {
  return (
    <section className="container-x pt-20 md:pt-28">
      <h2 className="font-display text-4xl font-bold tracking-tightest text-brand-ink md:text-5xl">
        Our Regular food
      </h2>

      <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
        {regularFood.map((item) => (
          <article
            key={item.label}
            className="group overflow-hidden rounded-lg bg-white/70 shadow-card ring-1 ring-brand-ink/5 transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="bg-brand-red px-4 py-2.5 text-center">
              <span className="font-display text-sm font-semibold uppercase tracking-wide text-white">
                {item.label}
              </span>
            </div>
            <div className="aspect-square overflow-hidden">
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
