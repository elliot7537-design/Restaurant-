import { Award, Sparkles, BadgeCheck, Leaf } from 'lucide-react';

const pillars = [
  {
    icon: Award,
    title: 'Excellence',
    copy: 'Unforgettable culinary experience.',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    copy: 'Dynamic, fresh, exciting flavors.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality',
    copy: 'Source to plate culinary delights.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    copy: 'Eco-friendly dining practices.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="relative mt-20 overflow-hidden bg-brand-dark text-brand-cream md:mt-28">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/85 to-brand-dark" aria-hidden />

      <div className="container-x relative py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold md:text-5xl">Why choose us?</h2>
          <p className="mt-3 text-sm text-brand-cream/70">
            We stand out because you get the best-quality food from us and we deliver fast.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-4">
          {pillars.map(({ icon: Icon, title, copy }, i) => (
            <div
              key={title}
              className={`flex flex-col items-center px-6 text-center ${
                i !== 0 ? 'md:border-l md:border-white/10' : ''
              }`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-brand-cream/70">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
