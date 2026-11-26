import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Globe, Cpu, Zap, ArrowUpRight, Move } from 'lucide-react';

const ARTIFACT_MODES = [
  {
    tag: 'MODULE 01 // WEB EDGE',
    title: 'Next.js + Cloudflare',
    subtitle: 'Sub-second edge delivery engineered for Pakistani 4G mobile networks.',
    metric: '0.4s FCP · 0 PKR Server Fee',
    accent: '#1D39F5',
    pillBg: 'rgba(29, 57, 245, 0.1)',
    pillText: '#1D39F5',
    icon: Globe,
    specs: ['99/100 Lighthouse', 'Zero WordPress Bloat'],
  },
  {
    tag: 'MODULE 02 // AI SYSTEMS',
    title: 'Smart Khata & ERP',
    subtitle: 'Camera-first SKU scanning, cash/credit ledgers & automated EOD reconciliation.',
    metric: '1,000+ SKUs · Real-Time',
    accent: '#0F0F12',
    pillBg: 'rgba(217, 249, 76, 0.45)',
    pillText: '#0F0F12',
    icon: Cpu,
    specs: ['Supabase PostgreSQL', 'Multi-Branch Sync'],
  },
  {
    tag: 'MODULE 03 // AI MOTION',
    title: 'Commercial Video Ads',
    subtitle: 'High-contrast Urdu & English studio spots paired with conversion landing pages.',
    metric: '48-Hr Campaign Turnaround',
    accent: '#E84A27',
    pillBg: 'rgba(232, 74, 39, 0.12)',
    pillText: '#E84A27',
    icon: Zap,
    specs: ['5 Custom Spots / Pack', 'Meta & TikTok Ready'],
  },
];

export function DraggableBadge() {
  const [index, setIndex] = useState(0);
  const [glare, setGlare] = useState({ x: 50, y: 25, opacity: 0 });
  const wasDragged = useRef(false);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(() => tiltX.get() - dragY.get() * 0.14),
    { stiffness: 260, damping: 24 }
  );
  const rotateY = useSpring(
    useTransform(() => tiltY.get() + dragX.get() * 0.14),
    { stiffness: 260, damping: 24 }
  );

  const current = ARTIFACT_MODES[index];
  const Icon = current.icon;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    tiltX.set(((50 - py) / 50) * 9);
    tiltY.set(((px - 50) / 50) * 9);
    setGlare({ x: px, y: py, opacity: 1 });
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const handleClick = () => {
    if (wasDragged.current) {
      wasDragged.current = false;
      return;
    }
    setIndex((prev) => (prev + 1) % ARTIFACT_MODES.length);
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none w-full">
      {/* Subtle ambient halo behind the glass artifact */}
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 rounded-full blur-3xl opacity-30 transition-colors duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${current.accent}55 0%, rgba(217, 249, 76, 0.2) 55%, transparent 75%)`,
        }}
      />

      <motion.div
        data-cursor="DRAG"
        drag
        dragConstraints={{ top: -32, left: -32, right: 32, bottom: 32 }}
        dragElastic={0.2}
        dragSnapToOrigin
        onDragStart={() => {
          wasDragged.current = true;
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        style={{
          x: dragX,
          y: dragY,
          rotateX,
          rotateY,
          transformPerspective: 1100,
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative cursor-grab active:cursor-grabbing w-full max-w-[360px] rounded-[28px] p-7 overflow-hidden glass-surface-strong shadow-[0_24px_60px_rgba(15,15,18,0.08)]"
      >
        {/* Specular Mouse-Tilt Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.12) 45%, transparent 72%)`,
          }}
        />

        {/* Subtle Top Specular Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-3 mb-7">
            <span
              className="font-mono text-[11px] uppercase tracking-[0.12em] font-medium px-3 py-1 rounded-full border border-black/[0.06]"
              style={{ backgroundColor: current.pillBg, color: current.pillText }}
            >
              {current.tag}
            </span>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm transition-colors duration-300"
              style={{ backgroundColor: current.accent }}
            >
              <Icon className="w-4 h-4" />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.tag}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
            >
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#0F0F12] mb-2">
                {current.title}
              </h3>
              <p className="text-sm text-[#5A5A63] leading-relaxed mb-6">
                {current.subtitle}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {current.specs.map((spec) => (
                  <span
                    key={spec}
                    className="font-mono text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-[#F7F5F0]/90 text-[#0F0F12] border border-black/[0.06]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-4 border-t border-black/[0.08] flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.1em] text-[#5A5A63]">
            <span className="inline-flex items-center gap-1.5 text-[#0F0F12] font-medium">
              <Move className="w-3 h-3 text-[#1D39F5]" /> {current.metric}
            </span>
            <span className="inline-flex items-center gap-1 text-[#0F0F12]">
              0{index + 1}/0{ARTIFACT_MODES.length}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </motion.div>

      <div className="flex items-center gap-2 mt-4">
        {ARTIFACT_MODES.map((m, i) => (
          <button
            key={m.tag}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Select ${m.title}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-7 bg-[#1D39F5]' : 'w-2 bg-[#0F0F12]/15 hover:bg-[#0F0F12]/35'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
