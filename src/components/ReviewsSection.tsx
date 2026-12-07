import { Star, ExternalLink } from 'lucide-react';
import { CLUB_INFO } from '../data/gymData';

export function ReviewsSection() {
  const filledStars = 4;
  const totalStars = 5;

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-[#151515] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#080808] border border-white/10 rounded-sm p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A1F] mb-3">
              Google Member Rating
            </p>
            <h2 className="font-display font-extrabold uppercase text-white text-4xl sm:text-5xl tracking-tight text-balance mb-4">
              VERIFIED COMMUNITY FEEDBACK
            </h2>
            <p className="text-[#BDBDBD] text-base leading-relaxed">
              Gravity Fitness Club holds a{' '}
              <span className="text-white font-semibold tabular-nums">
                {CLUB_INFO.rating}/5 rating
              </span>{' '}
              across{' '}
              <span className="text-white font-semibold tabular-nums">
                {CLUB_INFO.reviewCount} reviews
              </span>{' '}
              on Google. Read unedited member experiences directly on Google Maps before visiting
              the club.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-6 shrink-0 lg:text-right border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-10">
            <div>
              <div className="flex items-baseline gap-2 lg:justify-end">
                <span className="font-display text-6xl font-extrabold text-white tabular-nums leading-none">
                  {CLUB_INFO.rating}
                </span>
                <span className="font-display text-2xl font-bold text-[#BDBDBD] tabular-nums">
                  / 5
                </span>
              </div>

              <div
                className="flex items-center gap-1.5 mt-2 lg:justify-end"
                aria-label="4.0 out of 5 stars"
              >
                {Array.from({ length: totalStars }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-5 h-5 ${
                      idx < filledStars
                        ? 'text-[#FF5A1F] fill-[#FF5A1F]'
                        : 'text-white/25 fill-transparent'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="text-xs text-[#BDBDBD] mt-2 tabular-nums">
                Based on {CLUB_INFO.reviewCount} Google Reviews
              </p>
            </div>

            <a
              href={CLUB_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#FF5A1F] hover:bg-[#FF733F] text-white font-display font-bold text-base tracking-wider uppercase rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              <span>READ ALL GOOGLE REVIEWS</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
