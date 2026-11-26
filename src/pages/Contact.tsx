import { useState, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Copy, Check, CheckCircle2, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { TechStackSpheres, TechSphereDef } from '../components/TechStackSpheres';
import { RevealLine, EDITORIAL_EASE } from '../components/MotionPrimitives';

const SERVICE_PILLS = [
  { label: 'Next.js Custom Build', timeline: '4–6 Working Days' },
  { label: 'SteelKhata ERP & Automation', timeline: '10–18 Working Days' },
  { label: 'AI Commercial Ads', timeline: '48 Hours' },
  { label: 'Local SEO Audit & Strategy', timeline: '3–4 Working Days' },
] as const;

const BUDGET_PILLS = [
  '10K–15K PKR',
  '15K–28K PKR',
  '28K–45K PKR',
  '45K–120K+ PKR',
] as const;

const CONTACT_SPHERES: TechSphereDef[] = [
  { label: 'Next.js', radius: 96, category: 'FRONTEND', finish: 'obsidian', icon: 'nextjs' },
  { label: 'React', radius: 88, category: 'FRONTEND', finish: 'travertine', icon: 'react' },
  { label: 'Supabase', radius: 86, category: 'BACKEND', finish: 'bronze', icon: 'db' },
  { label: 'Tailwind', radius: 84, category: 'FRONTEND', finish: 'glass', icon: 'wind' },
  { label: 'WhatsApp', radius: 90, category: 'AI', finish: 'bronze', icon: 'chat' },
];

export function Contact() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const estimateParam = searchParams.get('estimate');
  const daysParam = searchParams.get('days');
  const addonsParam = searchParams.get('addons');

  const initialService =
    serviceParam === 'ai-systems'
      ? SERVICE_PILLS[1].label
      : serviceParam === 'ai-ads-motion'
      ? SERVICE_PILLS[2].label
      : SERVICE_PILLS[0].label;

  const initialBudget = (() => {
    const est = Number(estimateParam);
    if (!est) return BUDGET_PILLS[1];
    if (est <= 15000) return BUDGET_PILLS[0];
    if (est <= 28000) return BUDGET_PILLS[1];
    if (est <= 45000) return BUDGET_PILLS[2];
    return BUDGET_PILLS[3];
  })();

  const [selectedService, setSelectedService] = useState<string>(initialService);
  const [budget, setBudget] = useState<string>(initialBudget);
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState(
    estimateParam
      ? `Configured Scope: ~${Number(estimateParam).toLocaleString('en-PK')} PKR (${daysParam || '5'} Days)${
          addonsParam ? ` | Add-ons: ${addonsParam}` : ''
        }`
      : ''
  );
  const [copied, setCopied] = useState(false);
  const [locked, setLocked] = useState(false);

  const matchedService =
    SERVICE_PILLS.find((s) => s.label === selectedService) ?? SERVICE_PILLS[0];
  const timelineDisplay = daysParam ? `${daysParam} Working Days` : matchedService.timeline;

  const formattedBrief = `Assalam-o-Alaikum ${SITE_CONFIG.brandName}!
PROJECT: ${selectedService}
BUDGET RANGE: ${budget}${estimateParam ? ` (~${Number(estimateParam).toLocaleString('en-PK')} PKR)` : ''}
TIMELINE: ${timelineDisplay}
EST. SERVER OVERHEAD: 0 PKR
CLIENT: ${businessName || 'Pakistani Brand Partner'} · ${city || 'Nationwide'}
WHATSAPP: ${phone || 'Pending'}
NOTES: ${notes || 'Ready to launch high-speed digital infrastructure.'}`;

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    formattedBrief
  )}`;

  const copyBrief = () => {
    navigator.clipboard.writeText(formattedBrief);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLock = (e: FormEvent) => {
    e.preventDefault();
    setLocked(true);
  };

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-20">
      {/* Editorial Header Flanked by Floating 3D Tech Spheres */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
        <div className="lg:col-span-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] block mb-3">
            05 // BRIEF ESTIMATOR
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.94] text-[#F5F0E8] mb-5">
            <RevealLine>LET’S BUILD SOMETHING</RevealLine>
            <RevealLine delay={0.08}>
              <span className="text-[#D95D39]">EXTRAORDINARY.</span>
            </RevealLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
            className="text-base sm:text-lg text-[#B8AEA2] max-w-xl leading-relaxed"
          >
            Select your architecture, PKR range, and city below to generate an instant executive brief for direct WhatsApp dispatch.
          </motion.p>
        </div>

        <div className="lg:col-span-5 smoked-glass rounded-[28px] p-3">
          <TechStackSpheres
            items={CONTACT_SPHERES}
            compact
            heightClass="h-[195px] sm:h-[220px]"
          />
        </div>
      </div>

      {/* Split Interactive Estimator & Elevated Glass Brief Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        {/* Left Column: 01 / BUILD YOUR PROJECT BRIEF */}
        <form
          onSubmit={handleLock}
          className="lg:col-span-7 smoked-glass rounded-[30px] p-7 sm:p-10 space-y-7"
        >
          <div className="pb-4 border-b border-[#F5EFE6]/12 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A]">
              01 / BUILD YOUR PROJECT BRIEF
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8FB996]">
              &lt; 30 MIN REPLY
            </span>
          </div>

          <div>
            <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F0E8] block mb-3">
              Select Service Scope
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SERVICE_PILLS.map((pill) => {
                const active = selectedService === pill.label;
                return (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => setSelectedService(pill.label)}
                    data-cursor="SELECT"
                    className={`p-3.5 rounded-2xl text-left text-xs font-medium border transition-all ${
                      active
                        ? 'bg-[#D95D39] text-[#F5F0E8] border-[#D95D39] shadow-[0_8px_20px_rgba(217,93,57,0.3)]'
                        : 'bg-[#0D0B0A]/65 text-[#F5F0E8]/85 border-[#F5EFE6]/12 hover:border-[#C6865A]/50'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F0E8] block mb-3">
              Budget Range (PKR)
            </label>
            <div className="flex flex-wrap gap-2">
              {BUDGET_PILLS.map((b) => {
                const active = budget === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    data-cursor="SELECT"
                    className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.08em] border transition-all ${
                      active
                        ? 'bg-[#C6865A]/25 text-[#F5F0E8] border-[#C6865A] font-semibold'
                        : 'bg-[#0D0B0A]/65 text-[#B8AEA2] border-[#F5EFE6]/12 hover:text-[#F5F0E8]'
                    }`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8AEA2] block mb-1.5">
                Name / Business Name *
              </label>
              <input
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Bilal · SteelWorks"
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A]/75 border border-[#F5EFE6]/15 text-sm text-[#F5F0E8] placeholder:text-[#B8AEA2]/45 focus:outline-none focus:border-[#C6865A] transition-colors"
              />
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8AEA2] block mb-1.5">
                Phone / WhatsApp *
              </label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0300-XXXXXXX"
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A]/75 border border-[#F5EFE6]/15 text-sm text-[#F5F0E8] placeholder:text-[#B8AEA2]/45 focus:outline-none focus:border-[#C6865A] transition-colors"
              />
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8AEA2] block mb-1.5">
                City *
              </label>
              <input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Lahore, Gujranwala..."
                className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A]/75 border border-[#F5EFE6]/15 text-sm text-[#F5F0E8] placeholder:text-[#B8AEA2]/45 focus:outline-none focus:border-[#C6865A] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8AEA2] block mb-1.5">
              Project Notes / Links
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share target launch date, pages needed, or reference URLs..."
              className="w-full px-4 py-3 rounded-xl bg-[#0D0B0A]/75 border border-[#F5EFE6]/15 text-sm text-[#F5F0E8] placeholder:text-[#B8AEA2]/45 focus:outline-none focus:border-[#C6865A] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              data-cursor="LOCK"
              className="px-6 py-3.5 rounded-full bg-[#1C1613] border border-[#C6865A]/45 text-[#F5F0E8] text-xs font-mono uppercase tracking-[0.12em] font-semibold hover:bg-[#C6865A]/25 transition-colors"
            >
              Lock Brief Summary
            </button>
            {locked && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8FB996]">
                <CheckCircle2 className="w-4 h-4" /> Brief locked — ready to dispatch
              </span>
            )}
          </div>
        </form>

        {/* Right Column: Elevated Accent Glass LIVE ESTIMATED BRIEF PREVIEW */}
        <div className="lg:col-span-5">
          <div className="accent-glass rounded-[30px] p-7 sm:p-9 sticky top-28">
            <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-[#F5EFE6]/15">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] font-semibold">
                LIVE ESTIMATED BRIEF PREVIEW
              </span>
              <button
                type="button"
                onClick={copyBrief}
                data-cursor="COPY"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0D0B0A]/70 border border-[#C6865A]/35 text-[#F5F0E8] font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-[#D95D39] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#8FB996]" /> : <Copy className="w-3.5 h-3.5 text-[#C6865A]" />}
                {copied ? 'Copied' : 'Copy Brief'}
              </button>
            </div>

            <div className="space-y-3.5 mb-7">
              {[
                { label: 'PROJECT', val: selectedService },
                { label: 'BUDGET RANGE', val: budget },
                { label: 'TIMELINE', val: timelineDisplay },
                { label: 'EST. SERVER OVERHEAD', val: '0 PKR', highlight: true },
                {
                  label: 'CLIENT',
                  val: `${businessName || 'Pending Input'}${city ? ` · ${city}` : ''}`,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[#F5EFE6]/12"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8AEA2]">
                    {row.label}
                  </span>
                  <span
                    className={`font-mono text-xs font-semibold text-right ${
                      row.highlight ? 'text-[#8FB996]' : 'text-[#F5F0E8]'
                    }`}
                  >
                    {row.val}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="WHATSAPP ↗"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#D95D39] hover:bg-[#C6865A] text-[#F5F0E8] font-mono text-xs uppercase tracking-[0.12em] font-semibold transition-colors shadow-[0_12px_28px_rgba(217,93,57,0.3)]"
            >
              <MessageCircle className="w-4 h-4" /> SEND INSTANT WHATSAPP BRIEF
            </a>
          </div>
        </div>
      </div>

      {/* Nationwide Studio Presence Bar */}
      <div className="smoked-glass rounded-[26px] overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#F5EFE6]/12">
          {SITE_CONFIG.presenceCities.map((item) => (
            <div key={item.city} className="p-5 sm:p-6 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C6865A]" />
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#F5F0E8] font-medium">
                  {item.city}
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8FB996]">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
