import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { handleCardSpotlight } from '../utils/spotlight';

export default function ServicesSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="services" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10">
          <div className="font-mono-tech text-xs tracking-[0.24em] text-rose-400 uppercase">
            // WHAT I BUILD
          </div>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Services &amp;{' '}
            <span className="font-editorial text-[1.08em] font-normal italic text-rose-400">
              Solutions
            </span>
            <span className="text-rose-500">.</span>
          </h2>
        </div>

        <div className="space-y-3.5">
          {SERVICES.map((service, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={service.index}
                onMouseMove={handleCardSpotlight}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`spotlight-card overflow-hidden rounded-2xl border backdrop-blur-xl transition-colors ${
                  isOpen
                    ? 'border-rose-500/40 bg-[#121218]'
                    : 'border-white/[0.08] bg-[#0e0e12]/90 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-8 sm:py-6"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono-tech text-sm font-semibold text-rose-500 sm:text-base">
                      {service.index}
                    </span>
                    <span className="font-heading text-lg font-bold text-white sm:text-xl">
                      {service.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="hidden rounded-full border border-white/10 bg-[#060608] px-3.5 py-1 font-mono-tech text-[10px] font-medium tracking-[0.14em] text-zinc-300 uppercase sm:inline-block">
                      {service.badge}
                    </span>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#060608] text-white">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-rose-400" />
                      ) : (
                        <Plus className="h-4 w-4 text-zinc-400" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.06] px-5 pt-4 pb-6 sm:px-8 sm:pl-20">
                        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                          {service.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2.5">
                          {service.deliverables.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#060608] px-3 py-1.5 font-mono-tech text-[11px] text-zinc-200"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-rose-500" />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
