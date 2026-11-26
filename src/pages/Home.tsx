import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, Check, Minus } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { HeroSculpture } from '../components/HeroSculpture';
import { TechStackSpheres, SphereFilterGroup } from '../components/TechStackSpheres';
import {
  SteelKhataPreview,
  InstaSkinSliderPreview,
  SupercarHudPreview,
} from '../components/PortfolioPreviews';
import {
  CountUpMetric,
  Magnetic,
  EDITORIAL_EASE,
  EDITORIAL_SPRING,
} from '../components/MotionPrimitives';

const SPHERE_FILTERS: SphereFilterGroup[] = [
  'All 16',
  'Frontend & Motion',
  'Backend & Cloud',
  'AI & Automation',
];

const COMPARISON_ROWS = [
  {
    criterion: 'Mobile Speed (Pakistani 4G)',
    freelancer: '4–7s sluggish WordPress themes',
    agency: 'Heavy bloated templates & trackers',
    zentra: '0.4s First Paint · 98–100 Lighthouse',
  },
  {
    criterion: 'Delivery Timeline',
    freelancer: 'Unpredictable delays',
    agency: '6–8 weeks of slow meetings',
    zentra: '4–6 working days rapid launch',
  },
  {
    criterion: 'Hosting & Maintenance',
    freelancer: 'Cheap cPanel downtime',
    agency: 'Monthly retainer lock-in fees',
    zentra: '0 PKR Cloudflare Edge overhead',
  },
  {
    criterion: 'AI & Conversion Funnel',
    freelancer: 'Generic contact form only',
    agency: 'Extra charges for ads & copy',
    zentra: 'WhatsApp routing + 1 Free AI Video Ad',
  },
  {
    criterion: 'Investment (PKR)',
    freelancer: 'Low upfront, costly rebuild later',
    agency: '150,000+ PKR agency markup',
    zentra: '15,000 – 28,000 PKR transparent build',
  },
];

