import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="mt-24 bg-brand-dark text-brand-cream">
      <div className="container-x py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-display text-4xl font-bold tracking-tightest text-brand-cream">
              Flavor Haven
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-cream/70">
              A seasonally-driven kitchen and dining room, serving modern comfort food made from
              the best produce our neighbors grow.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="rounded-full border border-white/20 p-2 transition hover:border-white/60 hover:text-brand-red"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold">Hours</h3>
            <ul className="mt-4 space-y-2 text-sm text-brand-cream/75">
              <li className="flex justify-between"><span>Mon – Thu</span><span>11am – 10pm</span></li>
              <li className="flex justify-between"><span>Fri – Sat</span><span>11am – 12am</span></li>
              <li className="flex justify-between"><span>Sun</span><span>10am – 9pm</span></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-semibold">Visit us</h3>
            <ul className="mt-4 space-y-3 text-sm text-brand-cream/75">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>214 Chestnut Lane, Portland, OR 97204</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0" />
                <a href="tel:+16254231061" className="hover:text-brand-cream">
                  +1 625 423 - 1061
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0" />
                <a href="mailto:hello@flavorhaven.com" className="hover:text-brand-cream">
                  hello@flavorhaven.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-brand-cream/60 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Flavor Haven. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-brand-cream">Privacy</a>
            <a href="#" className="hover:text-brand-cream">Terms</a>
            <a href="#" className="hover:text-brand-cream">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
