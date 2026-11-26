export type ProjectFilterCategory =
  | 'AI & SaaS ERP'
  | 'Luxury Business Sites'
  | '3D & Motion';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  clientType: string;
  category: ProjectFilterCategory;
  metric: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  liveUrl: string;
  accentColor: string;
  lighthouseScore: string;
  featuredOnHome?: boolean;
}

export interface ServicePackage {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  priceOneOff: string;
  priceRetainer: string;
  turnaround: string;
  description: string;
  deliverables: string[];
}

export const SITE_CONFIG = {
  brandName: 'Zentra Studio',
  brandShort: 'ZENTRA',
  tagline: 'Senior Web Engineering & AI Digital Systems for High-Growth Pakistani Brands.',
  location: 'Lahore · Karachi · Islamabad · Gujranwala',
  email: 'hello@zentrastudio.pk',
  whatsappNumber: '923000000000',
  availability: 'Accepting 4 Flagship Builds This Month',

  heroMetrics: [
    { label: 'LIGHTHOUSE', value: '99/100', numericTarget: 99, suffix: '/100' },
    { label: 'FLAGSHIPS', value: '12+', numericTarget: 12, suffix: '+' },
    { label: 'TURNAROUND', value: '4–7 DAYS', numericTarget: 7, prefix: '4–', suffix: ' DAYS' },
    { label: 'HOSTING', value: '0 PKR', numericTarget: 0, suffix: ' PKR' },
  ],

  projects: [
    {
      id: 'steelkhata-ai',
      number: '01',
      title: 'SteelKhata AI',
      clientType: 'Multi-Branch Industrial Pipe & Tube Enterprise',
      category: 'AI & SaaS ERP',
      metric: '1,000+ SKUs & 5,000+ Dealer Accounts Managed',
      summary:
        'Camera-first scan-to-khata inventory, dual-mode cash/credit billing, and automated end-of-day ledger reconciliation engineered for multi-branch steel wholesale operations.',
      challenge:
        'Manual register billing across 500–1,000+ stainless steel SKUs caused stock mismatches and slow dealer invoicing across multiple yards.',
      solution:
        'Built a custom Next.js + Supabase cloud ERP with instant SKU search, automated return tracking, and real-time khata balances.',
      stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
      liveUrl: 'https://github.com/hina180186-art/khata',
      accentColor: '#C6865A',
      lighthouseScore: '98/100',
      featuredOnHome: true,
    },
    {
      id: 'insta-skin-clinic',
      number: '02',
      title: 'Insta Skin Clinic',
      clientType: 'Aesthetic Dermatology & Laser Center',
      category: 'Luxury Business Sites',
      metric: '+3.4x Direct WhatsApp Appointment Conversions',
      summary:
        'High-trust clinical flagship featuring interactive Before/After acne scar comparison sliders, animated treatment metrics, and one-tap WhatsApp consultation booking.',
      challenge:
        'Patients hesitated to book high-ticket laser treatments without seeing verifiable local transformation proof on mobile.',
      solution:
        'Engineered an interactive touch-drag Before/After slider paired with sub-second Cloudflare edge delivery and instant WhatsApp routing.',
      stack: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Cloudflare Pages'],
      liveUrl: 'https://insta-skin-clinic.pages.dev',
      accentColor: '#D94E34',
      lighthouseScore: '99/100',
      featuredOnHome: true,
    },
    {
      id: 'apex-arena-gym',
      number: '03',
      title: 'Apex Arena Gym',
      clientType: 'Performance Fitness & Strength Club',
      category: 'Luxury Business Sites',
      metric: '0.4s First Contentful Paint on 4G Mobile',
      summary:
        'Kinetic membership showcase with interactive transformation programs, trainer rosters, and friction-free trial pass booking.',
      challenge:
        'Local fitness clubs relied on static Instagram pages with no structured membership funnel or class timetable.',
      solution:
        'Crafted a mobile-first conversion site deployed on Cloudflare Workers with zero recurring cPanel fees.',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://apex-arena-gym.hina180186.workers.dev',
      accentColor: '#C6865A',
      lighthouseScore: '100/100',
      featuredOnHome: false,
    },
    {
      id: 'valkyrie-scrollytelling',
      number: '04',
      title: '600-Frame Supercar Scrollytelling',
      clientType: 'Automotive & Luxury Product Launch',
      category: '3D & Motion',
      metric: '60 FPS Cinema Canvas Scrubbing Across 600 Frames',
      summary:
        'Apple-style scroll-choreographed product reveal scrubbing through 600 high-resolution rendered frames with synchronized HUD telemetry callouts.',
      challenge:
        'Rendering 600 sequential frames without lag or memory spikes on mid-range smartphones.',
      solution:
        'Built a custom HTML5 Canvas frame-preloading pipeline driven by GSAP ScrollTrigger for silky-smooth scroll inertia.',
      stack: ['HTML5 Canvas', 'GSAP ScrollTrigger', 'React', 'Vercel Edge'],
      liveUrl: 'https://car-demo-omega.vercel.app',
      accentColor: '#D94E34',
      lighthouseScore: '96/100',
      featuredOnHome: true,
    },
    {
      id: 'the-royal-meridian',
      number: '05',
      title: 'The Royal Meridian Palace',
      clientType: 'Luxury Wedding & Grand Banquet Venue',
      category: 'Luxury Business Sites',
      metric: 'Instant Event Date & Hall Capacity Inquiry Funnel',
      summary:
        'Editorial hospitality showcase designed for high-budget wedding venues, featuring interactive hall capacity previews, menu tiers, and direct event manager booking.',
      challenge:
        'High-value wedding clients needed immediate clarity on guest capacity, decor themes, and date availability before visiting.',
      solution:
        'Designed a choreographed Framer Motion showcase with zero-backend edge speed and pre-filled WhatsApp event briefs.',
      stack: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Cloudflare Pages'],
      liveUrl: '/contact',
      accentColor: '#C6865A',
      lighthouseScore: '99/100',
      featuredOnHome: false,
    },
  ] as ProjectItem[],

  services: [
    {
      id: 'custom-web',
      code: '01',
      title: 'Custom Coded Business Websites',
      subtitle: 'React / Next.js Edge Architecture — Zero WordPress Bloat',
      priceOneOff: '15,000 – 28,000 PKR',
      priceRetainer: '12,000 PKR / mo (Growth + SEO)',
      turnaround: '4–6 DAYS',
      description:
        'Hand-engineered, ultra-fast websites built to convert Pakistani mobile traffic into paying WhatsApp and phone leads—hosted on Cloudflare’s global edge network with zero monthly server fees.',
      deliverables: [
        'Custom Responsive UI/UX + Kinetic Animations',
        '1 Free Custom AI Video Ad Included',
        'Direct WhatsApp Lead Routing & Google Maps SEO',
        '98+ Google PageSpeed Score & SSL Security',
      ],
    },
    {
      id: 'ai-systems',
      code: '02',
      title: 'AI Business Dashboards & Khata Systems',
      subtitle: 'Custom Inventory, Billing & WhatsApp Automation',
      priceOneOff: '45,000 – 120,000 PKR',
      priceRetainer: '18,000 PKR / mo (Support & AI)',
      turnaround: '10–18 DAYS',
      description:
        'Tailored web software for wholesalers, clinics, gyms, and multi-branch traders—replacing messy paper registers with real-time cloud inventory, automated invoicing, and AI insights.',
      deliverables: [
        'Multi-Branch Inventory, Cash & Credit Ledger',
        'Role-Based Staff & Admin Dashboards',
        'Automated Daily EOD Reports & Customer Receipts',
        'Cloud Database Backup & Staff Training',
      ],
    },
    {
      id: 'ai-ads-motion',
      code: '03',
      title: 'AI Commercial Video Ads Pack',
      subtitle: 'Scroll-Stopping Meta, TikTok & YouTube Creatives',
      priceOneOff: '5,000 PKR',
      priceRetainer: '15,000 PKR / mo (Weekly Ad Engine)',
      turnaround: '48 HOURS',
      description:
        'High-contrast AI visual commercials, product showcases, and voiceover ads paired with dedicated campaign landing pages engineered to lower your cost per lead.',
      deliverables: [
        '5 Custom Scripted AI Video Ads (Vertical + Feed)',
        'Urdu / English Studio Voiceover & Sound Design',
        'High-Converting Ad Campaign Landing Page',
        '48-Hour Rapid Delivery',
      ],
    },
  ] as ServicePackage[],

  presenceCities: [
    { city: 'LAHORE', status: 'ON-SITE' },
    { city: 'KARACHI', status: 'ON-SITE' },
    { city: 'ISLAMABAD', status: 'ON-SITE' },
    { city: 'GUJRANWALA', status: 'HEADQUARTERS' },
  ],
};
