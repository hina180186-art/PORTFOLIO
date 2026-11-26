import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { TechStackSpheres, SphereFilterGroup } from '../components/TechStackSpheres';
import { RevealLine, EDITORIAL_EASE, EDITORIAL_SPRING } from '../components/MotionPrimitives';

const SPHERE_FILTERS: SphereFilterGroup[] = [
  'All 16',
  'Frontend & Motion',
  'Backend & Cloud',
  'AI & Automation',
];

const QUICK_HIGHLIGHTS = [
  'Next.js',
  'React',
  'TypeScript',
  'Supabase',
  'Cloudflare',
  'GSAP',
  'AI Agents',
  'Three.js / WebGL',
];

const WORKFLOW_CARDS = [
  {
    code: '01 // THE AUDIT & BLUEPRINT',
    title: 'Precision Discovery',
    desc: 'We benchmark local market competitors, mobile 4G latency, and WhatsApp conversion bottlenecks before designing a single frame.',
    accent: false,
  },
  {
    code: '02 // EDGE DEVELOPMENT & AI INTEGRATION',
    title: 'Zero-Bloat Engineering',
    desc: 'Custom React/Next.js codebases paired with Supabase cloud ledgers, GSAP choreography, and AI-produced video commercials.',
    accent: true,
  },
  {
    code: '03 // LAUNCH & CONTINUOUS OPTIMIZATION',
    title: 'Autonomous Ownership',
    desc: 'Deployed globally on Cloudflare & Vercel edge nodes—giving you 98–100 Lighthouse scores and 0 PKR monthly hosting fees.',
    accent: false,
  },
];

export function About() {
  const [filterGroup, setFilterGroup] = useState<SphereFilterGroup>('All 16');
  const [activeTech, setActiveTech] = useState<string | null>(null);

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-20">
      {/* Split Editorial Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20">
        <div className="lg:col-span-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] block mb-3">
            04 // ABOUT {SITE_CONFIG.brandShort}
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.94] text-[#F5F0E8] mb-7">
            <RevealLine>SENIOR CODE CRAFT</RevealLine>
            <RevealLine delay={0.08}>
              MEETS <span className="text-[#D95D39]">AI VELOCITY.</span>
            </RevealLine>
          </h1>

          <div className="flex flex-wrap gap-3.5">
            <Link
              to="/portfolio"
              data-cursor="EXPLORE"
              className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D95D39] text-[#F5F0E8] text-sm font-medium overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#C6865A] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              <span className="relative z-10 inline-flex items-center gap-2">
                Inspect Live Work <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
            <Link
              to="/contact"
              data-cursor="BOOK ↗"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full smoked-glass text-[#F5F0E8] text-sm font-medium hover:border-[#C6865A]/50 transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>

        {/* Elevated Accent Glass Philosophy Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EDITORIAL_EASE }}
          className="lg:col-span-5"
        >
          <div className="accent-glass rounded-[28px] p-7 sm:p-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D95D39] font-semibold block mb-3">
              STUDIO MANIFESTO
            </span>
            <p className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-snug text-[#F5F0E8] mb-5">
              “We don’t build websites; we build high-performance digital infrastructure.”
            </p>
            <p className="text-sm text-[#B8AEA2] leading-relaxed mb-5">
              Ambitious Pakistani businesses shouldn’t settle for slow WordPress themes or 8-week agency bottlenecks. We combine senior full-stack code with AI visual speed to launch category-leading software in days.
            </p>
            <div className="pt-4 border-t border-[#F5EFE6]/15 flex items-center justify-between">
              <span className="font-serif italic text-xl text-[#F5F0E8]">
                Our Philosophy
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] font-semibold">
                Brushed Bronze Standard
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 16-Sphere Interactive Physics Arena */}
      <section className="smoked-glass rounded-[32px] p-6 sm:p-10 mb-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-4 border-b border-[#F5EFE6]/12">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] block mb-1">
              INTERACTIVE 3D STACK · 16 STUDIO SPHERES
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-4xl text-[#F5F0E8]">
              MAGNETIC{' '}
              <span className="font-serif italic font-normal capitalize text-[#C6865A]">
                Engineering
              </span>{' '}
              CLUSTER
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-1.5 rounded-2xl p-1.5 md:inline-flex md:rounded-full bg-[#0D0B0A]/75 border border-[#F5EFE6]/12">
            {SPHERE_FILTERS.map((group) => {
              const active = filterGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => {
                    setFilterGroup(group);
                    setActiveTech(null);
                  }}
                  data-cursor="FILTER"
                  className={`relative w-full flex items-center justify-center text-center rounded-xl py-2 px-3 text-[11px] md:w-auto md:rounded-full md:px-3.5 md:py-1.5 font-mono md:text-[10px] uppercase tracking-[0.1em] transition-colors ${
                    active ? 'text-[#F5F0E8]' : 'text-[#B8AEA2] hover:text-[#F5F0E8]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="aboutSphereFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl md:rounded-full bg-gradient-to-r from-[#D95D39] to-[#C6865A] -z-10"
                    />
                  )}
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        <TechStackSpheres
          filterGroup={filterGroup}
          highlightedTech={activeTech}
          heightClass="h-[460px] sm:h-[520px]"
        />

        <div className="pt-5 mt-4 border-t border-[#F5EFE6]/10 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8AEA2]">
            FOCUS SPHERE:
          </span>
          <div className="flex flex-wrap gap-2">
            {QUICK_HIGHLIGHTS.map((tech) => {
              const active = activeTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setActiveTech(active ? null : tech)}
                  data-cursor="SELECT"
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.1em] border transition-colors ${
                    active
                      ? 'bg-[#D95D39] text-[#F5F0E8] border-[#D95D39]'
                      : 'bg-[#0D0B0A]/70 text-[#F5F0E8]/80 border-[#F5EFE6]/15 hover:border-[#C6865A]'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Column Smoked-Glass Studio Standards Timeline */}
      <div>
        <div className="mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] block mb-2">
            // EXECUTION STANDARDS
          </span>
          <h2 className="font-display uppercase text-3xl sm:text-5xl text-[#F5F0E8]">
            STUDIO{' '}
            <span className="font-serif italic font-normal capitalize text-[#C6865A]">
              Engineering
            </span>{' '}
            WORKFLOW
          </h2>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 inset-x-10 h-[1px] bg-gradient-to-r from-[#C6865A]/20 via-[#C6865A] to-[#C6865A]/20 z-0"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {WORKFLOW_CARDS.map((card, i) => (
              <motion.div
                key={card.code}
                whileHover={{ y: -4 }}
                transition={EDITORIAL_SPRING}
                className={`rounded-[28px] p-7 sm:p-8 flex flex-col justify-between ${
                  card.accent ? 'accent-glass' : 'smoked-glass'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-5 h-5 rounded-full bg-[#C6865A] border-2 border-[#0D0B0A] shadow-sm" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8FB996]">
                      STAGE 0{i + 1}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D95D39] font-semibold block mb-2">
                    {card.code}
                  </span>
                  <h3 className="font-sans text-xl font-semibold tracking-[-0.02em] text-[#F5F0E8] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#B8AEA2] leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
