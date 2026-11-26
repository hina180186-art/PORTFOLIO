import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export type GyroPrismMode = 'oneOff' | 'one-off' | 'retainer';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedQuad {
  kind: 'quad';
  z: number;
  pts: Array<{ x: number; y: number }>;
  fill: string;
  stroke: string;
  lineWidth: number;
  alpha: number;
}

interface ProjectedDot {
  kind: 'dot';
  z: number;
  x: number;
  y: number;
  r: number;
  color: string;
  glow: number;
}

type RenderPrimitive = ProjectedQuad | ProjectedDot;

function rotateVec(v: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Z rotation
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  const x1 = v.x * cz - v.y * sz;
  const y1 = v.x * sz + v.y * cz;
  const z1 = v.z;

  // Y rotation
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x2 = x1 * cy + z1 * sy;
  const y2 = y1;
  const z2 = -x1 * sy + z1 * cy;

  // X rotation
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const x3 = x2;
  const y3 = y2 * cx - z2 * sx;
  const z3 = y2 * sx + z2 * cx;

  return { x: x3, y: y3, z: z3 };
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function dot(a: Vec3, b: Vec3) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function shadeRingMaterial(
  material: 'bronze' | 'travertine' | 'obsidian',
  n: Vec3,
  light: Vec3,
  segIdx: number
): { fill: string; stroke: string } {
  const ndotl = Math.max(0, dot(n, light));
  const half = normalize({ x: light.x, y: light.y, z: light.z + 1.0 });
  const spec = Math.pow(Math.max(0, dot(n, half)), material === 'obsidian' ? 64 : 32);
  const rim = Math.pow(1 - Math.max(0, Math.abs(n.z)), 2.2);

  if (material === 'bronze') {
    // Precision-machined Brushed Warm Bronze (#C6865A -> #5E3A22) with studio specular
    const grain = Math.sin(segIdx * 1.7) * 6;
    const baseR = 94 + (198 - 94) * (0.28 + 0.72 * ndotl) + grain;
    const baseG = 58 + (134 - 58) * (0.28 + 0.72 * ndotl) + grain * 0.6;
    const baseB = 34 + (90 - 34) * (0.28 + 0.72 * ndotl) + grain * 0.4;
    const r = Math.min(255, Math.max(0, Math.round(baseR + spec * 115 + rim * 28)));
    const g = Math.min(255, Math.max(0, Math.round(baseG + spec * 96 + rim * 20)));
    const b = Math.min(255, Math.max(0, Math.round(baseB + spec * 72 + rim * 12)));
    return {
      fill: `rgb(${r},${g},${b})`,
      stroke: `rgba(245, 223, 198, ${0.14 + spec * 0.45})`,
    };
  }

  if (material === 'travertine') {
    // Warm Travertine Stone / Matte Ivory (#EAE3D8 -> #8C8275) with subtle mineral grain
    const grain = ((segIdx * 19) % 7) - 3;
    const baseR = 140 + (234 - 140) * (0.34 + 0.66 * ndotl) + grain;
    const baseG = 130 + (227 - 130) * (0.34 + 0.66 * ndotl) + grain;
    const baseB = 117 + (216 - 117) * (0.34 + 0.66 * ndotl) + grain;
    const r = Math.min(255, Math.max(0, Math.round(baseR + spec * 45)));
    const g = Math.min(255, Math.max(0, Math.round(baseG + spec * 42)));
    const b = Math.min(255, Math.max(0, Math.round(baseB + spec * 38)));
    return {
      fill: `rgb(${r},${g},${b})`,
      stroke: `rgba(245, 240, 232, ${0.15 + spec * 0.3})`,
    };
  }

  // Smoked Obsidian Glass (#1C1715 with #F5DFC6 rim reflections)
  const lit = 0.25 + 0.75 * ndotl;
  const r = Math.min(255, Math.round(28 * lit + spec * 145 + rim * 76));
  const g = Math.min(255, Math.round(23 * lit + spec * 126 + rim * 64));
  const b = Math.min(255, Math.round(21 * lit + spec * 108 + rim * 52));
  return {
    fill: `rgba(${r},${g},${b},0.88)`,
    stroke: `rgba(245, 223, 198, ${0.22 + rim * 0.45 + spec * 0.35})`,
  };
}

export function GyroPrismCore({ mode = 'oneOff' }: { mode?: GyroPrismMode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const isRetainer = mode === 'retainer';
  const modeFactorRef = useRef(isRetainer ? 1 : 0);

  // User drag pitch/yaw & momentum inertia
  const userRotRef = useRef({ rx: 0.22, ry: -0.35, vx: 0, vy: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const mouseTiltRef = useRef({ x: 0.2, y: -0.25, tx: 0.2, ty: -0.25 });

  // Floating telemetry badges 3D parallax springs
  const badgeX = useMotionValue(0);
  const badgeY = useMotionValue(0);
  const smoothBadgeX = useSpring(badgeX, { stiffness: 180, damping: 24 });
  const smoothBadgeY = useSpring(badgeY, { stiffness: 180, damping: 24 });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let size = Math.min(container.clientWidth || 420, 460);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      size = Math.min(container.clientWidth || 420, 460);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    // 18 orbiting micro-particles along outer orbital wire
    const particles = Array.from({ length: 18 }, (_, i) => ({
      angle: (i / 18) * Math.PI * 2,
      speed: 0.35 + (i % 4) * 0.14,
      tiltA: 0.42 + (i % 3) * 0.32,
      tiltB: (i % 5) * 0.48 - 0.8,
      size: i % 3 === 0 ? 2.4 : 1.5,
    }));

    let rafId = 0;
    let time = 0;
    const targetRetainer = isRetainer ? 1 : 0;

    const render = () => {
      // Smoothly interpolate mode reactivity (speed & core glow)
      modeFactorRef.current += (targetRetainer - modeFactorRef.current) * 0.05;
      const mf = modeFactorRef.current;
      const dt = 0.016 * (1 + mf * 0.72);
      time += dt;

      ctx.clearRect(0, 0, size, size);

      // Update momentum inertia when not actively dragging
      const uRot = userRotRef.current;
      if (!dragRef.current.active) {
        uRot.rx += uRot.vx;
        uRot.ry += uRot.vy;
        uRot.vx *= 0.94;
        uRot.vy *= 0.94;
      }

      // Smooth mouse camera/light parallax
      const mt = mouseTiltRef.current;
      mt.x += (mt.tx - mt.x) * 0.08;
      mt.y += (mt.ty - mt.y) * 0.08;

      const cx = size * 0.5;
      // Continuous smooth levitation (±8px scaled to canvas)
      const floatY = Math.sin(time * 1.45) * (size >= 360 ? 8 : 5);
      const cy = size * 0.5 + floatY;

      // Scale all 3D radii strictly within 72% of canvas diameter (outermost radius <= 0.345 * size)
      const maxOuterRadius = size * 0.335;
      const outerR = maxOuterRadius * 0.94;
      const midR = maxOuterRadius * 0.77;
      const innerR = maxOuterRadius * 0.61;
      const orbitalR = maxOuterRadius * 1.03; // ~71% diameter with wire

      const fov = size * 2.4;
      const project = (v: Vec3) => {
        const scale = fov / (fov - v.z);
        return { x: cx + v.x * scale, y: cy + v.y * scale };
      };

      const light = normalize({
        x: 0.62 + mt.x * 0.48,
        y: -0.72 + mt.y * 0.42,
        z: 0.75,
      });

      const globalRx = uRot.rx + mt.y * 0.22;
      const globalRy = uRot.ry + mt.x * 0.24;

      const primitives: RenderPrimitive[] = [];

      // Helper to tessellate a 3D machined gimbal band into Z-depth-sorted quads
      const addGimbalRing = (
        radius: number,
        bandWidth: number,
        thickness: number,
        ringRx: number,
        ringRy: number,
        ringRz: number,
        material: 'bronze' | 'travertine' | 'obsidian',
        segments: number
      ) => {
        const rOut = radius;
        const rIn = radius - bandWidth;
        const halfT = thickness * 0.5;

        const xform = (pt: Vec3) => {
          const local = rotateVec(pt, ringRx, ringRy, ringRz);
          return rotateVec(local, globalRx, globalRy, 0);
        };

        for (let i = 0; i < segments; i++) {
          const a0 = (i / segments) * Math.PI * 2;
          const a1 = ((i + 1) / segments) * Math.PI * 2;
          const ca0 = Math.cos(a0);
          const sa0 = Math.sin(a0);
          const ca1 = Math.cos(a1);
          const sa1 = Math.sin(a1);

          // 4 profiles per segment: front face, back face, outer bevel wall, inner bevel wall
          const f0Out = xform({ x: ca0 * rOut, y: sa0 * rOut, z: halfT });
          const f1Out = xform({ x: ca1 * rOut, y: sa1 * rOut, z: halfT });
          const f1In = xform({ x: ca1 * rIn, y: sa1 * rIn, z: halfT });
          const f0In = xform({ x: ca0 * rIn, y: sa0 * rIn, z: halfT });

          const b0Out = xform({ x: ca0 * rOut, y: sa0 * rOut, z: -halfT });
          const b1Out = xform({ x: ca1 * rOut, y: sa1 * rOut, z: -halfT });
          const b1In = xform({ x: ca1 * rIn, y: sa1 * rIn, z: -halfT });
          const b0In = xform({ x: ca0 * rIn, y: sa0 * rIn, z: -halfT });

          const emitQuad = (p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3) => {
            const n = normalize(cross(sub(p1, p0), sub(p2, p0)));
            // Keep both sides if obsidian glass, otherwise cull backfaces
            if (material !== 'obsidian' && n.z < -0.05) return;
            const zAvg = (p0.z + p1.z + p2.z + p3.z) * 0.25;
            const shaded = shadeRingMaterial(material, n.z < 0 ? { x: -n.x, y: -n.y, z: -n.z } : n, light, i);
            primitives.push({
              kind: 'quad',
              z: zAvg,
              pts: [project(p0), project(p1), project(p2), project(p3)],
              fill: shaded.fill,
              stroke: shaded.stroke,
              lineWidth: 0.7,
              alpha: 1,
            });
          };

          emitQuad(f0Out, f1Out, f1In, f0In); // Front rim
          emitQuad(b0In, b1In, b1Out, b0Out); // Back rim
          emitQuad(b0Out, b1Out, f1Out, f0Out); // Outer machined wall
          emitQuad(f0In, f1In, b1In, b0In); // Inner bevel wall
        }
      };

      // 1. Outer Gimbal Ring: Brushed Warm Bronze rotating smoothly on X/Z
      addGimbalRing(
        outerR,
        size * 0.022,
        size * 0.02,
        0.55 + time * 0.34,
        0.18,
        time * 0.22,
        'bronze',
        68
      );

      // 2. Middle Gimbal Ring: Warm Travertine Stone counter-rotating on diagonal axis
      addGimbalRing(
        midR,
        size * 0.019,
        size * 0.017,
        -0.75 - time * 0.28,
        0.65 + time * 0.42,
        -0.4,
        'travertine',
        60
      );

      // 3. Inner Gimbal Ring: Smoked Obsidian Glass rotating rapidly along Y-axis
      addGimbalRing(
        innerR,
        size * 0.016,
        size * 0.015,
        0.35,
        time * 0.92,
        0.82,
        'obsidian',
        52
      );

      // 4. Fine Orbital Hairline Track (1px translucent bronze wire)
      const wireSegs = 80;
      ctx.save();
      ctx.strokeStyle = 'rgba(198, 134, 90, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= wireSegs; i++) {
        const a = (i / wireSegs) * Math.PI * 2;
        const wp = rotateVec(
          rotateVec({ x: Math.cos(a) * orbitalR, y: Math.sin(a) * orbitalR, z: 0 }, 0.92, 0.28 + time * 0.08, 0.3),
          globalRx,
          globalRy,
          0
        );
        const proj = project(wp);
        if (i === 0) ctx.moveTo(proj.x, proj.y);
        else ctx.lineTo(proj.x, proj.y);
      }
      ctx.stroke();
      ctx.restore();

      // 5. Micro-particles drifting around core
      for (const pt of particles) {
        const a = pt.angle + time * pt.speed;
        const p3 = rotateVec(
          rotateVec({ x: Math.cos(a) * (orbitalR * 0.95), y: Math.sin(a) * (orbitalR * 0.95), z: 0 }, pt.tiltA, pt.tiltB, 0),
          globalRx,
          globalRy,
          0
        );
        const proj = project(p3);
        primitives.push({
          kind: 'dot',
          z: p3.z,
          x: proj.x,
          y: proj.y,
          r: pt.size,
          color: pt.size > 2 ? '#F2994A' : '#EAE3D8',
          glow: 0.55 + mf * 0.35,
        });
      }

      // 6. Central Luminous Terracotta-Amber Octahedron Crystal Core
      const crysR = size * 0.118;
      const crysRx = time * (0.55 + mf * 0.65);
      const crysRy = time * (0.95 + mf * 0.9);
      const crysRz = Math.sin(time * 0.7) * 0.25;

      const rawVerts: Vec3[] = [
        { x: 0, y: -crysR * 1.18, z: 0 }, // 0: Top Apex
        { x: crysR, y: 0, z: 0 },          // 1: Right
        { x: 0, y: 0, z: crysR },          // 2: Front
        { x: -crysR, y: 0, z: 0 },         // 3: Left
        { x: 0, y: 0, z: -crysR },         // 4: Back
        { x: 0, y: crysR * 1.18, z: 0 },  // 5: Bottom Apex
      ];

      const verts = rawVerts.map((v) =>
        rotateVec(rotateVec(v, crysRx, crysRy, crysRz), globalRx, globalRy, 0)
      );

      const faces = [
        [0, 1, 2],
        [0, 2, 3],
        [0, 3, 4],
        [0, 4, 1],
        [5, 2, 1],
        [5, 3, 2],
        [5, 4, 3],
        [5, 1, 4],
      ];

      // Radial volumetric bloom right behind crystal center
      const coreBloomRadius = size * (0.19 + mf * 0.05);
      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, coreBloomRadius);
      coreGrad.addColorStop(0, `rgba(242, 153, 74, ${0.42 + mf * 0.22})`);
      coreGrad.addColorStop(0.45, `rgba(217, 78, 52, ${0.32 + mf * 0.2})`);
      coreGrad.addColorStop(1, 'rgba(217, 78, 52, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreBloomRadius, 0, Math.PI * 2);
      ctx.fill();

      for (const [i0, i1, i2] of faces) {
        const v0 = verts[i0];
        const v1 = verts[i1];
        const v2 = verts[i2];
        const n = normalize(cross(sub(v1, v0), sub(v2, v0)));
        const zAvg = (v0.z + v1.z + v2.z) * 0.333;
        const ndotl = Math.max(0, dot(n.z < 0 ? { x: -n.x, y: -n.y, z: -n.z } : n, light));
        const half = normalize({ x: light.x, y: light.y, z: light.z + 1 });
        const spec = Math.pow(Math.max(0, dot(n, half)), 26);

        // Blend Terracotta Crimson (#D94E34) -> Warm Amber Gold (#F2994A)
        const r = Math.min(255, Math.round(165 + ndotl * 85 + spec * 45 + mf * 18));
        const g = Math.min(255, Math.round(52 + ndotl * 108 + spec * 85));
        const b = Math.min(255, Math.round(34 + ndotl * 46 + spec * 60));

        primitives.push({
          kind: 'quad',
          z: zAvg,
          pts: [project(v0), project(v1), project(v2)],
          fill: `rgba(${r},${g},${b},${n.z >= 0 ? 0.9 : 0.42})`,
          stroke: `rgba(255, 226, 188, ${0.35 + spec * 0.55})`,
          lineWidth: 1,
          alpha: 1,
        });
      }

      // Painter's algorithm Z-depth sort (far to near)
      primitives.sort((a, b) => a.z - b.z);

      for (const prim of primitives) {
        if (prim.kind === 'quad') {
          ctx.fillStyle = prim.fill;
          ctx.strokeStyle = prim.stroke;
          ctx.lineWidth = prim.lineWidth;
          ctx.beginPath();
          prim.pts.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.save();
          ctx.globalAlpha = prim.glow;
          ctx.fillStyle = prim.color;
          ctx.beginPath();
          ctx.arc(prim.x, prim.y, prim.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [isRetainer]);

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG 3D"
      onPointerDown={(e) => {
        dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        mouseTiltRef.current.tx = nx * 0.85;
        mouseTiltRef.current.ty = ny * 0.85;
        badgeX.set(nx * -9);
        badgeY.set(ny * -9);

        if (dragRef.current.active) {
          const dx = e.clientX - dragRef.current.lastX;
          const dy = e.clientY - dragRef.current.lastY;
          userRotRef.current.ry += dx * 0.011;
          userRotRef.current.rx += dy * 0.011;
          userRotRef.current.vy = dx * 0.008;
          userRotRef.current.vx = dy * 0.008;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
        }
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerLeave={() => {
        mouseTiltRef.current.tx = 0.2;
        mouseTiltRef.current.ty = -0.25;
        badgeX.set(0);
        badgeY.set(0);
        dragRef.current.active = false;
      }}
      className="relative w-full max-w-[460px] aspect-square mx-auto flex items-center justify-center select-none cursor-grab active:cursor-grabbing overflow-visible"
    >
      {/* Subtle Ambient Behind-Core Obsidian-Terracotta Bloom */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute w-64 h-64 rounded-full blur-3xl transition-opacity duration-500 ${
          isRetainer ? 'opacity-80' : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(217,78,52,0.38) 0%, rgba(198,134,90,0.22) 50%, transparent 75%)',
        }}
      />

      <canvas ref={canvasRef} className="relative z-10 block touch-none" />

      {/* Upper-Left Floating Smoked-Glass Telemetry Badge: 99.9% SLA */}
      <motion.div
        style={{ x: smoothBadgeX, y: smoothBadgeY }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[14%] left-[4%] sm:left-[6%] z-20 px-3.5 py-2 rounded-2xl bg-[#171311]/75 backdrop-blur-xl border border-[#EAE3D8]/18 shadow-[0_14px_34px_rgba(0,0,0,0.45)] flex items-baseline gap-2"
      >
        <span className="font-sans text-sm sm:text-base font-bold text-[#F5F0E8]">
          99.9%
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A39A90]">
          SLA
        </span>
      </motion.div>

      {/* Lower-Left Floating Smoked-Glass Telemetry Badge: 0.4s EDGE */}
      <motion.div
        style={{ x: smoothBadgeX, y: smoothBadgeY }}
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none absolute bottom-[14%] left-[6%] sm:left-[8%] z-20 px-3.5 py-2 rounded-2xl bg-[#171311]/75 backdrop-blur-xl border border-[#EAE3D8]/18 shadow-[0_14px_34px_rgba(0,0,0,0.45)] flex items-baseline gap-2"
      >
        <span className="font-sans text-sm sm:text-base font-bold text-[#F5F0E8]">
          0.4s
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A39A90]">
          EDGE
        </span>
      </motion.div>
    </div>
  );
}
