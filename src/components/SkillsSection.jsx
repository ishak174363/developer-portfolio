import { motion } from 'framer-motion';
import {
  Bot,
  Boxes,
  Braces,
  CloudLightning,
  Cpu,
  CreditCard,
  Database,
  GitBranch,
  Layers,
  MessageSquareCode,
  Radio,
  Server,
  Sparkles,
  TerminalSquare,
} from 'lucide-react';
import { SKILL_CATEGORIES, TECH_STACK_TILES } from '../data/portfolioData';
import { handleCardSpotlight } from '../utils/spotlight';

const STACK_ICONS = {
  Python: TerminalSquare,
  Django: Server,
  DRF: Braces,
  PostgreSQL: Database,
  Redis: CloudLightning,
  Celery: Cpu,
  Channels: Radio,
  OpenAI: Sparkles,
  Gemini: Bot,
  Stripe: CreditCard,
  'Meta APIs': MessageSquareCode,
  Tailwind: Layers,
  'Git / GitHub': GitBranch,
  Docker: Boxes,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div>
          <div className="font-mono-tech text-xs tracking-[0.24em] text-rose-400 uppercase">
            // CAPABILITIES
          </div>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Technical{' '}
            <span className="font-editorial text-[1.08em] font-normal italic text-rose-400">
              Skills
            </span>
            <span className="text-rose-500">.</span>
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.title}
                onMouseMove={handleCardSpotlight}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="spotlight-card group rounded-2xl border border-white/[0.08] bg-[#0e0e12]/95 p-6 backdrop-blur-xl transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-lg font-bold text-white">{cat.title}</h3>
                  <span className="rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-rose-300 uppercase">
                    {cat.level}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{cat.note}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.08] bg-[#060608] px-3 py-1.5 font-mono-tech text-xs text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Symmetric 2x7 Tech Stack with Vector Icons */}
        <div className="mt-24">
          <div className="text-center">
            <div className="font-mono-tech text-xs tracking-[0.24em] text-rose-400 uppercase">
              // CORE ARSENAL
            </div>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              My Tech{' '}
              <span className="font-editorial text-[1.08em] font-normal italic text-rose-400">
                Stack
              </span>
              <span className="text-rose-500">.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
            {TECH_STACK_TILES.map((tile, idx) => {
              const Icon = STACK_ICONS[tile.name] || TerminalSquare;
              return (
                <motion.div
                  key={tile.name}
                  onMouseMove={handleCardSpotlight}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.025 }}
                  className="spotlight-card group relative flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0e0e12]/95 px-3 py-5 text-center transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#060608] text-zinc-200 transition-colors group-hover:border-rose-500 group-hover:bg-rose-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-3 font-heading text-xs font-semibold text-zinc-100">
                    {tile.name}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[9px] tracking-wider text-zinc-500 uppercase">
                    {tile.category}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
