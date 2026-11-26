import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OrbitalPlanet {
  id: string;
  label: string;
  tag: string;
  finish: 'obsidian' | 'travertine' | 'bronze' | 'glass';
  radius: number;
  semiMajor: number;
  semiMinor: number;
  inclination: number;
  tiltZ: number;
  angularSpeed: number;
  angle: number;
  // Active 3D coordinates
  x: number;
  y: number;
  z: number;
  // Slingshot free-flight state
  slingshot: boolean;
  vx: number;
  vy: number;
  vz: number;
  screenX: number;
  screenY: number;
  screenR: number;
}

const PLANET_DEFS: Array<
  Pick<
    OrbitalPlanet,
    | 'id'
    | 'label'
    | 'tag'
    | 'finish'
    | 'radius'
    | 'semiMajor'
    | 'semiMinor'
    | 'inclination'
    | 'tiltZ'
    | 'angularSpeed'
    | 'angle'
  >
> = [
  {
    id: 'nextjs',
    label: 'Next.js',
    tag: '0.4s EDGE',
    finish: 'obsidian',
    radius: 26,
    semiMajor: 132,
    semiMinor: 68,
    inclination: 0.34,
    tiltZ: -0.18,
    angularSpeed: 0.48,
    angle: 0.3,
  },
  {
    id: 'react',
    label: 'React',
    tag: '60FPS UI',
    finish: 'travertine',
    radius: 23,
    semiMajor: 102,
    semiMinor: 54,
    inclination: -0.42,
    tiltZ: 0.25,
    angularSpeed: -0.64,
    angle: 1.9,
  },
  {
    id: 'supabase',
    label: 'Supabase',
    tag: 'REAL-TIME DB',
    finish: 'bronze',
    radius: 24,
    semiMajor: 156,
    semiMinor: 78,
    inclination: 0.22,
    tiltZ: 0.36,
    angularSpeed: 0.36,
    angle: 3.1,
  },
  {
    id: 'tailwind',
    label: 'Tailwind',
    tag: 'ZERO BLOAT',
    finish: 'glass',
    radius: 21,
    semiMajor: 118,
    semiMinor: 60,
    inclination: 0.55,
    tiltZ: -0.4,
    angularSpeed: -0.52,
    angle: 4.5,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    tag: 'AI ORBIT',
    finish: 'bronze',
    radius: 25,
    semiMajor: 146,
    semiMinor: 72,
    inclination: -0.28,
    tiltZ: -0.1,
    angularSpeed: 0.42,
    angle: 5.4,
  },
];

function computeOrbitPosition(p: OrbitalPlanet, angle: number) {
  const lx = Math.cos(angle) * p.semiMajor;
  const lz = Math.sin(angle) * p.semiMinor;
  // Tilt by inclination (X) then tiltZ (Z)
  const y1 = -lz * Math.sin(p.inclination);
  const z1 = lz * Math.cos(p.inclination);
  const x2 = lx * Math.cos(p.tiltZ) - y1 * Math.sin(p.tiltZ);
  const y2 = lx * Math.sin(p.tiltZ) + y1 * Math.cos(p.tiltZ);
  return { x: x2, y: y2, z: z1 };
}

