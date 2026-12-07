import { motion } from 'motion/react';
import { CLUB_IMAGES, CLUB_INFO } from '../data/gymData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#080808] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A1F] mb-3">
                About {CLUB_INFO.name} · {CLUB_INFO.marathiName}
              </p>
              <h2 className="font-display font-extrabold uppercase text-white text-4xl sm:text-5xl tracking-tight text-balance leading-[1.02] mb-6">
                MORE THAN JUST A GYM
              </h2>

              <div className="space-y-4 text-[#BDBDBD] text-base leading-relaxed">
                <p>
                  Located in the heart of Bibwewadi near Lake Town and Chintamani Nagar,{' '}
                  <strong className="text-white font-semibold">Gravity Fitness Club</strong> is
                  built as a dedicated strength and conditioning space for Pune residents who take
                  their daily training seriously.
                </p>
                <p>
                  Whether your session centers on progressive barbell and dumbbell strength,
                  machine-guided resistance work, cardiovascular endurance, or high-energy
                  functional conditioning, our floor is laid out to keep you focused and moving.
                </p>
                <p>
                  We believe consistency thrives in the right environment—an encouraging local
                  fitness community where beginners learning proper fundamentals and seasoned lifters
                  pushing heavy plates share the same standard of effort.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white uppercase">
                  STRENGTH
                </p>
                <p className="text-xs text-[#BDBDBD] mt-1">Free weights &amp; selectorized gear</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white uppercase">
                  CONDITIONING
                </p>
                <p className="text-xs text-[#BDBDBD] mt-1">Cardio line &amp; functional rig</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#FF5A1F] uppercase">
                  COMMUNITY
                </p>
                <p className="text-xs text-[#BDBDBD] mt-1">Bibwewadi local training hub</p>
              </div>
            </div>
          </motion.div>

          {/* Balanced Dual-Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="relative rounded-sm overflow-hidden border border-white/10 bg-[#151515] min-h-[320px] lg:h-full">
              <SafeImage
                src={CLUB_IMAGES.gravityPlate}
                alt="Gravity 20KG Olympic bumper plate and active gym training floor"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#080808]/95 via-[#080808]/60 to-transparent">
                <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  Iron &amp; Conditioning Floor
                </p>
                <p className="text-xs text-[#BDBDBD]">Olympic plates, rigs &amp; cardio</p>
              </div>
            </div>

            <div className="relative rounded-sm overflow-hidden border border-white/10 bg-[#151515] min-h-[320px] lg:h-full">
              <SafeImage
                src={CLUB_IMAGES.receptionDesk}
                alt="Gravity Fitness Club reception desk and check-in counter in Bibwewadi"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#080808]/95 via-[#080808]/60 to-transparent">
                <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  Club Front Desk
                </p>
                <p className="text-xs text-[#BDBDBD]">Biometric check-in &amp; member desk</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
