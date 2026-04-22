import { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';

const thumb =
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&auto=format&fit=crop';
const youtubeId = 'N3AkSS5hXMA'; // generic food / cooking clip

export default function Experience() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <section className="container-x pt-20 md:pt-28">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
        <p className="md:col-span-5 font-display text-2xl leading-snug text-brand-ink md:text-3xl">
          Experience the art of dining through flavors that tell a story — watch how every dish is crafted with passion, freshness, and love for food.
        </p>

        <div className="md:col-span-7">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Play experience video"
            className="group relative block w-full overflow-hidden rounded-xl shadow-card"
          >
            <img
              src={thumb}
              alt="Chef plating a dish"
              className="h-[260px] w-full object-cover transition duration-500 group-hover:scale-[1.02] md:h-[400px]"
              loading="lazy"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-brand-ink/40 to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-maroon shadow-card transition group-hover:scale-110 md:h-20 md:w-20">
              <Play size={26} className="translate-x-[2px]" fill="currentColor" />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-ink/80 p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-black shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-brand-ink hover:bg-white"
            >
              <X size={18} />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title="Flavor Haven experience"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
