import { useEffect, useRef } from 'react';

export type SphereFinish = 'obsidian' | 'bronze' | 'glass' | 'travertine';
export type SphereCategory = 'FRONTEND' | 'BACKEND' | 'MOTION' | 'AI';

export interface TechSphereDef {
  label: string;
  radius: number;
  category: SphereCategory;
  finish: SphereFinish;
  icon:
    | 'nextjs'
    | 'react'
    | 'ts'
    | 'db'
    | 'cloud'
    | 'wind'
    | 'gsap'
    | 'motion'
    | 'ai'
    | 'chat'
    | 'node'
    | 'pg'
    | 'cube'
    | 'figma'
    | 'vercel'
    | 'chart';
}

export const AGENCY_TECH_SPHERES: TechSphereDef[] = [
  { label: 'Next.js', radius: 104, category: 'FRONTEND', finish: 'obsidian', icon: 'nextjs' },
  { label: 'React', radius: 96, category: 'FRONTEND', finish: 'bronze', icon: 'react' },
  { label: 'TypeScript', radius: 92, category: 'FRONTEND', finish: 'travertine', icon: 'ts' },
  { label: 'Supabase', radius: 88, category: 'BACKEND', finish: 'obsidian', icon: 'db' },
  { label: 'Cloudflare', radius: 88, category: 'BACKEND', finish: 'glass', icon: 'cloud' },
  { label: 'Tailwind CSS', radius: 84, category: 'FRONTEND', finish: 'travertine', icon: 'wind' },
  { label: 'GSAP', radius: 80, category: 'MOTION', finish: 'bronze', icon: 'gsap' },
  { label: 'Framer Motion', radius: 80, category: 'MOTION', finish: 'glass', icon: 'motion' },
  { label: 'AI Agents', radius: 86, category: 'AI', finish: 'bronze', icon: 'ai' },
  { label: 'WhatsApp API', radius: 82, category: 'AI', finish: 'travertine', icon: 'chat' },
  { label: 'Node.js', radius: 76, category: 'BACKEND', finish: 'obsidian', icon: 'node' },
  { label: 'PostgreSQL', radius: 74, category: 'BACKEND', finish: 'glass', icon: 'pg' },
  { label: 'Three.js / WebGL', radius: 78, category: 'MOTION', finish: 'obsidian', icon: 'cube' },
  { label: 'Figma', radius: 72, category: 'FRONTEND', finish: 'travertine', icon: 'figma' },
  { label: 'Vercel Edge', radius: 70, category: 'BACKEND', finish: 'bronze', icon: 'vercel' },
  { label: 'SEO & Analytics', radius: 68, category: 'AI', finish: 'glass', icon: 'chart' },
];

export type SphereFilterGroup =
  | 'All 16'
  | 'Frontend & Motion'
  | 'Backend & Cloud'
  | 'AI & Automation';

