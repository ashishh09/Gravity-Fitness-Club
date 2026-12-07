import { MapPin, Phone, Globe, MessageCircle } from 'lucide-react';
import { CLUB_INFO } from '../data/gymData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Training', href: '#training' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const whatsappUrl = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Gravity Fitness Club, I would like to enquire about membership.'
  )}`;

  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <a
                href="#home"
                className="font-display text-2xl font-extrabold tracking-wider uppercase text-white inline-block"
              >
                GRAVITY <span className="text-[#FF5A1F]">FITNESS CLUB</span>
              </a>
              <p className="text-xs text-[#FF5A1F] font-medium mt-1">{CLUB_INFO.marathiName}</p>
            </div>
            <p className="text-sm text-[#BDBDBD] leading-relaxed max-w-sm">
              Strength training, free weights, cardio conditioning, and functional fitness in
              Bibwewadi, Pune. {CLUB_INFO.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#BDBDBD]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#FF5A1F] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-5 space-y-3 text-sm text-[#BDBDBD]">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Club Details
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-1" aria-hidden="true" />
              <p className="leading-relaxed">{CLUB_INFO.address}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#FF5A1F] shrink-0" aria-hidden="true" />
              <a
                href={CLUB_INFO.phoneHref}
                className="text-white hover:text-[#FF5A1F] transition-colors tabular-nums"
              >
                {CLUB_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#FF5A1F] shrink-0" aria-hidden="true" />
              <span>{CLUB_INFO.website}</span>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FF5A1F] hover:text-[#FF733F] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={CLUB_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#FF5A1F] transition-colors"
              >
                Google Maps Profile
              </a>
            </div>
            <p className="text-xs text-[#BDBDBD]/70 pt-1">
              Official social media handles can be linked here once verified by club management.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#BDBDBD]">
          <p>
            © {new Date().getFullYear()} Gravity Fitness Club ({CLUB_INFO.marathiName}), Bibwewadi,
            Pune.
          </p>
          <p>{CLUB_INFO.closingTime} · {CLUB_INFO.hoursNote}</p>
        </div>
      </div>
    </footer>
  );
}
