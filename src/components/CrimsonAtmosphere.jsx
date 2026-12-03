import { useEffect, useRef } from 'react';

export default function CrimsonAtmosphere() {
  const glowRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.setProperty('--cx', `${e.clientX}px`);
      glowRef.current.style.setProperty('--cy', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060608]">
      {/* Architectural hairline grid */}
      <div className="bg-luxury-grid absolute inset-0 [mask-image:radial-gradient(ellipse_78%_65%_at_50%_18%,#000_35%,transparent_100%)]" />

      {/* Subtle tactile film grain */}
      <div className="bg-noise-film absolute inset-0 opacity-[0.032] mix-blend-overlay" />

      {/* Ambient studio crimson lighting */}
      <div className="absolute -top-48 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-rose-700/15 blur-[170px]" />
      <div className="absolute top-[42%] -right-52 h-[500px] w-[500px] rounded-full bg-red-900/12 blur-[160px]" />
      <div className="absolute -bottom-48 -left-48 h-[500px] w-[500px] rounded-full bg-rose-950/25 blur-[160px]" />

      {/* Cursor-reactive luxury ambient spotlight */}
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(620px circle at var(--cx, 50%) var(--cy, 25%), rgba(225, 29, 72, 0.065), transparent 65%)',
        }}
      />

      {/* Deep cinematic edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(4,4,6,0.85)_100%)]" />
    </div>
  );
}
