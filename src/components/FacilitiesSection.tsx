import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Info } from 'lucide-react';
import { FACILITIES, FacilityItem } from '../data/gymData';
import { SafeImage } from './SafeImage';

type FilterCategory = 'all' | FacilityItem['category'];

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Facilities' },
  { id: 'strength', label: 'Strength & Weights' },
  { id: 'cardio', label: 'Cardio & Functional' },
  { id: 'group', label: 'Group & Studio' },
];

export function FacilitiesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

  const filteredFacilities =
    activeFilter === 'all'
      ? FACILITIES
      : FACILITIES.filter((item) => item.category === activeFilter);

  return (
    <section id="facilities" className="py-20 sm:py-28 bg-[#151515] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A1F] mb-3">
              Club Equipment &amp; Zones
            </p>
            <h2 className="font-display font-extrabold uppercase text-white text-4xl sm:text-5xl tracking-tight text-balance">
              TRAINING FACILITIES
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter gym facilities"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#080808] border border-white/10 rounded-sm self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF5A1F] ${
                    isActive
                      ? 'bg-[#FF5A1F] text-white'
                      : 'text-[#BDBDBD] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Owner Verification Transparency Notice */}
        <div className="mb-8 px-4 py-3 bg-[#080808] border border-white/10 rounded-sm flex items-start gap-3 text-xs sm:text-sm text-[#BDBDBD]">
          <Info className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Floor equipment photos reflect existing club areas. Group classes and specialized formats
            marked below should be verified with the club owner or front desk for active timings
            before final publishing.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredFacilities.map((facility, idx) => (
            <motion.article
              key={facility.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#080808] border border-white/10 hover:border-[#FF5A1F]/60 rounded-sm overflow-hidden flex flex-col transition-colors duration-200"
            >
              <div className="aspect-[4/3] overflow-hidden relative bg-[#151515]">
                <SafeImage
                  src={facility.image}
                  alt={facility.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-4 font-display text-2xl font-extrabold text-[#FF5A1F] tabular-nums">
                  {facility.number}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-sm text-[#BDBDBD] leading-relaxed">{facility.description}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-start gap-2 text-xs text-[#BDBDBD]">
                  {facility.confirmed ? (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Info
                      className="w-3.5 h-3.5 text-[#BDBDBD] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span className={facility.confirmed ? 'text-[#BDBDBD]' : 'text-amber-300/90'}>
                    {facility.verificationNote}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
