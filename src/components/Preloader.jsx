import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = 900;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 200);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#060608] px-6 py-8 sm:px-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,29,72,0.12),transparent_55%)]" />

          <div className="relative z-10 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.24em] text-zinc-500 uppercase">
            <span>ISHAK SHEIKH // PORTFOLIO</span>
            <span className="text-rose-500">SYSTEMS &amp; AI</span>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-7xl font-bold tracking-tight text-white tabular-nums sm:text-9xl">
                {String(count).padStart(2, '0')}
              </span>
              <span className="font-editorial text-3xl italic text-rose-500 sm:text-5xl">%</span>
            </div>
            <div className="mt-6 h-[1px] w-48 overflow-hidden bg-white/10 sm:w-64">
              <div
                className="h-full bg-gradient-to-r from-rose-700 via-rose-500 to-white"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.24em] text-zinc-500 uppercase">
            <span>PYTHON &bull; DJANGO &bull; LLM</span>
            <span>BANGLADESH</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
