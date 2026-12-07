import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { TRAINING_PROGRAMS, TrainingProgram } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface TrainingSectionProps {
  onSelectInterest: (interest: TrainingProgram['interestValue']) => void;
}

export function TrainingSection({ onSelectInterest }: TrainingSectionProps) {
  const handleProgramEnquiry = (interest: TrainingProgram['interestValue']) => {
    onSelectInterest(interest);
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="training" className="py-20 sm:py-28 bg-[#080808] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A1F] mb-3">
            Training Categories
          </p>
          <h2 className="font-display font-extrabold uppercase text-white text-4xl sm:text-5xl tracking-tight text-balance mb-4">
            TRAIN HARDER. GET STRONGER.
          </h2>
          <p className="text-[#BDBDBD] text-base leading-relaxed">
            Choose a training focus that aligns with your personal fitness goals. Individual progress
            depends on consistency, effort, and routine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRAINING_PROGRAMS.map((program, idx) => (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#151515] border border-white/10 hover:border-[#FF5A1F]/70 rounded-sm overflow-hidden flex flex-col transition-colors duration-200"
            >
              <div className="aspect-[4/3] overflow-hidden relative bg-[#080808]">
                <SafeImage
                  src={program.image}
                  alt={program.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs font-medium text-[#FF5A1F] mb-1.5">{program.focus}</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white mb-2.5">
                    {program.title}
                  </h3>
                  <p className="text-sm text-[#BDBDBD] leading-relaxed">{program.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleProgramEnquiry(program.interestValue)}
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-semibold uppercase tracking-wider text-white hover:text-[#FF5A1F] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
                >
                  <span>Enquire for {program.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
