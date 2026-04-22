import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { categories } from '../data/recipes.js';

export default function Recipes() {
  const [activeId, setActiveId] = useState(categories[0].id);
  const [query, setQuery] = useState('');

  const active = useMemo(
    () => categories.find((c) => c.id === activeId) ?? categories[0],
    [activeId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return active.items;
    return active.items.filter(
      (i) => i.name.toLowerCase().includes(q) || i.note.toLowerCase().includes(q)
    );
  }, [active, query]);

  return (
    <section id="menu" className="container-x pt-20 md:pt-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-5xl font-bold tracking-tightest text-brand-ink md:text-6xl">
          Recipes
        </h2>
        <label className="flex w-full items-center gap-2 rounded-full border border-brand-ink/15 bg-white/80 px-4 py-2 md:w-80">
          <Search size={16} className="text-brand-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Recipe & More..."
            className="w-full bg-transparent text-sm focus:outline-none"
            aria-label="Search recipes"
          />
        </label>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
        <aside className="md:col-span-3">
          <ul className="space-y-4">
            {categories.map((c) => {
              const isActive = c.id === activeId;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(c.id)}
                    className={`group flex w-full flex-col text-left transition ${
                      isActive ? 'text-brand-ink' : 'text-brand-muted hover:text-brand-ink'
                    }`}
                  >
                    <span className="text-2xl font-display font-semibold md:text-3xl">
                      {c.label}
                    </span>
                    <span
                      className={`mt-2 block h-px w-10 transition ${
                        isActive ? 'bg-brand-maroon' : 'bg-brand-ink/20 group-hover:bg-brand-ink/40'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="md:col-span-9">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-8">
              <img
                src={active.mosaic[0]}
                alt={`${active.label} dish`}
                className="h-[280px] w-full rounded-xl object-cover shadow-card md:h-[380px]"
                loading="lazy"
              />
            </div>
            <div className="col-span-6 md:col-span-4">
              <img
                src={active.mosaic[1]}
                alt={`${active.label} detail`}
                className="h-[140px] w-full rounded-xl object-cover shadow-card md:h-[182px]"
                loading="lazy"
              />
            </div>
            <div className="col-span-6 md:col-span-4">
              <img
                src={active.mosaic[2]}
                alt={`${active.label} plating`}
                className="mt-0 h-[140px] w-full rounded-xl object-cover shadow-card md:-mt-2 md:h-[182px]"
                loading="lazy"
              />
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-brand-muted">
            {active.blurb}
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
            {filtered.map((item) => (
              <li
                key={item.name}
                className="flex items-baseline justify-between border-b border-dashed border-brand-ink/20 pb-2"
              >
                <div>
                  <p className="font-display text-lg font-semibold text-brand-ink">
                    {item.name}
                  </p>
                  <p className="text-xs text-brand-muted">{item.note}</p>
                </div>
                <span className="font-display text-lg font-semibold text-brand-maroon">
                  {item.price}
                </span>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="text-sm text-brand-muted">No recipes match "{query}".</li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