interface SphereBody extends TechSphereDef {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

function matchesGroup(cat: SphereCategory, group: SphereFilterGroup) {
  if (group === 'All 16') return true;
  if (group === 'Frontend & Motion') return cat === 'FRONTEND' || cat === 'MOTION';
  if (group === 'Backend & Cloud') return cat === 'BACKEND';
  if (group === 'AI & Automation') return cat === 'AI';
  return true;
}

function drawVectorIcon(
  ctx: CanvasRenderingContext2D,
  icon: TechSphereDef['icon'],
  cx: number,
  cy: number,
  s: number,
  strokeColor: string
) {
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = strokeColor;
  ctx.lineWidth = Math.max(1.3, s * 0.13);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (icon) {
    case 'nextjs': {
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.35, cy + s * 0.35);
      ctx.lineTo(cx - s * 0.35, cy - s * 0.35);
      ctx.lineTo(cx + s * 0.45, cy + s * 0.55);
      ctx.moveTo(cx + s * 0.35, cy - s * 0.35);
      ctx.lineTo(cx + s * 0.35, cy + s * 0.1);
      ctx.stroke();
      break;
    }
    case 'react': {
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.18, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 0.95, s * 0.38, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case 'ts': {
      ctx.strokeRect(cx - s * 0.78, cy - s * 0.78, s * 1.56, s * 1.56);
      ctx.font = `700 ${Math.round(s * 0.95)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TS', cx, cy + 1);
      break;
    }
    case 'db':
    case 'pg': {
      ctx.beginPath();
      ctx.ellipse(cx, cy - s * 0.42, s * 0.65, s * 0.26, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.65, cy - s * 0.42);
      ctx.lineTo(cx - s * 0.65, cy + s * 0.42);
      ctx.ellipse(cx, cy + s * 0.42, s * 0.65, s * 0.26, 0, Math.PI, 0, true);
      ctx.lineTo(cx + s * 0.65, cy - s * 0.42);
      ctx.stroke();
      break;
    }
    case 'cloud': {
      ctx.beginPath();
      ctx.arc(cx - s * 0.32, cy + s * 0.1, s * 0.38, Math.PI * 0.5, Math.PI * 1.6);
      ctx.arc(cx + s * 0.05, cy - s * 0.18, s * 0.45, Math.PI, Math.PI * 2);
      ctx.arc(cx + s * 0.42, cy + s * 0.1, s * 0.36, Math.PI * 1.4, Math.PI * 0.5);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'wind': {
      for (const dy of [-s * 0.26, s * 0.26]) {
        ctx.beginPath();
        ctx.moveTo(cx - s * 0.75, cy + dy);
        ctx.bezierCurveTo(
          cx - s * 0.25,
          cy + dy - s * 0.45,
          cx + s * 0.25,
          cy + dy + s * 0.45,
          cx + s * 0.75,
          cy + dy
        );
        ctx.stroke();
      }
      break;
    }
    case 'gsap':
    case 'motion': {
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.7, cy + s * 0.45);
      ctx.quadraticCurveTo(cx - s * 0.1, cy - s * 0.85, cx + s * 0.72, cy - s * 0.45);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + s * 0.72, cy - s * 0.45, s * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'ai': {
      const pts = [
        [0, -0.7],
        [0.65, 0],
        [0, 0.7],
        [-0.65, 0],
      ];
      ctx.beginPath();
      pts.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(cx + px * s, cy + py * s);
        else ctx.lineTo(cx + px * s, cy + py * s);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.22, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'chat': {
      ctx.beginPath();
      ctx.arc(cx, cy - s * 0.05, s * 0.7, 0.35, Math.PI * 2 - 0.15);
      ctx.lineTo(cx - s * 0.65, cy + s * 0.65);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'node':
    case 'cube': {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 - Math.PI / 6;
        const px = cx + Math.cos(ang) * s * 0.8;
        const py = cy + Math.sin(ang) * s * 0.8;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'figma': {
      ctx.beginPath();
      ctx.arc(cx - s * 0.22, cy - s * 0.32, s * 0.28, 0, Math.PI * 2);
      ctx.arc(cx + s * 0.28, cy - s * 0.32, s * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - s * 0.22, cy + s * 0.3, s * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'vercel': {
      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.72);
      ctx.lineTo(cx + s * 0.75, cy + s * 0.58);
      ctx.lineTo(cx - s * 0.75, cy + s * 0.58);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'chart': {
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.75, cy + s * 0.55);
      ctx.lineTo(cx - s * 0.2, cy + s * 0.05);
      ctx.lineTo(cx + s * 0.15, cy + s * 0.3);
      ctx.lineTo(cx + s * 0.75, cy - s * 0.55);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

export function TechStackSpheres({
  items = AGENCY_TECH_SPHERES,
  filterGroup = 'All 16',
  highlightedTech = null,
  heightClass = 'h-[460px] sm:h-[520px]',
  compact = false,
}: {
  items?: TechSphereDef[];
  filterGroup?: SphereFilterGroup;
  highlightedTech?: string | null;
  heightClass?: string;
  compact?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const filterGroupRef = useRef(filterGroup);
  const highlightedRef = useRef(highlightedTech);

  useEffect(() => {
    filterGroupRef.current = filterGroup;
  }, [filterGroup]);

  useEffect(() => {
    highlightedRef.current = highlightedTech;
  }, [highlightedTech]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 1000;
    let height = container.clientHeight || 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const computeRadius = (baseRadius: number, w: number) => {
      const t = Math.max(0, Math.min(1, (baseRadius - 68) / (104 - 68)));
      if (compact) {
        return Math.min(34, Math.max(20, (20 + t * 10) * Math.min(1.15, w / 380)));
      }
      if (w < 640) {
        // Mobile: strictly 22px–32px radii so all 16 spheres fit cleanly inside 460px height
        const microScale = w < 340 ? w / 340 : 1;
        return (22 + t * 10) * microScale;
      }
      // Desktop: 36px–56px radii scaled smoothly for arena width
      const desktopScale = Math.min(1, w / 1060);
      return (36 + t * 20) * Math.max(0.78, desktopScale);
    };

    const bodies: SphereBody[] = items.map((item, idx) => {
      const angle = (idx / items.length) * Math.PI * 2;
      const ringDist = compact ? 70 : width < 640 ? 78 + (idx % 3) * 26 : 145 + (idx % 3) * 42;
      return {
        ...item,
        x: width * 0.5 + Math.cos(angle) * ringDist,
        y: height * 0.5 + Math.sin(angle) * (ringDist * 0.58),
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        r: computeRadius(item.radius, width),
        phase: idx * 0.7,
      };
    });

    const resize = () => {
      width = container.clientWidth || 1000;
      height = container.clientHeight || 520;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const b of bodies) {
        b.r = computeRadius(b.radius, width);
      }
    };
    resize();

    let grabbedIdx: number | null = null;
    let pointer = { x: -999, y: -999, vx: 0, vy: 0, active: false };

    const getLocal = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onPointerDown = (e: PointerEvent) => {
      const pt = getLocal(e);
      for (let i = bodies.length - 1; i >= 0; i--) {
        const b = bodies[i];
        if (Math.hypot(pt.x - b.x, pt.y - b.y) <= b.r) {
          grabbedIdx = i;
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      }

      // Click shockwave scatter
      for (const b of bodies) {
        const dx = b.x - pt.x;
        const dy = b.y - pt.y;
        const dist = Math.max(28, Math.hypot(dx, dy));
        const force = Math.min(14, 720 / dist);
        b.vx += (dx / dist) * force;
        b.vy += (dy / dist) * force;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const pt = getLocal(e);
      const pvx = pt.x - pointer.x;
      const pvy = pt.y - pointer.y;
      pointer = { x: pt.x, y: pt.y, vx: pvx, vy: pvy, active: true };

      if (grabbedIdx !== null) {
        const b = bodies[grabbedIdx];
        b.x = pt.x;
        b.y = pt.y;
        b.vx = Math.max(-18, Math.min(18, pvx * 0.85));
        b.vy = Math.max(-18, Math.min(18, pvy * 0.85));
      } else {
        for (const b of bodies) {
          const dx = b.x - pt.x;
          const dy = b.y - pt.y;
          const dist = Math.hypot(dx, dy);
          const minDist = b.r + 48;
          if (dist > 0.1 && dist < minDist) {
            const push = ((minDist - dist) / minDist) * 1.65;
            b.vx += (dx / dist) * push;
            b.vy += (dy / dist) * push;
          }
        }
      }
    };

    const onPointerUp = () => {
      grabbedIdx = null;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      grabbedIdx = null;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', resize);

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;

      // Central Zero-Gravity Magnetic Spring Attractor + Gentle Breathing
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (i === grabbedIdx) continue;

        const targetX = cx + Math.cos(time * 0.45 + b.phase) * (compact ? 18 : 34);
        const targetY = cy + Math.sin(time * 0.38 + b.phase) * (compact ? 10 : 22);

        b.vx += (targetX - b.x) * 0.0022;
        b.vy += (targetY - b.y) * 0.0028;

        b.vx *= 0.968;
        b.vy *= 0.968;

        b.x += b.vx;
        b.y += b.vy;

        // Soft arena padding containment
        const pad = 10;
        if (b.x - b.r < pad) {
          b.x = pad + b.r;
          b.vx = Math.abs(b.vx) * 0.8;
        } else if (b.x + b.r > width - pad) {
          b.x = width - pad - b.r;
          b.vx = -Math.abs(b.vx) * 0.8;
        }

        if (b.y - b.r < pad) {
          b.y = pad + b.r;
          b.vy = Math.abs(b.vy) * 0.8;
        } else if (b.y + b.r > height - pad) {
          b.y = height - pad - b.r;
          b.vy = -Math.abs(b.vy) * 0.8;
        }
      }

      // Elastic Sphere-Sphere Collisions (Multiple relaxation passes) + Strict Boundary Clamp
      const clampBody = (b: SphereBody) => {
        const pad = 10;
        const minX = b.r + pad;
        const maxX = Math.max(minX, width - b.r - pad);
        const minY = b.r + pad;
        const maxY = Math.max(minY, height - b.r - pad);

        if (b.x < minX) {
          b.x = minX;
          b.vx = Math.abs(b.vx) * 0.78;
        } else if (b.x > maxX) {
          b.x = maxX;
          b.vx = -Math.abs(b.vx) * 0.78;
        }

        if (b.y < minY) {
          b.y = minY;
          b.vy = Math.abs(b.vy) * 0.78;
        } else if (b.y > maxY) {
          b.y = maxY;
          b.vy = -Math.abs(b.vy) * 0.78;
        }
      };

      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);
            const minDist = a.r + b.r + 4;

            if (dist > 0.001 && dist < minDist) {
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = minDist - dist;

              if (i !== grabbedIdx && j !== grabbedIdx) {
                a.x -= nx * overlap * 0.5;
                a.y -= ny * overlap * 0.5;
                b.x += nx * overlap * 0.5;
                b.y += ny * overlap * 0.5;
              } else if (i === grabbedIdx) {
                b.x += nx * overlap;
                b.y += ny * overlap;
              } else {
                a.x -= nx * overlap;
                a.y -= ny * overlap;
              }

              if (pass === 0) {
                const rvx = b.vx - a.vx;
                const rvy = b.vy - a.vy;
                const velNormal = rvx * nx + rvy * ny;
                if (velNormal < 0) {
                  const impulse = -(1 + 0.84) * velNormal * 0.5;
                  if (i !== grabbedIdx) {
                    a.vx -= impulse * nx;
                    a.vy -= impulse * ny;
                  }
                  if (j !== grabbedIdx) {
                    b.vx += impulse * nx;
                    b.vy += impulse * ny;
                  }
                }
              }
            }
          }
        }

        for (const b of bodies) {
          clampBody(b);
        }
      }

      const activeGroup = filterGroupRef.current;
      const activeTech = highlightedRef.current?.toLowerCase() ?? null;

      // Sort so highlighted spheres render cleanly on top
      const sorted = [...bodies].sort((a, b) => {
        const aMatch =
          matchesGroup(a.category, activeGroup) &&
          (!activeTech || a.label.toLowerCase().includes(activeTech));
        const bMatch =
          matchesGroup(b.category, activeGroup) &&
          (!activeTech || b.label.toLowerCase().includes(activeTech));
        return Number(aMatch) - Number(bMatch);
      });

      for (const b of sorted) {
        const groupMatch = matchesGroup(b.category, activeGroup);
        const techMatch = activeTech ? b.label.toLowerCase().includes(activeTech) : true;
        const isHighlighted = groupMatch && techMatch;
        const isExplicitFocus = activeTech ? b.label.toLowerCase().includes(activeTech) : activeGroup !== 'All 16' && groupMatch;

        ctx.save();
        ctx.globalAlpha = isHighlighted ? 1 : 0.3;

        // Ambient Soft Contact Shadow
        const shadowGrad = ctx.createRadialGradient(
          b.x + b.r * 0.12,
          b.y + b.r * 0.2,
          b.r * 0.4,
          b.x + b.r * 0.12,
          b.y + b.r * 0.2,
          b.r * 1.24
        );
        shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.52)');
        shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.arc(b.x + b.r * 0.12, b.y + b.r * 0.2, b.r * 1.24, 0, Math.PI * 2);
        ctx.fill();

        // 4 Realistic Studio Material Finishes
        if (b.finish === 'obsidian') {
          // 1. Anodized Matte Obsidian (#161311) with metallic satin sheen & bronze rim
          const g = ctx.createRadialGradient(
            b.x - b.r * 0.35,
            b.y - b.r * 0.35,
            b.r * 0.05,
            b.x,
            b.y,
            b.r
          );
          g.addColorStop(0, '#362E2A');
          g.addColorStop(0.55, '#161311');
          g.addColorStop(0.92, '#0B0908');
          g.addColorStop(1, '#2B1F18');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();

          // Warm Bronze Rim Arc
          const rimGrad = ctx.createLinearGradient(
            b.x - b.r,
            b.y - b.r,
            b.x + b.r,
            b.y + b.r
          );
          rimGrad.addColorStop(0, 'rgba(212, 154, 106, 0.55)');
          rimGrad.addColorStop(0.5, 'rgba(234, 227, 216, 0.1)');
          rimGrad.addColorStop(1, 'rgba(198, 134, 90, 0.32)');
          ctx.strokeStyle = isExplicitFocus ? '#D94E34' : rimGrad;
          ctx.lineWidth = isExplicitFocus ? 2.5 : 1.25;
          ctx.stroke();
        } else if (b.finish === 'bronze') {
          // 2. Brushed Champagne Bronze (#C88A5B -> #5E3A22) with anisotropic studio band
          const g = ctx.createLinearGradient(
            b.x - b.r * 0.9,
            b.y - b.r * 0.9,
            b.x + b.r * 0.9,
            b.y + b.r * 0.9
          );
          g.addColorStop(0, '#F3D7BC');
          g.addColorStop(0.28, '#C88A5B');
          g.addColorStop(0.58, '#8E5A36');
          g.addColorStop(0.84, '#5E3A22');
          g.addColorStop(1, '#B87C4F');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();

          // Soft anisotropic studio reflection arc
          const sheen = ctx.createRadialGradient(
            b.x - b.r * 0.32,
            b.y - b.r * 0.36,
            0,
            b.x - b.r * 0.2,
            b.y - b.r * 0.2,
            b.r * 0.85
          );
          sheen.addColorStop(0, 'rgba(255, 246, 234, 0.42)');
          sheen.addColorStop(0.6, 'rgba(255, 246, 234, 0.04)');
          sheen.addColorStop(1, 'rgba(0, 0, 0, 0.2)');
          ctx.fillStyle = sheen;
          ctx.fill();

          ctx.strokeStyle = isExplicitFocus ? '#F5F0E8' : 'rgba(247, 242, 234, 0.42)';
          ctx.lineWidth = isExplicitFocus ? 2.5 : 1.1;
          ctx.stroke();
        } else if (b.finish === 'glass') {
          // 3. Frosted Smoked Glass (rgba(234, 227, 216, 0.14)) with crisp inner Fresnel ring
          const g = ctx.createRadialGradient(
            b.x - b.r * 0.3,
            b.y - b.r * 0.3,
            b.r * 0.1,
            b.x,
            b.y,
            b.r
          );
          g.addColorStop(0, 'rgba(234, 227, 216, 0.24)');
          g.addColorStop(0.65, 'rgba(234, 227, 216, 0.12)');
          g.addColorStop(1, 'rgba(198, 134, 90, 0.22)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();

          // Crisp outer specular ring + inner caustic ring
          ctx.strokeStyle = isExplicitFocus ? '#D94E34' : 'rgba(234, 227, 216, 0.42)';
          ctx.lineWidth = isExplicitFocus ? 2.5 : 1.25;
          ctx.stroke();

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * 0.86, Math.PI * 1.05, Math.PI * 1.75);
          ctx.stroke();
        } else {
          // 4. Warm Travertine Ceramic (#EAE3D8 -> #9E9384)
          const g = ctx.createRadialGradient(
            b.x - b.r * 0.32,
            b.y - b.r * 0.34,
            b.r * 0.08,
            b.x,
            b.y,
            b.r
          );
          g.addColorStop(0, '#F7F3EC');
          g.addColorStop(0.55, '#EAE3D8');
          g.addColorStop(0.92, '#B6AA9A');
          g.addColorStop(1, '#9E9384');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = isExplicitFocus ? '#D94E34' : 'rgba(255, 255, 255, 0.5)';
          ctx.lineWidth = isExplicitFocus ? 2.5 : 1;
          ctx.stroke();
        }

        // Ink & Icon contrast per finish
        const darkText = b.finish === 'travertine' || b.finish === 'bronze';
        const fg = darkText ? '#181412' : '#F5F0E8';
        const subFg = darkText ? 'rgba(24, 20, 18, 0.62)' : 'rgba(234, 227, 216, 0.64)';

        // Custom Vector Icon Emblem + Bold Plus Jakarta Sans Skill Name + JetBrains Mono Tag
        const iconSize = Math.max(8, b.r * 0.22);
        drawVectorIcon(ctx, b.icon, b.x, b.y - b.r * 0.27, iconSize, fg);

        const titleSize = Math.max(9, Math.min(13, Math.round(b.r * 0.21)));
        ctx.fillStyle = fg;
        ctx.font = `600 ${titleSize}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.label, b.x, b.y + b.r * 0.09, b.r * 1.65);

        if (!compact && b.r >= 34) {
          const tagSize = Math.max(7, Math.min(9, Math.round(b.r * 0.14)));
          ctx.fillStyle = subFg;
          ctx.font = `500 ${tagSize}px "JetBrains Mono", monospace`;
          ctx.fillText(b.category, b.x, b.y + b.r * 0.36);
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', resize);
    };
  }, [items, compact]);

  return (
    <div ref={containerRef} className={`relative w-full ${heightClass}`}>
      <canvas
        ref={canvasRef}
        data-cursor="BOUNCE"
        className="w-full h-full block touch-none"
      />
    </div>
  );
}