export function Home() {
  const [sphereFilter, setSphereFilter] = useState<SphereFilterGroup>('All 16');
  const featuredProjects = SITE_CONFIG.projects.filter((p) => p.featuredOnHome);

  const renderShowcasePreview = (id: string) => {
    if (id === 'steelkhata-ai') return <SteelKhataPreview compact />;
    if (id === 'insta-skin-clinic') return <InstaSkinSliderPreview compact />;
    return <SupercarHudPreview compact />;
  };

  return (
    <div className="relative z-10">
      {/* FULL-BLEED EDITORIAL HERO: Monumental Anton Display + Raymarched GLSL Sculpture */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-16 lg:pt-10 lg:pb-24">
        <div className="relative flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full smoked-glass font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8AEA2] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#8FB996] animate-pulse" />
            <span>{SITE_CONFIG.location}</span>
          </motion.div>

          <div className="relative w-full py-3 sm:py-5 flex flex-col items-center justify-center overflow-visible">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="font-display uppercase text-[3.2rem] sm:text-[5.5rem] lg:text-[7.5rem] leading-[0.94] tracking-[0.01em] text-[#F5F0E8] select-none"
            >
              <span className="block">ARCHITECTS OF</span>
              <span className="block text-[#D95D39]">DIGITAL DOMINANCE</span>
            </motion.h1>

            {/* GLSL Raymarched Smooth Liquid Bronze & Obsidian Sculpture */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EDITORIAL_EASE }}
              className="-mt-6 sm:-mt-10 relative z-20 overflow-visible"
            >
              <HeroSculpture />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
            className="text-base sm:text-lg text-[#B8AEA2] max-w-2xl leading-relaxed mt-4 mb-8"
          >
            We engineer custom{' '}
            <span className="font-serif italic text-xl sm:text-2xl text-[#F5F0E8]">
              Next.js edge websites,
            </span>{' '}
            real-time AI khata software, and studio-grade commercial video ads for high-growth Pakistani brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center justify-center gap-4 mb-14"
          >
            <Magnetic strength={0.16}>
              <Link
                to="/portfolio"
                data-cursor="EXPLORE"
                className="group relative inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#D95D39] text-[#F5F0E8] text-sm font-medium overflow-hidden shadow-[0_12px_32px_rgba(217,93,57,0.35)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#C6865A] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <span className="relative z-10 inline-flex items-center gap-2">
                  Explore Live Systems <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </Magnetic>

            <Magnetic strength={0.14}>
              <Link
                to="/contact"
                data-cursor="ESTIMATE"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full smoked-glass text-[#F5F0E8] text-sm font-medium hover:border-[#C6865A]/50 transition-colors"
              >
                Estimate Your Build
              </Link>
            </Magnetic>
          </motion.div>

          {/* 4 Live Verified Metrics Strip */}
          <div className="w-full max-w-5xl smoked-glass rounded-[28px] overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F5EFE6]/12">
              {SITE_CONFIG.heroMetrics.map((m) => (
                <div key={m.label} className="py-5 px-4 text-center">
                  <div className="font-display text-2xl sm:text-4xl text-[#F5F0E8] tracking-wide">
                    <CountUpMetric
                      target={m.numericTarget}
                      prefix={m.prefix ?? ''}
                      suffix={m.suffix}
                    />
                  </div>
                  <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#B8AEA2] mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED LIVE SYSTEMS: Architectural Smoked-Glass Pedestal Showcase */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 border-t border-[#F5EFE6]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] block mb-3">
              01 // SELECTED LIVE SYSTEMS
            </span>
            <h2 className="font-display uppercase text-4xl sm:text-6xl leading-[0.95] text-[#F5F0E8]">
              BUILT FOR{' '}
              <span className="font-serif italic font-normal capitalize text-[#C6865A]">
                Velocity &amp; Conversion.
              </span>
            </h2>
          </div>

          <Link
            to="/portfolio"
            data-cursor="VIEW ALL"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F0E8] hover:text-[#D95D39] transition-colors group shrink-0"
          >
            EXPLORE PROJECTS
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => {
            const isExternal = project.liveUrl.startsWith('http');
            return (
              <motion.article
                key={project.id}
                data-cursor="VIEW ↗"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ y: -5 }}
                transition={EDITORIAL_SPRING}
                className={`group rounded-[30px] p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                  idx === 0 ? 'accent-glass' : 'smoked-glass hover:border-[#C6865A]/45'
                }`}
              >
                <div>
                  {renderShowcasePreview(project.id)}

                  <div className="mt-6 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8AEA2]">
                      {project.number} // {project.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#8FB996]/15 border border-[#8FB996]/40 text-[#8FB996] font-medium">
                      Lighthouse {project.lighthouseScore}
                    </span>
                  </div>

                  <h3 className="font-sans text-2xl font-semibold tracking-[-0.02em] text-[#F5F0E8] mt-3 mb-1.5 group-hover:text-[#C6865A] transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#C6865A] mb-3">
                    {project.clientType}
                  </p>
                  <p className="text-sm text-[#B8AEA2] leading-relaxed mb-5">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F5EFE6]/10 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#0D0B0A]/70 border border-[#F5EFE6]/12 text-[#B8AEA2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {isExternal ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#D95D39] hover:text-[#F5F0E8] transition-colors shrink-0"
                    >
                      Live <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      to={project.liveUrl}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#D95D39] hover:text-[#F5F0E8] transition-colors shrink-0"
                    >
                      Demo <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE 16-SPHERE "OUR TECHSTACK" MAGNETIC CLUSTER ARENA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="relative smoked-glass rounded-[34px] p-6 sm:p-10 overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-4 border-b border-[#F5EFE6]/12 relative z-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] block mb-1.5">
                02 // 16-SPHERE STUDIO-LIT MAGNETIC CLUSTER
              </span>
              <h2 className="font-display uppercase text-3xl sm:text-5xl leading-none text-[#F5F0E8]">
                OUR{' '}
                <span className="font-serif italic font-normal capitalize text-[#C6865A]">
                  Engineering
                </span>{' '}
                TECHSTACK
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-2xl p-1.5 md:inline-flex md:rounded-full bg-[#0D0B0A]/75 border border-[#F5EFE6]/12">
              {SPHERE_FILTERS.map((group) => {
                const active = sphereFilter === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setSphereFilter(group)}
                    data-cursor="FILTER"
                    className={`relative w-full flex items-center justify-center text-center rounded-xl py-2 px-3 text-[11px] md:w-auto md:rounded-full md:px-3.5 md:py-1.5 font-mono md:text-[10px] uppercase tracking-[0.1em] transition-colors ${
                      active ? 'text-[#F5F0E8]' : 'text-[#B8AEA2] hover:text-[#F5F0E8]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="homeSphereFilterPill"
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

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <span className="font-display uppercase text-[3.5rem] sm:text-[6.5rem] lg:text-[9rem] leading-none text-[#F5EFE6]/[0.05] select-none whitespace-nowrap">
                OUR TECHSTACK
              </span>
            </div>

            <TechStackSpheres
              filterGroup={sphereFilter}
              heightClass="h-[460px] sm:h-[520px]"
            />
          </div>

          <div className="pt-4 border-t border-[#F5EFE6]/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#B8AEA2]">
            <span>ZERO-GRAVITY CENTRAL MAGNETIC ATTRACTOR · ELASTIC COLLISIONS</span>
            <span className="text-[#8FB996]">DRAG, SCATTER OR CLICK ANY SPHERE</span>
          </div>
        </div>
      </section>

      {/* AGENCY COMPARISON MATRIX */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12">
        <div className="accent-glass rounded-[34px] p-7 sm:p-12 overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F5EFE6]/12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D95D39] block mb-2.5">
                03 // AGENCY COMPARISON MATRIX
              </span>
              <h2 className="font-display uppercase text-3xl sm:text-5xl leading-[0.96] text-[#F5F0E8]">
                WHY BRANDS SWITCH TO{' '}
                <span className="font-serif italic font-normal capitalize text-[#C6865A]">
                  Zentra Studio.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#B8AEA2] max-w-md">
              Built for Pakistani businesses demanding sub-second mobile performance and transparent PKR delivery.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <div className="min-w-[720px]">
              <div className="grid grid-cols-12 gap-4 pb-4 border-b border-[#F5EFE6]/12 items-center">
                <div className="col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8AEA2]">
                  Benchmark
                </div>
                <div className="col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8AEA2]">
                  Freelancers
                </div>
                <div className="col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8AEA2]">
                  Traditional Agencies
                </div>
                <div className="col-span-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D95D39] text-[#F5F0E8] font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8FB996]" />
                    {SITE_CONFIG.brandName}
                  </span>
                </div>
              </div>

              <div className="divide-y divide-[#F5EFE6]/10">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.criterion}
                    className="grid grid-cols-12 gap-4 py-5 items-center hover:bg-[#F5EFE6]/[0.04] transition-colors px-2 -mx-2 rounded-xl"
                  >
                    <div className="col-span-3 text-sm font-semibold text-[#F5F0E8]">
                      {row.criterion}
                    </div>
                    <div className="col-span-3 flex items-start gap-2 text-xs sm:text-sm text-[#B8AEA2]">
                      <Minus className="w-4 h-4 text-[#B8AEA2]/45 shrink-0 mt-0.5" />
                      <span>{row.freelancer}</span>
                    </div>
                    <div className="col-span-3 flex items-start gap-2 text-xs sm:text-sm text-[#B8AEA2]">
                      <Minus className="w-4 h-4 text-[#B8AEA2]/45 shrink-0 mt-0.5" />
                      <span>{row.agency}</span>
                    </div>
                    <div className="col-span-3 flex items-start gap-2 text-xs sm:text-sm font-medium text-[#F5F0E8]">
                      <span className="w-5 h-5 rounded-full bg-[#8FB996] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#0D0B0A]" />
                      </span>
                      <span>{row.zentra}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
