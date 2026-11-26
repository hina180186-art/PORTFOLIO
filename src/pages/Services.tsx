import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ArrowUpRight,
  Clock,
  Layers,
  Activity,
  MessageCircle,
  SlidersHorizontal,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { GyroPrismCore } from '../components/GyroPrismCore';
import { RevealLine, EDITORIAL_EASE, EDITORIAL_SPRING } from '../components/MotionPrimitives';

const BASE_FOUNDATIONS = [
  { id: 'custom-web', label: 'Custom Coded Website', price: 20000, days: 5 },
  { id: 'ai-systems', label: 'AI Khata & ERP System', price: 65000, days: 12 },
  { id: 'ai-ads-motion', label: 'AI Video Ads Pack', price: 5000, days: 2 },
] as const;

const CONFIG_TOGGLES = [
  { id: 'local-seo', label: 'Local SEO Upsell', price: 4000, dayDelta: 1 },
  { id: 'wa-agent', label: 'WhatsApp Chatbot Agent', price: 6000, dayDelta: 1 },
  { id: 'extra-pages', label: 'Additional Pages', price: 3000, dayDelta: 1 },
  { id: 'rush-48h', label: 'Priority 48-Hr Rush', price: 5000, dayDelta: -2 },
] as const;

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Discovery & Audit',
    desc: 'Competitor speed audit, city keyword positioning, and WhatsApp lead mapping.',
    accent: true,
  },
  {
    step: '02',
    title: 'Edge Architecture',
    desc: 'Clean React/Next.js build with bespoke motion choreography and mobile telemetry.',
    accent: false,
  },
  {
    step: '03',
    title: 'AI & Funnel Integration',
    desc: 'Cloud Khata/CRM sync, automated WhatsApp dispatch, and custom AI video creative.',
    accent: false,
  },
  {
    step: '04',
    title: 'Global Edge Launch',
    desc: 'Cloudflare deployment with 98+ PageSpeed, SSL, and 0 PKR server overhead.',
    accent: true,
  },
];

const SPRINT_QUEUE = [
  {
    slot: 'SLOT 01',
    client: 'Lahore Dermatology Flagship',
    track: 'Next.js + AI Commercial Ad',
    status: 'DEPLOYED',
    progress: 100,
    barColor: '#8FB996',
  },
  {
    slot: 'SLOT 02',
    client: 'Gujranwala Pipe & Steel ERP',
    track: 'Multi-Branch Khata Sync',
    status: 'IN PROGRESS',
    progress: 82,
    barColor: '#C6865A',
  },
  {
    slot: 'SLOT 03',
    client: 'Islamabad Aesthetic Studio',
    track: '5 AI Video Ads Pack',
    status: 'IN PROGRESS',
    progress: 64,
    barColor: '#D95D39',
  },
  {
    slot: 'SLOT 04',
    client: 'Next Priority Partner',
    track: 'Full Stack Build',
    status: '1 SPRINT SLOT OPEN',
    progress: 24,
    barColor: '#8FB996',
  },
];

function AnimatedPKR({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const startVal = display;
    const diff = value - startVal;
    if (diff === 0) return;

    let start: number | null = null;
    let raf = 0;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / 340);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(startVal + diff * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span>
      {display.toLocaleString('en-PK')}
      {suffix}
    </span>
  );
}

