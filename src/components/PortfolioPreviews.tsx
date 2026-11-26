import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  Activity,
  Calendar,
  Gauge,
  Lock,
  MoveHorizontal,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';

/**
 * Smoked Obsidian & Brushed Bronze Glass Pedestal with Realistic Browser Chrome & 3D Tilt
 */
function GlassPedestal({
  children,
  deviceLabel,
  chromeUrl,
  compact = false,
}: {
  children: React.ReactNode;
  deviceLabel: string;
  chromeUrl: string;
  compact?: boolean;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const smoothRx = useSpring(rx, { stiffness: 260, damping: 24 });
  const smoothRy = useSpring(ry, { stiffness: 260, damping: 24 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rx.set((0.5 - py) * 7);
    ry.set((px - 0.5) * 7);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ perspective: 1000 }}
      className={`relative w-full rounded-[24px] smoked-glass overflow-hidden flex flex-col justify-between ${
        compact ? 'p-4 min-h-[235px]' : 'p-5 sm:p-6 min-h-[305px]'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#C6865A]/15 blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between mb-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#B8AEA2]">
          {deviceLabel}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8FB996]">
          EDGE VERIFIED
        </span>
      </div>

      {/* 3D Tilt-Reactive Browser / Device Chrome */}
      <motion.div
        style={{ rotateX: smoothRx, rotateY: smoothRy }}
        className="relative z-10 flex-1 flex items-center justify-center"
      >
        <div className="w-full rounded-2xl bg-[#0D0B0A]/85 p-2 shadow-[0_24px_48px_rgba(0,0,0,0.55)] border border-[#C6865A]/25">
          {/* Realistic Browser Address Bar Chrome */}
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 mb-1.5 rounded-t-lg bg-[#161210]/90 border-b border-[#F5EFE6]/10">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#D95D39]/85" />
              <span className="w-2 h-2 rounded-full bg-[#C6865A]/85" />
              <span className="w-2 h-2 rounded-full bg-[#8FB996]/85" />
            </div>
            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0D0B0A]/80 border border-[#F5EFE6]/10 font-mono text-[9px] text-[#B8AEA2] truncate max-w-[180px]">
              <Lock className="w-2.5 h-2.5 text-[#8FB996] shrink-0" />
              <span className="truncate">{chromeUrl}</span>
            </div>
            <span className="w-6" />
          </div>
          {children}
        </div>
      </motion.div>

      <div className="relative z-10 mt-3 flex items-center justify-center">
        <div className="h-1 w-24 rounded-full bg-[#F5EFE6]/12" />
      </div>
    </div>
  );
}

export function SteelKhataPreview({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<'credit' | 'cash'>('credit');

  const branches =
    mode === 'credit'
      ? [
          { name: 'Gujranwala Pipe Yard', amount: 'PKR 4.82M', pct: 86 },
          { name: 'Lahore Steel Market', amount: 'PKR 3.19M', pct: 68 },
          { name: 'Karachi Hub', amount: 'PKR 2.45M', pct: 54 },
        ]
      : [
          { name: 'Gujranwala Counter', amount: 'PKR 1.94M', pct: 78 },
          { name: 'Lahore Dispatch', amount: 'PKR 1.42M', pct: 61 },
          { name: 'Karachi Retail', amount: 'PKR 980K', pct: 46 },
        ];

  return (
    <GlassPedestal
      deviceLabel="MACBOOK PRO // ERP"
      chromeUrl="app.steelkhata.ai/ledger"
      compact={compact}
    >
      <div className="rounded-b-xl bg-[#0D0B0A]/80 text-[#F5F0E8] p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F5EFE6]/10">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#C6865A] block">
              LIVE SKU STOCK
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-sans text-sm font-semibold text-[#F5F0E8]">1,042 SKUs</span>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-[#F5EFE6]/10 text-[#F5F0E8]">
                5,000+ Dealers
              </span>
            </div>
          </div>

          <div className="inline-flex p-0.5 rounded-full bg-[#161210] border border-[#F5EFE6]/15">
            <button
              type="button"
              onClick={() => setMode('credit')}
              data-cursor="SELECT"
              className={`px-2 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-[0.08em] transition-colors ${
                mode === 'credit'
                  ? 'bg-[#D95D39] text-[#F5F0E8] font-semibold'
                  : 'text-[#B8AEA2]'
              }`}
            >
              Credit
            </button>
            <button
              type="button"
              onClick={() => setMode('cash')}
              data-cursor="SELECT"
              className={`px-2 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-[0.08em] transition-colors ${
                mode === 'cash'
                  ? 'bg-[#C6865A] text-[#0D0B0A] font-semibold'
                  : 'text-[#B8AEA2]'
              }`}
            >
              Cash
            </button>
          </div>
        </div>

        <div className="space-y-2 my-2.5">
          {branches.map((b) => (
            <div key={b.name}>
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-[#B8AEA2]">{b.name}</span>
                <span className="text-[#F5F0E8]">{b.amount}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[#F5EFE6]/10 overflow-hidden">
                <motion.div
                  key={`${mode}-${b.name}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${b.pct}%` }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: mode === 'credit' ? '#D95D39' : '#C6865A' }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-[#F5EFE6]/10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-[#B8AEA2]">
          <span className="inline-flex items-center gap-1 text-[#8FB996]">
            <TrendingUp className="w-3 h-3" /> EOD Auto-Reconciled
          </span>
          <span>Supabase Sync</span>
        </div>
      </div>
    </GlassPedestal>
  );
}

export function InstaSkinSliderPreview({ compact = false }: { compact?: boolean }) {
  const [split, setSplit] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(88, Math.max(12, ((clientX - rect.left) / rect.width) * 100));
    setSplit(Math.round(pct));
  };

  return (
    <GlassPedestal
      deviceLabel="IPAD PRO // DERMATOLOGY"
      chromeUrl="insta-skin-clinic.pages.dev"
      compact={compact}
    >
      <div
        ref={containerRef}
        data-cursor="DRAG"
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        className={`relative rounded-b-xl overflow-hidden select-none bg-[#120E0C] ${
          compact ? 'min-h-[146px]' : 'min-h-[188px]'
        }`}
      >
        {/* AFTER LAYER: Warm Brushed Bronze Smoked Glass */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#C6865A]/28 via-[#1C1613]/90 to-[#120E0C]/95 p-3.5 flex flex-col justify-between text-[#F5F0E8]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full bg-[#8FB996]/20 border border-[#8FB996]/45 text-[#8FB996] font-semibold">
              AFTER · CLEAR
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#B8AEA2]">
              +3.4x WhatsApp
            </span>
          </div>

          <div className="my-auto flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-[#241D19]/75 backdrop-blur-xl border border-[#C6865A]/45 shadow-[0_12px_32px_rgba(198,134,90,0.22)] flex flex-col items-center justify-center text-center p-2">
              <Sparkles className="w-4 h-4 text-[#C6865A] mb-0.5" />
              <span className="font-sans text-[10px] font-semibold text-[#F5F0E8]">
                Resurfaced
              </span>
            </div>
          </div>

          <div className="text-right font-mono text-[9px] uppercase tracking-[0.1em] text-[#B8AEA2]">
            Drag to compare
          </div>
        </div>

        {/* BEFORE LAYER: Deep Smoked Obsidian Texture */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#161210] to-[#0D0B0A] p-3.5 flex flex-col justify-between text-[#F5F0E8] pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full bg-[#D95D39] text-[#F5F0E8] font-semibold">
              BEFORE · SCARS
            </span>
          </div>

          <div className="my-auto flex items-center justify-center">
            <div
              className="w-20 h-20 rounded-full border border-[#F5EFE6]/20 flex flex-col items-center justify-center text-center p-2"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(245,239,230,0.24) 1px, transparent 1px)',
                backgroundSize: '8px 8px',
              }}
            >
              <span className="font-sans text-[10px] font-semibold text-[#F5F0E8]">
                Baseline
              </span>
            </div>
          </div>

          <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#B8AEA2]">
            Split {split}%
          </div>
        </div>

        {/* Interactive Divider Handle */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-[2px] bg-[#C6865A] pointer-events-none"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#D95D39] text-[#F5F0E8] shadow-lg flex items-center justify-center border border-[#F5EFE6]/45">
            <MoveHorizontal className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </GlassPedestal>
  );
}

export function ApexArenaPreview({ compact = false }: { compact?: boolean }) {
  const [tier, setTier] = useState<'strength' | 'coaching'>('strength');

  return (
    <GlassPedestal
      deviceLabel="MOBILE EDGE // 4G"
      chromeUrl="apex-arena-gym.workers.dev"
      compact={compact}
    >
      <div className="rounded-b-xl bg-[#0D0B0A]/80 text-[#F5F0E8] p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F5EFE6]/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#8FB996]" />
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#F5F0E8]">
              0.4s FCP · EDGE
            </span>
          </div>

          <div className="inline-flex p-0.5 rounded-full bg-[#161210] border border-[#F5EFE6]/15">
            <button
              type="button"
              onClick={() => setTier('strength')}
              data-cursor="SELECT"
              className={`px-2 py-0.5 rounded-full font-mono text-[9px] uppercase transition-colors ${
                tier === 'strength' ? 'bg-[#D95D39] text-[#F5F0E8]' : 'text-[#B8AEA2]'
              }`}
            >
              Club Pass
            </button>
            <button
              type="button"
              onClick={() => setTier('coaching')}
              data-cursor="SELECT"
              className={`px-2 py-0.5 rounded-full font-mono text-[9px] uppercase transition-colors ${
                tier === 'coaching' ? 'bg-[#C6865A] text-[#0D0B0A]' : 'text-[#B8AEA2]'
              }`}
            >
              Pro Coach
            </button>
          </div>
        </div>

        <div className="my-3 p-3 rounded-xl bg-[#161210] border border-[#F5EFE6]/12 flex items-center justify-between">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#C6865A] block mb-0.5">
              {tier === 'strength' ? 'APEX PASS // MONTHLY' : 'ELITE // 1-ON-1'}
            </span>
            <div className="font-sans text-base font-semibold text-[#F5F0E8]">
              {tier === 'strength' ? 'PKR 6,500 / mo' : 'PKR 18,000 / mo'}
            </div>
          </div>
          <div className="text-right">
            <div className="font-display text-2xl text-[#8FB996] leading-none">100</div>
            <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#B8AEA2]">
              Lighthouse
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-[#B8AEA2]">
            <span>Cloudflare Workers</span>
            <span className="text-[#8FB996]">0.4s Paint</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#F5EFE6]/10 overflow-hidden">
            <div className="h-full w-[98%] rounded-full bg-[#8FB996]" />
          </div>
        </div>
      </div>
    </GlassPedestal>
  );
}

export function SupercarHudPreview({ compact = false }: { compact?: boolean }) {
  const [frame, setFrame] = useState(240);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setFrame(Math.min(600, Math.max(1, Math.round(px * 600))));
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
    });
  };

  return (
    <GlassPedestal
      deviceLabel="CANVAS 3D // 60 FPS"
      chromeUrl="car-demo-omega.vercel.app"
      compact={compact}
    >
      <div
        data-cursor="SCRUB"
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="rounded-b-xl bg-[#0D0B0A]/80 text-[#F5F0E8] p-3.5 flex flex-col justify-between overflow-hidden"
        style={{ perspective: 900 }}
      >
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em]">
          <span className="inline-flex items-center gap-1 text-[#D95D39]">
            <Activity className="w-3 h-3" /> 60 FPS HUD
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#161210] border border-[#C6865A]/40 text-[#F5F0E8]">
            FRAME {String(frame).padStart(3, '0')} / 600
          </span>
        </div>

        <motion.div
          animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="my-2.5 flex flex-col items-center justify-center"
        >
          <svg
            viewBox="0 0 280 96"
            className="w-full max-w-[200px] drop-shadow-[0_10px_24px_rgba(217,93,57,0.3)]"
          >
            <path
              d="M24 64 L48 44 L98 30 L166 28 L224 44 L258 54 L254 68 L220 68 C218 58 202 58 200 68 L88 68 C86 58 70 58 68 68 L28 68 Z"
              fill="rgba(198,134,90,0.16)"
              stroke="#C6865A"
              strokeWidth="1.6"
            />
            <circle cx="78" cy="68" r="11" fill="#0D0B0A" stroke="#D95D39" strokeWidth="1.8" />
            <circle cx="210" cy="68" r="11" fill="#0D0B0A" stroke="#D95D39" strokeWidth="1.8" />
            <path d="M98 34 L162 33 L194 45 L88 45 Z" fill="rgba(245,239,230,0.12)" />
          </svg>
        </motion.div>

        <div>
          <div className="h-1.5 w-full rounded-full bg-[#F5EFE6]/10 overflow-hidden mb-1.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#D95D39] to-[#C6865A] transition-all duration-75"
              style={{ width: `${(frame / 600) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-[#B8AEA2]">
            <span className="inline-flex items-center gap-1">
              <Gauge className="w-3 h-3 text-[#C6865A]" /> GSAP ScrollTrigger
            </span>
            <span>Hover to scrub</span>
          </div>
        </div>
      </div>
    </GlassPedestal>
  );
}

export function RoyalMeridianPreview({ compact = false }: { compact?: boolean }) {
  const [hallIdx, setHallIdx] = useState(0);
  const halls = [
    { name: 'Crystal Ballroom', guests: '800 Guests', date: 'Dec 14 · Available' },
    { name: 'Imperial Lawn', guests: '1,400 Guests', date: 'Dec 21 · Available' },
    { name: 'Royal Lounge', guests: '350 Guests', date: 'Dec 28 · Limited' },
  ];
  const current = halls[hallIdx];

  return (
    <GlassPedestal
      deviceLabel="CONCIERGE // VENUE"
      chromeUrl="royalmeridianpalace.pk"
      compact={compact}
    >
      <div className="rounded-b-xl bg-[#0D0B0A]/80 text-[#F5F0E8] p-3.5 flex flex-col justify-between">
        <div className="flex flex-wrap gap-1.5 pb-2.5 border-b border-[#F5EFE6]/10">
          {halls.map((h, i) => (
            <button
              key={h.name}
              type="button"
              onClick={() => setHallIdx(i)}
              data-cursor="SELECT"
              className={`px-2.5 py-1 rounded-full font-mono text-[9px] uppercase tracking-[0.06em] transition-colors ${
                hallIdx === i
                  ? 'bg-[#D95D39] text-[#F5F0E8]'
                  : 'bg-[#161210] text-[#B8AEA2] border border-[#F5EFE6]/10 hover:text-[#F5F0E8]'
              }`}
            >
              {h.name}
            </button>
          ))}
        </div>

        <div className="my-3 p-3.5 rounded-xl bg-[#161210] border border-[#C6865A]/30">
          <div className="font-serif italic text-2xl text-[#F5F0E8] mb-1.5">
            {current.name}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#B8AEA2]">
            <span className="inline-flex items-center gap-1.5 text-[#F5F0E8]">
              <Users className="w-3 h-3 text-[#C6865A]" /> {current.guests}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#8FB996]">
              <Calendar className="w-3 h-3" /> {current.date}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-[#B8AEA2]">
          <span>WhatsApp Event Brief</span>
          <span className="text-[#C6865A]">Instant Hold</span>
        </div>
      </div>
    </GlassPedestal>
  );
}
