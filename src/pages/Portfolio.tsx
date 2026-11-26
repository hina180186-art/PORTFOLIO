import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG, ProjectFilterCategory } from '../config/site';
import { RevealLine, EDITORIAL_EASE, EDITORIAL_SPRING } from '../components/MotionPrimitives';
import {
  SteelKhataPreview,
  InstaSkinSliderPreview,
  ApexArenaPreview,
  SupercarHudPreview,
  RoyalMeridianPreview,
} from '../components/PortfolioPreviews';

const CATEGORIES: Array<'All Systems' | ProjectFilterCategory> = [
  'All Systems',
  'AI & SaaS ERP',
  'Luxury Business Sites',
  '3D & Motion',
];

function renderProjectPreview(id: string) {
  switch (id) {
    case 'steelkhata-ai':
      return <SteelKhataPreview />;
    case 'insta-skin-clinic':
      return <InstaSkinSliderPreview />;
    case 'apex-arena-gym':
      return <ApexArenaPreview />;
    case 'valkyrie-scrollytelling':
      return <SupercarHudPreview />;
    case 'the-royal-meridian':
      return <RoyalMeridianPreview />;
    default:
      return null;
  }
}

export function Portfolio() {
  const [activeTab, setActiveTab] = useState<'All Systems' | ProjectFilterCategory>(
    'All Systems'
  );

  const filtered =
    activeTab === 'All Systems'
      ? SITE_CONFIG.projects
      : SITE_CONFIG.projects.filter((p) => p.category === activeTab);

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-20">
      {/* Hero & Filter Bar */}
      <div className="max-w-4xl mb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A] block mb-3">
          02 // PORTFOLIO &amp; PRODUCTION CASE STUDIES
        </span>
        <h1 className="font-display uppercase text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.94] text-[#F5F0E8] mb-5">
          <RevealLine>SELECTED PRODUCTION</RevealLine>
          <RevealLine delay={0.08}>
            <span className="text-[#D95D39]">ARCHIVE</span>{' '}
            <span className="font-serif italic font-normal capitalize text-[#F5F0E8]">
              — Live Systems.
            </span>
          </RevealLine>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EDITORIAL_EASE }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#B8AEA2]"
        >
          HIGH-IMPACT CODE, VERIFIED LIVE SPEED.
        </motion.p>
      </div>

      {/* Category Filter Pills + Live Count */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full smoked-glass">
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveTab(cat)}
                data-cursor="SELECT"
                className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? 'text-[#F5F0E8]' : 'text-[#B8AEA2] hover:text-[#F5F0E8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D95D39] to-[#C6865A] -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full smoked-glass font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F0E8]">
          <span className="w-2 h-2 rounded-full bg-[#8FB996]" />
          <span>SYSTEMS</span>
          <span className="px-2 py-0.5 rounded-full bg-[#C6865A]/25 border border-[#C6865A]/45 text-[#F5F0E8] font-semibold">
            0{filtered.length}
          </span>
        </div>
      </div>

      {/* Alternating Multi-Layered Smoked-Glass Case Study Rows */}
      <motion.div layout className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const isExternal = project.liveUrl.startsWith('http');
            const flip = idx % 2 === 1;

            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                whileHover={{ y: -3 }}
                transition={EDITORIAL_SPRING}
                className={`group rounded-[32px] p-6 sm:p-9 transition-colors ${
                  idx === 0 ? 'accent-glass' : 'smoked-glass hover:border-[#C6865A]/45'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Smoked Glass Device Preview Pedestal */}
                  <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : 'lg:order-1'}`}>
                    {renderProjectPreview(project.id)}
                  </div>

                  {/* Case Study Architectural Details */}
                  <div
                    className={`lg:col-span-7 flex flex-col justify-between ${
                      flip ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#C6865A]/20 border border-[#C6865A]/40 text-[#F5F0E8] font-semibold">
                            CASE {project.number}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6865A]">
                            {project.category}
                          </span>
                        </div>

                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] px-3 py-1 rounded-full bg-[#8FB996]/15 border border-[#8FB996]/45 text-[#8FB996] font-medium">
                          Lighthouse {project.lighthouseScore}
                        </span>
                      </div>

                      <h2 className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F5F0E8] mb-1.5">
                        {project.title}
                      </h2>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B8AEA2] mb-4">
                        {project.clientType}
                      </p>
                      <p className="text-sm sm:text-base text-[#B8AEA2] leading-relaxed mb-6">
                        {project.summary}
                      </p>

                      {/* Structured Bottleneck & Engineering Fix */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="p-4 sm:p-5 rounded-2xl bg-[#0D0B0A]/65 border border-[#F5EFE6]/12">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D95D39] font-semibold block mb-2">
                            THE BOTTLENECK
                          </span>
                          <p className="text-xs sm:text-sm text-[#B8AEA2] leading-relaxed">
                            {project.challenge}
                          </p>
                        </div>

                        <div className="p-4 sm:p-5 rounded-2xl bg-[#0D0B0A]/65 border border-[#F5EFE6]/12">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8FB996] font-semibold block mb-2">
                            OUR ENGINEERING FIX
                          </span>
                          <p className="text-xs sm:text-sm text-[#B8AEA2] leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#F5EFE6]/12 flex flex-wrap items-center justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F5F0E8]">
                          <CheckCircle2 className="w-4 h-4 text-[#8FB996] shrink-0" />
                          <span>{project.metric}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#0D0B0A]/75 border border-[#F5EFE6]/12 text-[#B8AEA2]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {isExternal ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="VIEW ↗"
                          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1C1613]/85 hover:bg-[#D95D39] text-[#F5F0E8] border border-[#C6865A]/45 text-xs sm:text-sm font-medium transition-colors shrink-0"
                        >
                          Launch Live System <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : (
                        <Link
                          to={project.liveUrl}
                          data-cursor="VIEW ↗"
                          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1C1613]/85 hover:bg-[#D95D39] text-[#F5F0E8] border border-[#C6865A]/45 text-xs sm:text-sm font-medium transition-colors shrink-0"
                        >
                          Launch Live System <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
