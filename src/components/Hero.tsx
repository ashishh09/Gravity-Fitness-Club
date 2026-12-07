import { motion } from 'motion/react';
import { ArrowRight, MapPin, Phone, Star, Clock } from 'lucide-react';
import { CLUB_IMAGES, CLUB_INFO } from '../data/gymData';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-20 bg-[#080808] overflow-hidden"
    >
      {/* Background Photography with Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={CLUB_IMAGES.heroRig}
          alt="Athletic training rig, heavy punching bag, and turf zone inside Gravity Fitness Club"
          loading="eager"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/75"
        />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Quiet Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#BDBDBD] mb-5">
            <span className="font-semibold text-white">{CLUB_INFO.marathiName}</span>
            <span aria-hidden="true" className="text-[#FF5A1F]">
              ·
            </span>
            <span>Bibwewadi, Pune</span>
            <span aria-hidden="true" className="text-[#FF5A1F]">
              ·
            </span>
            <span className="tracking-wider uppercase text-xs font-semibold text-[#FF5A1F]">
              {CLUB_INFO.tagline}
            </span>
          </div>

          <h1 className="font-display font-extrabold uppercase tracking-tight text-white text-balance leading-[0.96] text-[clamp(2.75rem,6vw,5rem)] mb-6">
            YOUR FITNESS. <br className="hidden sm:inline" />
            YOUR STRENGTH. <span className="text-[#FF5A1F]">YOUR GRAVITY.</span>
          </h1>

          <p className="text-base sm:text-xl text-[#BDBDBD] max-w-2xl leading-relaxed mb-9">
            Transform your body, strengthen your mind and become the strongest version of yourself.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#FF5A1F] hover:bg-[#FF733F] text-white font-display font-bold text-lg tracking-wider uppercase rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              <span>JOIN THE GYM</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>

            <a
              href="#facilities"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#151515]/90 hover:bg-[#151515] border border-white/25 hover:border-[#FF5A1F] text-white font-display font-bold text-lg tracking-wider uppercase rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF5A1F] focus-visible:outline-offset-2"
            >
              EXPLORE FACILITIES
            </a>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Key Facts Bar Below Hero */}
      <div className="relative z-10 border-t border-white/10 bg-[#080808]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="py-5 sm:pr-6 flex items-start gap-3">
            <Star className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5 fill-[#FF5A1F]" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-xl tracking-wide text-white tabular-nums">
                {CLUB_INFO.rating} / 5 RATING
              </p>
              <p className="text-xs text-[#BDBDBD] tabular-nums">
                {CLUB_INFO.reviewCount} Google Reviews
              </p>
            </div>
          </div>

          <div className="py-5 sm:px-6 flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-xl tracking-wide text-white">
                OPEN TILL 11 PM
              </p>
              <p className="text-xs text-[#BDBDBD]">{CLUB_INFO.hoursNote}</p>
            </div>
          </div>

          <div className="py-5 sm:px-6 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-xl tracking-wide text-white">
                BIBWEWADI, PUNE
              </p>
              <p className="text-xs text-[#BDBDBD]">Near Lake Town, Chintamani Nagar</p>
            </div>
          </div>

          <div className="py-5 sm:pl-6 flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <a
                href={CLUB_INFO.phoneHref}
                className="font-display font-bold text-xl tracking-wide text-white hover:text-[#FF5A1F] transition-colors tabular-nums block"
              >
                {CLUB_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#BDBDBD]">Call for membership details</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
