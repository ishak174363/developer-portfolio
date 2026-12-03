import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowDownRight, MessageCircle, Terminal } from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';
import { HERO_STATS, PROFILE } from '../data/portfolioData';
import { handleCardSpotlight } from '../utils/spotlight';

function CountUpStat({ value, suffix, label, sub, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 950;
    const startTime = performance.now();
    let rafId;

    const frame = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(frame);
      }
    };

    const timer = setTimeout(() => {
      rafId = requestAnimationFrame(frame);
    }, delay * 1000);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, value, delay]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleCardSpotlight}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
      className="spotlight-card group rounded-2xl border border-white/[0.08] bg-[#0e0e12]/90 p-6 backdrop-blur-xl transition-colors"
    >
      <div className="flex items-baseline justify-between">
        <div className="font-display text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl">
          {display}
          <span className="text-rose-500">{suffix}</span>
        </div>
        <span className="h-2 w-2 rounded-full bg-rose-500/60 transition-colors group-hover:bg-rose-400" />
      </div>
      <div className="mt-3 font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-zinc-200 uppercase">
        {label}
      </div>
      <div className="mt-1 text-xs text-zinc-400">{sub}</div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section id="top" className="relative z-10 pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Identity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e0e12] px-4 py-1.5 font-mono-tech text-[11px] font-medium tracking-[0.18em] text-zinc-300 uppercase">
              <span className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]" />
              Ishak Sheikh &bull; {PROFILE.location}
            </div>

            <h1 className="mt-7 font-display text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              Architecting{' '}
              <span className="font-editorial text-[1.12em] font-normal italic text-rose-400">
                Scalable
              </span>
              <span className="block">Backends &amp; AI Systems.</span>
            </h1>

            <p className="mt-5 font-mono-tech text-xs font-medium tracking-[0.18em] text-zinc-400 uppercase sm:text-sm">
              Python &bull; Django &amp; DRF &bull; PostgreSQL &bull; Celery &bull; OpenAI &amp; Gemini
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {PROFILE.tagline}
            </p>

            {/* Live Engineering Spec Strip */}
            <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0e0e12]/90 px-4 py-3 font-mono-tech text-xs text-zinc-300">
              <span className="inline-flex items-center gap-1.5 text-rose-400">
                <Terminal className="h-3.5 w-3.5" />
                stack.ready
              </span>
              <span className="text-zinc-700">|</span>
              <span>REST APIs</span>
              <span className="text-zinc-700">&bull;</span>
              <span>WhatsApp / Meta</span>
              <span className="text-zinc-700">&bull;</span>
              <span>Stripe</span>
              <span className="text-zinc-700">&bull;</span>
              <span>Django Channels</span>
            </div>

            {/* Dual Luxury Pill Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_10px_35px_rgba(225,29,72,0.38)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_45px_rgba(225,29,72,0.55)]"
              >
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0e0e12] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-rose-500/50 hover:bg-[#14141a]"
              >
                Start a Conversation
              </a>
            </div>

            {/* Social Links including Instagram */}
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-400">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <span className="h-3 w-[1px] bg-white/10" />
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <span className="h-3 w-[1px] bg-white/10" />
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-rose-400"
              >
                <InstagramIcon className="h-4 w-4" />
                Instagram
              </a>
              <span className="h-3 w-[1px] bg-white/10" />
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right Commanding Studio Portrait Centerpiece */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            {/* Refined ambient studio rim glow */}
            <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-rose-600/20 via-transparent to-red-700/15 blur-3xl" />

            <div
              onMouseMove={handleCardSpotlight}
              className="spotlight-card relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0b0b0f] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <div className="relative aspect-[4/4.7] overflow-hidden rounded-[22px] bg-[#060608]">
                <img
                  src="/ishak.jpg"
                  alt={PROFILE.fullName}
                  className="editorial-portrait-fade h-full w-full object-cover object-[50%_15%] contrast-[1.08] saturate-[0.78] brightness-[0.94]"
                />

                {/* Subtle crimson studio rim wash */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-rose-950/35 via-transparent to-rose-600/10 mix-blend-screen" />

                {/* Top corner editorial index mark */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono-tech text-[10px] tracking-[0.18em] text-zinc-200 uppercase backdrop-blur-md">
                    ENGINEER // 074
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-black/60 px-3 py-1 font-mono-tech text-[10px] text-emerald-300 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    AVAILABLE
                  </span>
                </div>

                {/* Floating Glass Identity Card */}
                <div className="absolute right-3 bottom-3 left-3 rounded-2xl border border-white/12 bg-[#09090d]/85 p-3.5 backdrop-blur-xl sm:right-4 sm:bottom-4 sm:left-4 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                    <div>
                      <div className="font-display text-base font-bold text-white">
                        {PROFILE.fullName}
                      </div>
                      <div className="mt-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-rose-400 uppercase">
                        Backend &amp; AI Engineer &bull; MIT (JU IIT)
                      </div>
                    </div>
                    <div className="text-right font-mono-tech text-[10px] text-zinc-400">
                      <div>DJANGO / DRF</div>
                      <div className="text-zinc-200">POSTGRES &bull; CELERY</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Spotlight Stats Strip */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {HERO_STATS.map((stat, idx) => (
            <CountUpStat key={stat.label} {...stat} delay={0.12 + idx * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