export function ContactGravityWell() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<{ label: string; tag: string }>({
    label: 'Core Well',
    tag: 'DRAG TO SLINGSHOT',
  });
  const selectedIdRef = useRef<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 440;
    let height = container.clientHeight || 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || 440;
      height = container.clientHeight || 360;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new ResizeObserver(() => {
      requestAnimationFrame(resize);
    });
    observer.observe(container);

    const planets: OrbitalPlanet[] = PLANET_DEFS.map((d) => {
      const p: OrbitalPlanet = {
        ...d,
        x: 0,
        y: 0,
        z: 0,
        slingshot: false,
        vx: 0,
        vy: 0,
        vz: 0,
        screenX: width * 0.5,
        screenY: height * 0.5,
        screenR: d.radius,
      };
      const pos = computeOrbitPosition(p, p.angle);
      p.x = pos.x;
      p.y = pos.y;
      p.z = pos.z;
      return p;
    });

    let grabbedIdx: number | null = null;
    let grabMoved = false;
    const pointer = { x: width * 0.5, y: height * 0.5, nx: 0, ny: 0, sx: 0, sy: 0, prevX: 0, prevY: 0 };

    const getLocal = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onPointerDown = (e: PointerEvent) => {
      const pt = getLocal(e);
      pointer.prevX = pt.x;
      pointer.prevY = pt.y;
      grabMoved = false;

      // Hit-test sorted front-to-back
      const sorted = planets
        .map((p, idx) => ({ p, idx }))
        .sort((a, b) => b.p.z - a.p.z);

      for (const { p, idx } of sorted) {
        if (Math.hypot(pt.x - p.screenX, pt.y - p.screenY) <= p.screenR + 8) {
          grabbedIdx = idx;
          p.slingshot = true;
          p.vx = 0;
          p.vy = 0;
          p.vz = 0;
          selectedIdRef.current = p.id;
          setSelectedNode({ label: p.label, tag: p.tag });
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const pt = getLocal(e);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.nx = (pt.x / Math.max(1, width) - 0.5) * 2;
      pointer.ny = (pt.y / Math.max(1, height) - 0.5) * 2;

      if (grabbedIdx !== null) {
        const dx = pt.x - pointer.prevX;
        const dy = pt.y - pointer.prevY;
        if (Math.hypot(dx, dy) > 2) grabMoved = true;

        const p = planets[grabbedIdx];
        const scaleFit = Math.min(width / 420, height / 360);
        const cx = width * 0.5;
        const cy = height * 0.48;

        p.x = (pt.x - cx) / Math.max(0.65, scaleFit);
        p.y = (pt.y - cy) / Math.max(0.65, scaleFit);
        p.z = 24;
        p.vx = Math.max(-14, Math.min(14, dx * 0.72));
        p.vy = Math.max(-14, Math.min(14, dy * 0.72));
        p.vz = (Math.random() - 0.5) * 1.5;
      }

      pointer.prevX = pt.x;
      pointer.prevY = pt.y;
    };

    const onPointerUp = () => {
      if (grabbedIdx !== null && !grabMoved) {
        // Quick tap highlights sphere & gives gentle orbital kick
        const p = planets[grabbedIdx];
        p.vx = -p.y * 0.04;
        p.vy = p.x * 0.04;
      }
      grabbedIdx = null;
    };

    const onPointerLeave = () => {
      pointer.nx = 0;
      pointer.ny = 0;
      grabbedIdx = null;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      pointer.sx += (pointer.nx - pointer.sx) * 0.08;
      pointer.sy += (pointer.ny - pointer.sy) * 0.08;

      const scaleFit = Math.max(0.68, Math.min(1.05, Math.min(width / 410, height / 350)));
      const cx = width * 0.5;
      const cy = height * 0.48;
      const fov = 480;

      const tiltPitch = 0.76 + pointer.sy * 0.14;
      const tiltYaw = pointer.sx * 0.18;

      const project3D = (wx: number, wy: number, wz: number) => {
        // Apply interactive parallax yaw & pitch
        const cyaw = Math.cos(tiltYaw);
        const syaw = Math.sin(tiltYaw);
        const x1 = wx * cyaw + wz * syaw;
        const z1 = -wx * syaw + wz * cyaw;

        const cp = Math.cos(pointer.sy * 0.14);
        const sp = Math.sin(pointer.sy * 0.14);
        const y2 = wy * cp - z1 * sp;
        const z2 = wy * sp + z1 * cp;

        const sx = x1 * scaleFit;
        const sy = y2 * scaleFit;
        const sz = z2 * scaleFit;
        const persp = fov / (fov - sz);

        return {
          x: cx + sx * persp,
          y: cy + sy * persp,
          z: sz,
          persp,
        };
      };

      // 1. Warped 3D Spacetime Gravity-Well Wireframe Grid
      const gridRings = [42, 74, 108, 144, 182];
      const wellDepth = 96;
      const wellTilt = Math.sin(tiltPitch);
      const bendX = pointer.sx * 24;
      const bendY = pointer.sy * 14;

      const evalWellPoint = (r: number, a: number) => {
        const px = Math.cos(a) * r;
        const pz = Math.sin(a) * r;
        // Funnel dip + subtle pointer warp
        const distPointer = Math.hypot(px - bendX * 2.2, pz - bendY * 2.2);
        const pointerDip = 14 * Math.exp(-(distPointer * distPointer) / 6500);
        const funnelY = wellDepth * (1 / (0.35 + (r * r) / 4800)) - 20 + pointerDip;
        const tiltedY = funnelY * 0.72 + pz * wellTilt * 0.42;
        const tiltedZ = pz * Math.cos(tiltPitch * 0.65);
        return project3D(px, tiltedY, tiltedZ);
      };

      ctx.save();
      ctx.strokeStyle = 'rgba(198, 134, 90, 0.22)';
      ctx.lineWidth = 1;

      for (const r of gridRings) {
        ctx.beginPath();
        const segs = 56;
        for (let i = 0; i <= segs; i++) {
          const pt = evalWellPoint(r, (i / segs) * Math.PI * 2);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // 12 Radial Spacetime Spokes dipping into the gravity funnel
      ctx.strokeStyle = 'rgba(198, 134, 90, 0.16)';
      for (let s = 0; s < 12; s++) {
        const a = (s / 12) * Math.PI * 2 + time * 0.04;
        ctx.beginPath();
        for (let step = 0; step <= 14; step++) {
          const r = 18 + (step / 14) * 166;
          const pt = evalWellPoint(r, a);
          if (step === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 2. Rotating 1px Bronze Orbital Rings around Central Core
      for (const ringCfg of [
        { r: 58, rx: 0.45, ry: time * 0.55, alpha: 0.45 },
        { r: 44, rx: -0.62, ry: -time * 0.82, alpha: 0.55 },
      ]) {
        ctx.save();
        ctx.strokeStyle = `rgba(198, 134, 90, ${ringCfg.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const rx0 = Math.cos(a) * ringCfg.r;
          const rz0 = Math.sin(a) * ringCfg.r;
          const y1 = -rz0 * Math.sin(ringCfg.rx);
          const z1 = rz0 * Math.cos(ringCfg.rx);
          const x2 = rx0 * Math.cos(ringCfg.ry) + z1 * Math.sin(ringCfg.ry);
          const z2 = -rx0 * Math.sin(ringCfg.ry) + z1 * Math.cos(ringCfg.ry);
          const pt = project3D(x2, y1, z2);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // 3. Update Keplerian Orbits & Slingshot Inverse-Square Gravity Physics
      for (let i = 0; i < planets.length; i++) {
        const p = planets[i];
        p.angle += p.angularSpeed * 0.016;
        const targetPos = computeOrbitPosition(p, p.angle);

        if (i === grabbedIdx) continue;

        if (p.slingshot) {
          // Inverse-square gravitational pull F = G * M / r^2 toward central well (0,0,0)
          const distSq = Math.max(950, p.x * p.x + p.y * p.y + p.z * p.z);
          const dist = Math.sqrt(distSq);
          const gravityMag = 4600 / distSq;

          p.vx += (-p.x / dist) * gravityMag;
          p.vy += (-p.y / dist) * gravityMag;
          p.vz += (-p.z / dist) * gravityMag * 0.6;

          // Gentle restoring blend toward Keplerian orbital ellipse + damping
          p.vx += (targetPos.x - p.x) * 0.0045;
          p.vy += (targetPos.y - p.y) * 0.0045;
          p.vz += (targetPos.z - p.z) * 0.0045;

          p.vx *= 0.972;
          p.vy *= 0.972;
          p.vz *= 0.972;

          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;

          // Settle smoothly back into pure orbital track once energy dissipates near track
          const speed = Math.hypot(p.vx, p.vy, p.vz);
          const err = Math.hypot(targetPos.x - p.x, targetPos.y - p.y, targetPos.z - p.z);
          if (speed < 0.28 && err < 6) {
            p.slingshot = false;
          }
        } else {
          p.x = targetPos.x;
          p.y = targetPos.y;
          p.z = targetPos.z;
        }
      }

      // 4. Depth-Sort Core + 5 Orbital Spheres (far to near)
      const coreProj = project3D(0, 0, 0);
      const pulse = 0.85 + Math.sin(time * 2.6) * 0.15;

      type DrawEntry =
        | { kind: 'core'; z: number }
        | { kind: 'planet'; z: number; planet: OrbitalPlanet; proj: ReturnType<typeof project3D> };

      const entries: DrawEntry[] = [{ kind: 'core', z: coreProj.z }];
      for (const p of planets) {
        const proj = project3D(p.x, p.y, p.z);
        p.screenX = proj.x;
        p.screenY = proj.y;
        p.screenR = p.radius * scaleFit * proj.persp;
        entries.push({ kind: 'planet', z: proj.z, planet: p, proj });
      }
      entries.sort((a, b) => a.z - b.z);

      for (const entry of entries) {
        if (entry.kind === 'core') {
          // Pulsing Golden-Terracotta Core (#FFB347 inner + #D94E34 bloom)
          const bloomR = 64 * scaleFit * pulse;
          const bloom = ctx.createRadialGradient(
            coreProj.x,
            coreProj.y,
            4,
            coreProj.x,
            coreProj.y,
            bloomR
          );
          bloom.addColorStop(0, 'rgba(255, 179, 71, 0.95)');
          bloom.addColorStop(0.28, 'rgba(217, 78, 52, 0.62)');
          bloom.addColorStop(0.65, 'rgba(217, 78, 52, 0.16)');
          bloom.addColorStop(1, 'rgba(217, 78, 52, 0)');
          ctx.fillStyle = bloom;
          ctx.beginPath();
          ctx.arc(coreProj.x, coreProj.y, bloomR, 0, Math.PI * 2);
          ctx.fill();

          const coreR = 16 * scaleFit * pulse;
          const coreGrad = ctx.createRadialGradient(
            coreProj.x - coreR * 0.3,
            coreProj.y - coreR * 0.3,
            1,
            coreProj.x,
            coreProj.y,
            coreR
          );
          coreGrad.addColorStop(0, '#FFF4DA');
          coreGrad.addColorStop(0.45, '#FFB347');
          coreGrad.addColorStop(1, '#D94E34');
          ctx.fillStyle = coreGrad;
          ctx.beginPath();
          ctx.arc(coreProj.x, coreProj.y, coreR, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const { planet: p, proj } = entry;
          const r = p.screenR;
          const depthAlpha = Math.max(0.55, Math.min(1, 0.78 + (proj.z / 260) * 0.24));
          const isSelected = selectedIdRef.current === p.id;

          ctx.save();
          ctx.globalAlpha = depthAlpha;

          // Subtle elliptical trajectory line on selected or slingshot sphere
          if (p.slingshot || isSelected) {
            ctx.strokeStyle = isSelected
              ? 'rgba(255, 179, 71, 0.55)'
              : 'rgba(217, 78, 52, 0.35)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(coreProj.x, coreProj.y);
            ctx.lineTo(proj.x, proj.y);
            ctx.stroke();
          }

          // Studio-lit sphere finish
          const g = ctx.createRadialGradient(
            proj.x - r * 0.34,
            proj.y - r * 0.34,
            r * 0.08,
            proj.x,
            proj.y,
            r
          );

          if (p.finish === 'obsidian') {
            g.addColorStop(0, '#3C322E');
            g.addColorStop(0.6, '#161311');
            g.addColorStop(1, '#090807');
          } else if (p.finish === 'travertine') {
            g.addColorStop(0, '#F7F3EC');
            g.addColorStop(0.6, '#EAE3D8');
            g.addColorStop(1, '#9E9384');
          } else if (p.finish === 'bronze') {
            g.addColorStop(0, '#F4D9C0');
            g.addColorStop(0.5, '#C6865A');
            g.addColorStop(1, '#5E3A22');
          } else {
            g.addColorStop(0, 'rgba(234, 227, 216, 0.32)');
            g.addColorStop(0.7, 'rgba(234, 227, 216, 0.14)');
            g.addColorStop(1, 'rgba(198, 134, 90, 0.25)');
          }

          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = isSelected
            ? '#FFB347'
            : p.finish === 'obsidian' || p.finish === 'glass'
            ? 'rgba(234, 227, 216, 0.35)'
            : 'rgba(255, 255, 255, 0.45)';
          ctx.lineWidth = isSelected ? 2 : 1;
          ctx.stroke();

          // Crisp label inside sphere
          const darkText = p.finish === 'travertine' || p.finish === 'bronze';
          ctx.fillStyle = darkText ? '#181412' : '#F5F0E8';
          const fontSize = Math.max(8, Math.min(11, Math.round(r * 0.38)));
          ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.label, proj.x, proj.y, r * 1.75);

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-cursor="SLINGSHOT"
      className="relative w-full h-full select-none overflow-hidden cursor-grab active:cursor-grabbing"
    >
      <canvas ref={canvasRef} className="block w-full h-full touch-none" />

      {/* Subtle Corner Gravity-Well Telemetry HUD */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-full bg-[#171311]/80 backdrop-blur-md border border-[#F5EFE6]/15 font-mono text-[9px] uppercase tracking-[0.12em] text-[#C6865A]">
          3D GRAVITY WELL
        </span>

        <AnimatePresence mode="wait">
          <motion.span
            key={selectedNode.label}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16 }}
            className="px-2.5 py-1 rounded-full bg-[#171311]/80 backdrop-blur-md border border-[#C6865A]/40 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F5F0E8]"
          >
            {selectedNode.label} · <span className="text-[#8FB996]">{selectedNode.tag}</span>
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-[#B8AEA2]/75">
        <span>KEPLERIAN ORBITAL FIELD</span>
        <span>FLING ANY NODE</span>
      </div>
    </div>
  );
}
