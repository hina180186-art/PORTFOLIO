import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, ArrowUpRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Magnetic } from './MotionPrimitives';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative z-10 bg-[#0D0B0A] text-[#F5F0E8] pt-24 pb-12 mt-28 border-t border-[#EAE3D8]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-16 border-b border-[#EAE3D8]/12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171311] border border-[#C6865A]/40 text-[#EAE3D8] font-mono text-[11px] uppercase tracking-[0.14em] mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8FB996] animate-pulse" />
              {SITE_CONFIG.availability}
            </div>

            <h2 className="font-sans text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.03] text-[#F5F0E8] mb-6">
              Ready to build a system that{' '}
              <span className="font-serif italic font-normal text-[#C6865A]">
                commands your category?
              </span>
            </h2>

            <p className="text-[#B8AEA2] text-base sm:text-lg max-w-xl leading-relaxed mb-9">
              Bespoke Next.js websites, AI khata &amp; inventory dashboards, and studio-grade AI commercial spots engineered for ambitious Pakistani businesses.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Magnetic strength={0.16}>
                <Link
                  to="/contact"
                  data-cursor="BOOK ↗"
                  className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D94E34] text-[#F5F0E8] text-sm font-medium overflow-hidden shadow-[0_10px_28px_rgba(217,78,52,0.32)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#C6865A] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    Book Your Build <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </Magnetic>

              <button
                type="button"
                onClick={copyEmail}
                data-cursor="COPY"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#171311] hover:bg-[#EAE3D8]/10 border border-[#EAE3D8]/15 text-xs font-mono uppercase tracking-[0.12em] text-[#EAE3D8] transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#8FB996]" /> : <Copy className="w-4 h-4 text-[#C6865A]" />}
                {copied ? 'Email Copied' : SITE_CONFIG.email}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-10 lg:pt-2">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A39A90] mb-5">
                Directory
              </h3>
              <ul className="space-y-3.5 text-sm text-[#EAE3D8]/85">
                <li>
                  <Link to="/" className="hover:text-[#D94E34] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="hover:text-[#D94E34] transition-colors">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#D94E34] transition-colors">
                    Services &amp; PKR
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#D94E34] transition-colors">
                    About Studio
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#D94E34] transition-colors">
                    Contact Estimator
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A39A90] mb-5">
                Flagship Systems
              </h3>
              <ul className="space-y-3.5 text-sm text-[#EAE3D8]/75">
                {SITE_CONFIG.projects.map((p) => (
                  <li key={p.id}>
                    {p.liveUrl.startsWith('http') ? (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#C6865A] transition-colors"
                      >
                        {p.title}
                        <ArrowUpRight className="w-3 h-3 opacity-60" />
                      </a>
                    ) : (
                      <Link to={p.liveUrl} className="hover:text-[#C6865A] transition-colors">
                        {p.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A39A90]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Engineered for Speed.
          </p>
          <p className="inline-flex items-center gap-2 text-[#EAE3D8]/80">
            <MapPin className="w-3.5 h-3.5 text-[#8FB996]" />
            {SITE_CONFIG.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
