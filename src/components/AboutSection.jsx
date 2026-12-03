import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code2, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { handleCardSpotlight } from '../utils/spotlight';

function HangingIdBadge() {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [11, -11]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-13, 13]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative flex flex-col items-center justify-start">
      {/* Brushed Anodized Anchor & Woven Strap */}
      <div className="h-2.5 w-14 rounded-full border border-white/15 bg-[#18181b]" />
      <div className="flex h-16 w-10 items-center justify-center border-x border-rose-500/40 bg-gradient-to-b from-rose-950 via-[#150a0e] to-[#121216]">
        <span className="rotate-90 font-mono-tech text-[8px] font-bold tracking-[0.28em] text-rose-300/85 uppercase whitespace-nowrap">
          ISHAK.DEV
        </span>
      </div>

      {/* Machined Metal Clasp */}
      <div className="h-3.5 w-6 rounded-t border border-zinc-400/50 bg-gradient-to-b from-zinc-300 to-zinc-600" />
      <div className="h-2 w-10 rounded-full border border-zinc-400/40 bg-zinc-700" />

      {/* 3D VIP Obsidian Metallic Engineer Pass */}
      <div className="perspective-1400 -mt-0.5 w-full flex justify-center">
        <motion.div
          ref={cardRef}
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY }}
          className="preserve-3d relative w-full max-w-[310px] overflow-hidden rounded-[26px] border border-white/15 bg-gradient-to-b from-[#15151b] via-[#0d0d12] to-[#08080b] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(225,29,72,0.12)] transition-colors hover:border-rose-500/50 sm:w-[328px] sm:max-w-none"
        >
          {/* Specular Foil Glint */}
          <div
            className={`pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,transparent_20%,rgba(255,255,255,0.09)_42%,rgba(244,63,94,0.12)_55%,transparent_75%)] transition-opacity duration-300 ${
              hovered ? 'opacity-100' : 'opacity-35'
            }`}
          />

          <div className="mx-auto mb-4 h-2 w-14 rounded-full border border-white/15 bg-[#060608]" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-display text-sm font-bold tracking-tight text-white">
              ISHAK<span className="text-rose-500">.</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/35 bg-rose-500/10 px-2.5 py-0.5 font-mono-tech text-[9px] font-semibold tracking-[0.14em] text-rose-300 uppercase">
              <ShieldCheck className="h-3 w-3 text-rose-400" />
              PASS // 074-BE
            </span>
          </div>

          <div className="relative z-10 mt-4 overflow-hidden rounded-2xl border border-white/12 bg-[#060608]">
            <img
              src="/ishak-tie.jpg"
              alt="Ishak Sheikh Official Pass Portrait"
              className="h-56 w-full object-cover object-top contrast-[1.06]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-transparent to-transparent" />
            <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between">
              <span className="rounded bg-black/80 px-2 py-0.5 font-mono-tech text-[9px] tracking-widest text-rose-300 uppercase backdrop-blur-sm">
                BACKEND ENGINEER
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono-tech text-[9px] text-emerald-300 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                VERIFIED
              </span>
            </div>
          </div>

          <div className="relative z-10 mt-4">
            <div className="font-display text-xl font-bold tracking-tight text-white">
              {PROFILE.fullName.toUpperCase()}
            </div>
            <div className="mt-0.5 font-mono-tech text-[10px] tracking-[0.14em] text-zinc-400 uppercase">
              PYTHON &bull; DJANGO &bull; DRF &bull; AI/LLM
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-rose-500" />
                {PROFILE.location.toUpperCase()}
              </div>
              <div className="flex h-3.5 items-center gap-[2px] opacity-80">
                {[3, 1, 2, 4, 1, 3, 2, 1, 3, 2, 1, 4].map((w, i) => (
                  <span
                    key={i}
                    className="h-full rounded-[1px] bg-zinc-300"
                    style={{ width: `${w * 1.5}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <p className="mt-4 font-mono-tech text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
        Interactive 3D Pass &bull; Hover to Tilt
      </p>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10">
          <div className="font-mono-tech text-xs tracking-[0.24em] text-rose-400 uppercase">
            // ENGINEER PROFILE
          </div>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About{' '}
            <span className="font-editorial text-[1.08em] font-normal italic text-rose-400">
              Me
            </span>
            <span className="text-rose-500">.</span>
          </h2>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <motion.div
            onMouseMove={handleCardSpotlight}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="spotlight-card rounded-3xl border border-white/[0.08] bg-[#0e0e12]/95 p-6 backdrop-blur-xl sm:p-9 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {PROFILE.bioParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Education + In-Code Builder Bento */}
            <div className="mt-8 grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-12">
              <div className="space-y-3 sm:col-span-7">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.18em] text-rose-400 uppercase">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </div>
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-white/[0.07] bg-[#060608] p-4"
                  >
                    <span className="inline-block rounded-md border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.14em] text-rose-300 uppercase">
                      {edu.tag}
                    </span>
                    <h3 className="mt-2 font-heading text-sm font-bold text-white">{edu.degree}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{edu.institution}</p>
                  </div>
                ))}
              </div>

              {/* Hoodie Deep-Work Visual Inset */}
              <div className="sm:col-span-5">
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060608] p-2">
                  <div className="relative flex-1 overflow-hidden rounded-xl">
                    <img
                      src="/ishak-hoodie.jpg"
                      alt="Ishak Sheikh coding at workstation"
                      className="h-52 w-full object-cover object-center contrast-[1.08] saturate-[0.82] sm:h-full"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent" />
                    <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 font-mono-tech text-[9px] tracking-wider text-zinc-200 uppercase backdrop-blur-md">
                        <Code2 className="h-3 w-3 text-rose-400" />
                        DEEP WORK
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Technologies */}
            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-zinc-300 uppercase">
                Core Technologies
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.coreTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-[#060608] px-3 py-1.5 font-mono-tech text-xs text-zinc-200 transition-colors hover:border-rose-500/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Areas of Focus */}
            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <div className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                Areas of Focus
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.areasOfFocus.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-rose-500/20 bg-rose-500/[0.06] px-3 py-1.5 font-mono-tech text-xs text-rose-200"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="flex justify-center lg:col-span-5">
            <HangingIdBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
