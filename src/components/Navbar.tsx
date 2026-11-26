import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Magnetic } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 280, damping: 32 });
  const pillScale = useTransform(smoothScroll, [0, 140], [1, 0.965]);
  const pillPaddingY = useTransform(smoothScroll, [0, 140], [8, 6]);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-5xl mx-auto flex justify-center">
        {/* Floating Smoked-Glass Pill */}
        <motion.div
          style={{
            scale: pillScale,
            paddingTop: pillPaddingY,
            paddingBottom: pillPaddingY,
          }}
          className="pointer-events-auto w-full md:w-auto flex items-center justify-between gap-3 md:gap-5 px-3.5 rounded-full bg-[#171311]/80 backdrop-blur-2xl backdrop-saturate-150 border border-[#EAE3D8]/15 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(234,227,216,0.12)]"
        >
          {/* Zentra Studio Monogram Emblem */}
          <Link to="/" data-cursor="HOME" className="flex items-center gap-2.5 pl-1 pr-2 group shrink-0">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C6865A] to-[#8F5A38] text-[#181412] font-serif italic font-semibold text-lg flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] group-hover:from-[#D94E34] group-hover:to-[#C6865A] group-hover:text-[#F5F0E8] transition-all duration-300">
              {SITE_CONFIG.brandShort[0]}
            </span>
            <span className="font-sans font-semibold text-sm tracking-[-0.02em] text-[#F5F0E8]">
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          {/* Desktop Navigation with layoutId Terracotta-Bronze Capsule */}
          <nav className="hidden md:flex items-center gap-0.5 bg-[#0D0B0A]/55 p-1 rounded-full border border-[#EAE3D8]/10">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Magnetic key={item.path} strength={0.14}>
                  <NavLink
                    to={item.path}
                    data-cursor="EXPLORE"
                    className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 block ${
                      isActive ? 'text-[#F5F0E8]' : 'text-[#A39A90] hover:text-[#F5F0E8]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D94E34] to-[#C6865A] shadow-[0_4px_16px_rgba(217,78,52,0.35)] -z-10"
                      />
                    )}
                    {item.label}
                  </NavLink>
                </Magnetic>
              );
            })}
          </nav>

          {/* Right Terracotta Crimson CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <Magnetic strength={0.16}>
              <Link
                to="/contact"
                data-cursor="START ↗"
                className="group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D94E34] text-[#F5F0E8] text-[13px] font-medium overflow-hidden shadow-[0_6px_20px_rgba(217,78,52,0.32)] border border-[#EAE3D8]/15"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#C6865A] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <span className="relative z-10 flex items-center gap-1.5">
                  Start Project
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Magnetic>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-full border border-[#EAE3D8]/15 bg-[#0D0B0A]/60 text-[#F5F0E8]"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Floating Smoked-Glass Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto md:hidden mt-2.5 max-w-5xl mx-auto rounded-3xl bg-[#171311]/95 backdrop-blur-2xl border border-[#EAE3D8]/15 shadow-[0_24px_60px_rgba(0,0,0,0.65)] p-4"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-2xl text-base font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#D94E34] text-[#F5F0E8]'
                        : 'text-[#F5F0E8] hover:bg-[#EAE3D8]/10'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-60" />
                </NavLink>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-[#EAE3D8]/10 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A39A90]">
                {SITE_CONFIG.location}
              </span>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D94E34] text-[#F5F0E8] text-xs font-medium shrink-0"
              >
                Start Project <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
