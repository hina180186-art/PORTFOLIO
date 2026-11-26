import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setHoverLabel(null);
        return;
      }

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setHoverLabel(cursorEl.getAttribute('data-cursor') || 'VIEW ↗');
        return;
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea, select');
      if (interactive) {
        setHoverLabel(interactive.tagName === 'A' ? 'VIEW ↗' : 'SELECT');
        return;
      }

      setHoverLabel(null);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  return (
    <>
      {/* 6px Core Precision Dot (mix-blend-difference) */}
      {!hoverLabel && (
        <motion.div
          aria-hidden="true"
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="pointer-events-none fixed top-0 left-0 z-[95] hidden lg:block w-1.5 h-1.5 rounded-full bg-white mix-blend-difference"
        />
      )}

      {/* 36px Spring-Lagging Lens Ring -> Morphs into Smoked Glass Pill on Interactive Hover */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className={`pointer-events-none fixed top-0 left-0 z-[95] hidden lg:flex items-center justify-center ${
          hoverLabel ? '' : 'mix-blend-difference'
        }`}
      >
        {hoverLabel ? (
          <motion.div
            key="pill"
            initial={{ scale: 0.78, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="px-3.5 py-1.5 rounded-full bg-[#171311]/88 backdrop-blur-md border border-[#EAE3D8]/25 text-[#F5F0E8] shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={hoverLabel}
                initial={{ opacity: 0, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -2 }}
                transition={{ duration: 0.12 }}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap"
              >
                {hoverLabel}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="lens"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="w-9 h-9 rounded-full border border-white/85"
          />
        )}
      </motion.div>
    </>
  );
}