export function Services() {
  const [billingMode, setBillingMode] = useState<'oneOff' | 'retainer'>('oneOff');
  const [baseId, setBaseId] = useState<string>(BASE_FOUNDATIONS[0].id);
  const [activeToggles, setActiveToggles] = useState<string[]>(['local-seo']);

  const toggleAddon = (id: string) => {
    setActiveToggles((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const base = BASE_FOUNDATIONS.find((b) => b.id === baseId) ?? BASE_FOUNDATIONS[0];
  const selectedToggles = CONFIG_TOGGLES.filter((t) => activeToggles.includes(t.id));
  const totalPKR = base.price + selectedToggles.reduce((sum, t) => sum + t.price, 0);
  const totalDays = Math.max(
    2,
    base.days + selectedToggles.reduce((sum, t) => sum + t.dayDelta, 0)
  );

  const briefText = `Assalam-o-Alaikum ${SITE_CONFIG.brandName}!
Configured Scope:
- Package: ${base.label} (${base.price.toLocaleString('en-PK')} PKR)
- Add-ons: ${selectedToggles.length ? selectedToggles.map((t) => t.label).join(', ') : 'None'}
- Estimated Investment: ${totalPKR.toLocaleString('en-PK')} PKR
- Estimated Timeline: ${totalDays} Working Days`;

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    briefText
  )}`;

  const contactHref = `/contact?service=${base.id}&estimate=${totalPKR}&days=${totalDays}&addons=${encodeURIComponent(
    selectedToggles.map((t) => t.label).join(', ')
  )}`;

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-20">
      {/* Split Hero with Interactive 3D Gyroscopic Prism Core */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
        <div className="lg:col-span-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] block mb-3">
            03 // SERVICES &amp; TRANSPARENT PKR PACKAGES
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.94] text-[#F5F0E8] mb-6">
            <RevealLine>ENGINEERING SYSTEMS</RevealLine>
            <RevealLine delay={0.08}>
              THAT <span className="text-[#D95D39]">SCALE REVENUE.</span>
            </RevealLine>
          </h1>

          <p className="text-base sm:text-lg text-[#B8AEA2] max-w-2xl leading-relaxed mb-8">
            Fixed-scope Pakistani Rupee pricing, rapid 4–6 day edge deployment, and zero recurring WordPress or cPanel bloat.
          </p>

          {/* Animated Billing Toggle */}
          <div className="inline-flex items-center p-1.5 rounded-full smoked-glass">
            <button
              type="button"
              onClick={() => setBillingMode('oneOff')}
              data-cursor="SELECT"
              className={`relative px-5 py-2.5 rounded-full font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                billingMode === 'oneOff' ? 'text-[#F5F0E8]' : 'text-[#B8AEA2] hover:text-[#F5F0E8]'
              }`}
            >
              {billingMode === 'oneOff' && (
                <motion.span
                  layoutId="servicesBillingPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D95D39] to-[#C6865A] -z-10"
                />
              )}
              One-Off Build
            </button>
            <button
              type="button"
              onClick={() => setBillingMode('retainer')}
              data-cursor="SELECT"
              className={`relative px-5 py-2.5 rounded-full font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                billingMode === 'retainer' ? 'text-[#F5F0E8]' : 'text-[#B8AEA2] hover:text-[#F5F0E8]'
              }`}
            >
              {billingMode === 'retainer' && (
                <motion.span
                  layoutId="servicesBillingPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D95D39] to-[#C6865A] -z-10"
                />
              )}
              Monthly Growth + AI Retainer
            </button>
          </div>
        </div>

        {/* Interactive 3D Gyroscopic Prism Core */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end overflow-visible">
          <GyroPrismCore mode={billingMode} />
        </div>
      </div>

      {/* 3 Smoked-Glass & Accent-Glass Monolith Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
        {SITE_CONFIG.services.map((srv, idx) => {
          const isFlagship = idx === 0;
          return (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              transition={{ ...EDITORIAL_SPRING, delay: idx * 0.07 }}
              className={`relative rounded-[30px] p-8 flex flex-col justify-between ${
                isFlagship ? 'accent-glass' : 'smoked-glass'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1 rounded-full font-semibold ${
                      isFlagship
                        ? 'bg-[#D95D39] text-[#F5F0E8]'
                        : 'bg-[#C6865A]/20 border border-[#C6865A]/40 text-[#F5F0E8]'
                    }`}
                  >
                    PACKAGE {srv.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8FB996]">
                    <Clock className="w-3.5 h-3.5" /> {srv.turnaround}
                  </span>
                </div>

                <h2 className="font-sans text-2xl font-semibold tracking-[-0.02em] text-[#F5F0E8] mb-1.5">
                  {srv.title}
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C6865A] mb-6">
                  {srv.subtitle}
                </p>

                <div className="p-5 rounded-2xl bg-[#0D0B0A]/65 border border-[#F5EFE6]/12 mb-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8AEA2] block mb-1">
                    {billingMode === 'oneOff' ? 'ONE-OFF INVESTMENT' : 'MONTHLY RETAINER'}
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={billingMode}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.18 }}
                      className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F0E8]"
                    >
                      {billingMode === 'oneOff' ? srv.priceOneOff : srv.priceRetainer}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <p className="text-sm text-[#B8AEA2] leading-relaxed mb-6">{srv.description}</p>

                <ul className="space-y-3 mb-8">
                  {srv.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#F5F0E8]/90">
                      <span className="w-4 h-4 rounded-full bg-[#8FB996]/15 border border-[#8FB996]/40 text-[#8FB996] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={`/contact?service=${srv.id}`}
                data-cursor="SELECT"
                className="group relative w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1C1613]/90 hover:bg-[#D95D39] border border-[#C6865A]/45 text-[#F5F0E8] text-sm font-semibold overflow-hidden transition-colors"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  Book Package {srv.code} <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive PKR Scope & Add-On Configurator */}
      <section className="smoked-glass rounded-[32px] p-7 sm:p-11 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5" /> // PKR SCOPE &amp; ADD-ON CONFIGURATOR
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F5F0E8] mb-3">
              Configure Your{' '}
              <span className="font-serif italic font-normal text-[#C6865A]">
                Custom Investment.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#B8AEA2] mb-7">
              Select your core architecture and toggle add-ons to compute a real-time PKR investment and sprint timeline.
            </p>

            {/* Foundation Pills */}
            <div className="mb-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8AEA2] block mb-2.5">
                01 // BASE ARCHITECTURE
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {BASE_FOUNDATIONS.map((item) => {
                  const active = baseId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBaseId(item.id)}
                      data-cursor="SELECT"
                      className={`p-3.5 rounded-2xl text-left border transition-all ${
                        active
                          ? 'bg-[#C6865A]/22 text-[#F5F0E8] border-[#C6865A]'
                          : 'bg-[#0D0B0A]/65 text-[#F5F0E8] border-[#F5EFE6]/12 hover:border-[#C6865A]/50'
                      }`}
                    >
                      <div className="text-xs font-semibold mb-1">{item.label}</div>
                      <div
                        className={`font-mono text-[10px] ${
                          active ? 'text-[#8FB996]' : 'text-[#C6865A]'
                        }`}
                      >
                        {item.price.toLocaleString('en-PK')} PKR · {item.days}d
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Smooth Toggle Switches */}
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8AEA2] block mb-2.5">
                02 // PERFORMANCE &amp; AI ADD-ONS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CONFIG_TOGGLES.map((t) => {
                  const on = activeToggles.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleAddon(t.id)}
                      data-cursor="TOGGLE"
                      className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 text-left ${
                        on
                          ? 'bg-[#C6865A]/15 border-[#C6865A]/60'
                          : 'bg-[#0D0B0A]/55 border-[#F5EFE6]/10 hover:border-[#F5EFE6]/25'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium text-[#F5F0E8]">{t.label}</div>
                        <div className="font-mono text-[11px] text-[#C6865A] mt-0.5">
                          +{t.price.toLocaleString('en-PK')} PKR
                        </div>
                      </div>

                      <div
                        className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                          on ? 'bg-[#D95D39] justify-end' : 'bg-[#F5EFE6]/15 justify-start'
                        }`}
                      >
                        <motion.span
                          layout
                          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                          className="w-5 h-5 rounded-full bg-[#F5F0E8] shadow"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Elevated Accent Glass Readout Panel */}
          <div className="lg:col-span-5 accent-glass rounded-[28px] p-7 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#F5EFE6]/15">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8AEA2]">
                LIVE TELEMETRY QUOTE
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#8FB996]/20 border border-[#8FB996]/40 text-[#8FB996] font-semibold">
                {selectedToggles.length} ADD-ONS
              </span>
            </div>

            <div className="mb-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] font-semibold block mb-1">
                ESTIMATED INVESTMENT:
              </span>
              <div className="font-display text-4xl sm:text-5xl text-[#F5F0E8] tracking-wide">
                <span className="text-[#C6865A]">
                  <AnimatedPKR value={totalPKR} suffix=" PKR" />
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0D0B0A]/55 border border-[#F5EFE6]/12 flex items-center justify-between mb-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B8AEA2]">
                ESTIMATED DELIVERY
              </span>
              <span className="font-display text-xl text-[#8FB996]">
                <AnimatedPKR value={totalDays} suffix=" WORKING DAYS" />
              </span>
            </div>

            <div className="space-y-3">
              <Link
                to={contactHref}
                data-cursor="VIEW ↗"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D95D39] hover:bg-[#C6865A] text-[#F5F0E8] text-sm font-medium transition-colors shadow-[0_10px_24px_rgba(217,93,57,0.3)]"
              >
                Lock Estimate in Brief <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                data-cursor="WHATSAPP ↗"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0D0B0A]/75 hover:bg-[#C6865A]/20 border border-[#C6865A]/35 text-[#F5F0E8] text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#8FB996]" /> Send Scope via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Split: 4-Step Delivery Engine + Live Studio Sprint Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 smoked-glass rounded-[32px] p-7 sm:p-10">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] mb-3">
            <Layers className="w-3.5 h-3.5" /> // 4-STEP DELIVERY ENGINE
          </div>
          <h2 className="font-sans text-3xl font-semibold tracking-[-0.03em] text-[#F5F0E8] mb-8">
            Deadlines Are a System,{' '}
            <span className="font-serif italic font-normal text-[#C6865A]">Not a Guess.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORKFLOW_STEPS.map((w) => (
              <div
                key={w.step}
                className={`p-5 rounded-2xl ${w.accent ? 'accent-glass' : 'bg-[#0D0B0A]/65 border border-[#F5EFE6]/12'}`}
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] font-semibold block mb-2 ${
                    w.accent ? 'text-[#D95D39]' : 'text-[#C6865A]'
                  }`}
                >
                  {w.step} // {w.title}
                </span>
                <p className="text-xs sm:text-sm text-[#B8AEA2] leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Studio Sprint Queue */}
        <div className="lg:col-span-5 smoked-glass rounded-[32px] p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#F5EFE6]/12">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F0E8]">
                <Activity className="w-3.5 h-3.5 text-[#C6865A]" />
                LIVE STUDIO SPRINT QUEUE
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#8FB996]/20 border border-[#8FB996]/40 font-mono text-[10px] uppercase tracking-[0.1em] text-[#8FB996]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8FB996] animate-ping" />
                1 SPRINT SLOT OPEN
              </span>
            </div>

            <div className="space-y-4">
              {SPRINT_QUEUE.map((item) => (
                <div
                  key={item.slot}
                  className="p-4 rounded-2xl bg-[#0D0B0A]/70 border border-[#F5EFE6]/10"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8AEA2]">
                      {item.slot} · {item.track}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8FB996]">
                      {item.status}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-[#F5F0E8] mb-2.5">{item.client}</div>
                  <div className="h-1.5 w-full rounded-full bg-[#F5EFE6]/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.barColor }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#F5EFE6]/12 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B8AEA2]">
              4–6 Day Avg Launch
            </span>
            <Link
              to="/contact"
              data-cursor="BOOK ↗"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#D95D39] hover:text-[#F5F0E8] transition-colors"
            >
              Reserve Sprint <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
