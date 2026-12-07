import { motion } from 'motion/react';
import { Dumbbell, Flame, Users, LayoutGrid, MapPin, ShieldCheck } from 'lucide-react';
import { ADVANTAGES, AdvantageItem } from '../data/gymData';

function renderAdvantageIcon(iconName: AdvantageItem['iconName']) {
  const iconClass = 'w-5 h-5 text-[#FF5A1F]';
  switch (iconName) {
    case 'dumbbell':
      return <Dumbbell className={iconClass} aria-hidden="true" />;
    case 'flame':
      return <Flame className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
    case 'mapPin':
      return <MapPin className={iconClass} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section id="why-gravity" className="py-20 sm:py-28 bg-[#151515] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A1F] mb-3">
              The Gravity Standard
            </p>
            <h2 className="font-display font-extrabold uppercase text-white text-4xl sm:text-5xl tracking-tight text-balance">
              WHY CHOOSE GRAVITY FITNESS CLUB?
            </h2>
          </div>
          <p className="text-sm text-[#BDBDBD] max-w-md leading-relaxed">
            Built for daily consistency in Bibwewadi with versatile training equipment, clear
            guidance, and evening hours until 11 PM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          {ADVANTAGES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#080808] p-7 sm:p-8 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="w-11 h-11 rounded-sm bg-[#151515] border border-white/10 flex items-center justify-center mb-5">
                  {renderAdvantageIcon(item.iconName)}
                </div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#BDBDBD] leading-relaxed">{item.description}</p>
              </div>

              {item.note && (
                <p className="text-xs text-amber-300/90 pt-3 border-t border-white/10">
                  {item.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
