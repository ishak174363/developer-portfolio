import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, LayoutGrid } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { handleCardSpotlight } from '../utils/spotlight';

function BespokeProjectPreview({ project }) {
  switch (project.previewType) {
    case 'api-score':
      return (
        <div className="rounded-xl border border-white/[0.08] bg-[#060608] p-4 font-mono-tech text-[11px]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-rose-400">POST /api/v1/screen</span>
            <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[9px] text-emerald-300">
              200 OK
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between text-zinc-300">
              <span>#01 Top Candidate</span>
              <span className="text-rose-400">96% Match</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-rose-700 to-rose-400" />
            </div>
            <div className="text-[10px] text-zinc-500">
              &quot;Strong Python/DRF architecture &amp; LLM pipeline match.&quot;
            </div>
          </div>
        </div>
      );

    case 'chat-wave':
      return (
        <div className="rounded-xl border border-white/[0.08] bg-[#060608] p-4 font-mono-tech text-[11px]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-zinc-300">Bangla-AI Engine</span>
            <span className="rounded bg-rose-500/15 px-2 py-0.5 text-[9px] text-rose-300">
              DJANGO + REACT
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-zinc-300">
              &gt; Bilingual AI Assistant Ready
            </div>
            <div className="flex items-center justify-between text-[10px] text-zinc-500">
              <span>Backend: Django Core</span>
              <span className="text-emerald-400">UI: Vite + React</span>
            </div>
          </div>
        </div>
      );

    case 'bot-flow':
      return (
        <div className="rounded-xl border border-white/[0.08] bg-[#060608] p-4 font-mono-tech text-[11px]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-zinc-300">@DeliciosPizzoBot</span>
            <span className="rounded bg-rose-500/15 px-2 py-0.5 text-[9px] text-rose-300">
              GEMINI API
            </span>
          </div>
          <div className="mt-3 space-y-2 text-[10px]">
            <div className="w-fit rounded-lg bg-white/[0.05] px-2.5 py-1 text-zinc-300">
              User: Suggest a spicy pizza?
            </div>
            <div className="ml-auto w-fit rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-rose-200">
              Bot: Fiery Margherita ready to order!
            </div>
          </div>
        </div>
      );

    case 'telemetry':
      return (
        <div className="rounded-xl border border-white/[0.08] bg-[#060608] p-4 font-mono-tech text-[11px]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-zinc-300">GET /weather/forecast</span>
            <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[9px] text-zinc-300">
              DRF + TW
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/[0.03] px-2.5 py-2">
              <div className="text-[9px] text-zinc-500">API LAYER</div>
              <div className="mt-0.5 text-zinc-100">Django REST</div>
            </div>
            <div className="rounded-lg bg-white/[0.03] px-2.5 py-2">
              <div className="text-[9px] text-zinc-500">INTERFACE</div>
              <div className="mt-0.5 text-rose-400">Tailwind CSS</div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="rounded-xl border border-white/[0.08] bg-[#060608] p-4 font-mono-tech text-[11px]">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-zinc-300">FX Live Engine</span>
            <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[9px] text-emerald-300">
              160+ CURRENCIES
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 text-xs">
            <span className="text-zinc-300">USD &rarr; BDT</span>
            <span className="text-rose-400">Real-Time Cloud</span>
          </div>
        </div>
      );
  }
}

function ProjectCard({ project, idx, featured = false }) {
  return (
    <motion.article
      onMouseMove={handleCardSpotlight}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
      className={`spotlight-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0e0e12]/95 p-6 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 ${
        featured ? 'md:p-7' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-display text-outline-crimson text-4xl leading-none font-bold sm:text-5xl">
              {project.index}
            </span>
            <div className="mt-1 font-mono-tech text-[10px] tracking-[0.18em] text-rose-400 uppercase">
              {project.category}
            </div>
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors group-hover:border-rose-500 group-hover:bg-rose-600 group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-4">
          <BespokeProjectPreview project={project} />
        </div>

        <h3 className="mt-5 font-heading text-xl font-bold text-white transition-colors group-hover:text-rose-400">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-zinc-300"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [viewMode, setViewMode] = useState('grid');
  const [activeIndex, setActiveIndex] = useState(0);

  const prevCard = () => setActiveIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);
  const nextCard = () => setActiveIndex((i) => (i + 1) % PROJECTS.length);

  const topFeatured = PROJECTS.slice(0, 2);
  const bottomRow = PROJECTS.slice(2, 5);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.24em] text-rose-400 uppercase">
              // SELECTED ENGINEERING WORK
            </div>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Featured{' '}
              <span className="font-editorial text-[1.08em] font-normal italic text-rose-400">
                Projects
              </span>
              <span className="text-rose-500">.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 self-start rounded-full border border-white/10 bg-[#0e0e12] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[11px] font-medium tracking-wider uppercase transition-colors ${
                viewMode === 'grid'
                  ? 'bg-rose-600 text-white shadow-[0_0_18px_rgba(225,29,72,0.4)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('tunnel')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[11px] font-medium tracking-wider uppercase transition-colors ${
                viewMode === 'tunnel'
                  ? 'bg-rose-600 text-white shadow-[0_0_18px_rgba(225,29,72,0.4)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              3D Deck
            </button>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="mt-10 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {topFeatured.map((project, idx) => (
                <ProjectCard key={project.index} project={project} idx={idx} featured />
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {bottomRow.map((project, idx) => (
                <ProjectCard key={project.index} project={project} idx={idx + 2} />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0e0e12]/70 px-4 py-8 sm:px-8 sm:py-10">
            <div className="perspective-1400 relative mx-auto flex h-[500px] max-w-2xl items-center justify-center sm:h-[450px]">
              {PROJECTS.map((project, idx) => {
                const offset = (idx - activeIndex + PROJECTS.length) % PROJECTS.length;
                const translateZ = -offset * 90;
                const translateY = -offset * 14;
                const scale = Math.max(0.76, 1 - offset * 0.06);
                const opacity = offset === 0 ? 1 : Math.max(0.18, 0.78 - offset * 0.18);

                return (
                  <motion.div
                    key={project.index}
                    onClick={() => setActiveIndex(idx)}
                    animate={{ y: translateY, z: translateZ, scale, opacity }}
                    transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                    style={{ zIndex: PROJECTS.length - offset }}
                    className="preserve-3d absolute w-full max-w-lg cursor-pointer rounded-3xl border border-white/15 bg-[#0e0e12] p-6 shadow-[0_25px_65px_rgba(0,0,0,0.85)]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-display text-outline-crimson text-4xl font-bold">
                        {project.index}
                      </span>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3.5 py-1.5 font-mono-tech text-[10px] font-semibold tracking-wider text-white uppercase hover:bg-rose-500"
                      >
                        GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <div className="mt-4">
                      <BespokeProjectPreview project={project} />
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400">{project.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevCard}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#060608] text-white transition-colors hover:border-rose-500 hover:bg-rose-600"
                aria-label="Previous project"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-tech text-xs tracking-[0.2em] text-zinc-400">
                {PROJECTS[activeIndex].index} / 0{PROJECTS.length}
              </span>
              <button
                type="button"
                onClick={nextCard}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#060608] text-white transition-colors hover:border-rose-500 hover:bg-rose-600"
                aria-label="Next project"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
