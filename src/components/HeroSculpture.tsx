import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const TELEMETRY_MODES = [
  {
    code: '01 // EDGE ARCHITECTURE',
    detail: '0.4s FCP · Cloudflare Global Delivery',
    accent: '#D49A6A',
  },
  {
    code: '02 // STEELKHATA AI',
    detail: '1,000+ SKUs · Real-Time Cloud Khata',
    accent: '#D95D39',
  },
  {
    code: '03 // COMMERCIAL AI ADS',
    detail: '48-Hr Studio Turnaround · Urdu / EN',
    accent: '#8FB996',
  },
];

const VERTEX_SHADER = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;

  uniform vec2 uRes;
  uniform float uTime;
  uniform float uRotX;
  uniform float uRotY;
  uniform vec2 uMouse;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdTorus(vec3 p, vec2 t) {
    vec2 q = vec2(length(p.xz) - t.x, p.y);
    return length(q) - t.y;
  }

  // Scaled SDF geometry so full knot + all orbiting satellites at any angle
  // remain strictly inside r <= 0.94 (projected within ~66% of canvas min-dimension)
  vec2 mapScene(vec3 p) {
    p.xz *= rot2(uRotY);
    p.yz *= rot2(uRotX);

    // 1. Mirror-Polished Champagne Bronze Twisted Torus-Knot
    vec3 p1 = p;
    p1.xy *= rot2(0.35 + sin(uTime * 0.45) * 0.08);
    float a = atan(p1.z, p1.x);
    vec3 q1 = vec3(length(p1.xz) - 0.56, p1.y, 0.0);
    q1.xy *= rot2(a * 1.5 + uTime * 0.35);
    float dKnotA = length(vec2(abs(q1.x) - 0.135, q1.y)) - 0.102;
    dKnotA += sin(a * 3.0 + uTime * 0.8) * 0.007;

    // 2. Interlocking Liquid Obsidian Glass Ring
    vec3 p2 = p;
    p2.xy *= rot2(-0.82);
    p2.yz *= rot2(0.68);
    float dObsidian = sdTorus(p2, vec2(0.64, 0.088));

    // 3. Inner Warm Ivory / Chrome Precision Ring
    vec3 p3 = p;
    p3.xz *= rot2(0.92);
    p3.xy *= rot2(1.05);
    float dIvory = sdTorus(p3, vec2(0.47, 0.048));

    // 4. Orbiting Studio Satellites (bounded at <= 0.93 total radial extent)
    float t = uTime * 0.72;
    vec3 s1Pos = vec3(cos(t) * 0.82, sin(t * 1.3) * 0.24, sin(t) * 0.82);
    vec3 s2Pos = vec3(cos(t + 2.15) * 0.77, cos(t * 1.1) * 0.28, sin(t + 2.15) * 0.77);
    vec3 s3Pos = vec3(cos(t + 4.25) * 0.79, sin(t * 0.9 + 1.0) * 0.20, sin(t + 4.25) * 0.79);

    float dS1 = length(p - s1Pos) - 0.088;
    float dS2 = length(p - s2Pos) - 0.068;
    float dS3 = length(p - s3Pos) - 0.058;

    float dBronze = smin(dKnotA, dS1, 0.04);
    float dObsAll = min(dObsidian, dS3);
    float dIvoryAll = min(dIvory, dS2);

    vec2 res = vec2(dBronze, 0.0);
    if (dObsAll < res.x) res = vec2(dObsAll, 1.0);
    if (dIvoryAll < res.x) res = vec2(dIvoryAll, 2.0);
    return res;
  }

  vec3 calcNormal(vec3 p) {
    const float h = 0.0012;
    const vec2 k = vec2(1.0, -1.0);
    return normalize(
      k.xyy * mapScene(p + k.xyy * h).x +
      k.yyx * mapScene(p + k.yyx * h).x +
      k.yxy * mapScene(p + k.yxy * h).x +
      k.xxx * mapScene(p + k.xxx * h).x
    );
  }

  vec3 evalStudioEnv(vec3 r) {
    vec3 keyLight = normalize(vec3(0.65 + uMouse.x * 0.35, 0.75 + uMouse.y * 0.25, 0.65));
    vec3 fillLight = normalize(vec3(-0.85, -0.35, 0.45));
    vec3 rimLight = normalize(vec3(-0.2, 0.9, -0.75));

    float h = clamp(r.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 env = mix(vec3(0.055, 0.043, 0.038), vec3(0.18, 0.13, 0.10), smoothstep(0.15, 0.65, h));
    env = mix(env, vec3(0.08, 0.065, 0.06), smoothstep(0.65, 1.0, h));

    float softbox1 = pow(max(0.0, dot(r, keyLight)), 18.0);
    float softbox1Sharp = pow(max(0.0, dot(r, keyLight)), 96.0);
    float softbox2 = pow(max(0.0, dot(r, fillLight)), 10.0);
    float rimGlow = pow(max(0.0, dot(r, rimLight)), 14.0);

    env += vec3(0.97, 0.94, 0.89) * softbox1 * 0.78;
    env += vec3(1.0, 0.98, 0.94) * softbox1Sharp * 1.15;
    env += vec3(0.83, 0.60, 0.41) * softbox2 * 0.58;
    env += vec3(0.95, 0.88, 0.78) * rimGlow * 0.5;
    return env;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);
    uv.y -= sin(uTime * 1.35) * 0.014;

    // Camera distance 5.6 + focal 1.65 ensures 0.94 world radius maps to <= 0.33 uv (66% of canvas)
    vec3 ro = vec3(uMouse.x * 0.14, uMouse.y * 0.12, 5.6);
    vec3 ta = vec3(0.0, 0.0, 0.0);
    vec3 ww = normalize(ta - ro);
    vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
    vec3 vv = normalize(cross(uu, ww));
    vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.65 * ww);

    // Generous bounding sphere that encloses all satellites comfortably inside canvas
    float b = dot(ro, rd);
    float c = dot(ro, ro) - 1.16 * 1.16;
    if (b * b - c < 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float t = 0.0;
    float matId = -1.0;
    bool hit = false;

    for (int i = 0; i < 64; i++) {
      vec3 p = ro + rd * t;
      vec2 d = mapScene(p);
      if (d.x < 0.0012) {
        hit = true;
        matId = d.y;
        break;
      }
      t += d.x;
      if (t > 8.0) break;
    }

    if (!hit) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rd;
    vec3 r = reflect(-v, n);

    vec3 lightDir = normalize(vec3(0.7 + uMouse.x * 0.4, 0.85 + uMouse.y * 0.3, 0.75));
    vec3 halfVec = normalize(lightDir + v);

    float ndotl = max(0.0, dot(n, lightDir));
    float ndotv = max(0.0, dot(n, v));
    float fresnel = pow(1.0 - ndotv, 4.0);

    vec3 env = evalStudioEnv(r);
    vec3 col = vec3(0.0);

    if (matId < 0.5) {
      vec3 base = vec3(0.831, 0.604, 0.416);
      vec3 shadowTint = vec3(0.24, 0.13, 0.07);
      float spec = pow(max(0.0, dot(n, halfVec)), 72.0);
      col = mix(shadowTint, base, ndotl * 0.85 + 0.15);
      col = mix(col, env * vec3(1.05, 0.86, 0.70), 0.54 + fresnel * 0.38);
      col += vec3(1.0, 0.94, 0.86) * spec * 0.98;
      col += vec3(0.97, 0.95, 0.91) * fresnel * 0.34;
    } else if (matId < 1.5) {
      vec3 base = vec3(0.078, 0.067, 0.063);
      float spec = pow(max(0.0, dot(n, halfVec)), 128.0);
      col = base * (0.45 + 0.55 * ndotl);
      col += env * (0.3 + fresnel * 0.9);
      col += vec3(0.97, 0.95, 0.92) * spec * 1.2;
      col += vec3(0.83, 0.60, 0.42) * pow(1.0 - ndotv, 3.0) * 0.28;
    } else {
      vec3 base = vec3(0.968, 0.949, 0.918);
      float spec = pow(max(0.0, dot(n, halfVec)), 90.0);
      col = base * (0.38 + 0.62 * ndotl);
      col = mix(col, env * 1.15, 0.42 + fresnel * 0.4);
      col += vec3(1.0) * spec * 0.95;
    }

    col = col / (col + vec3(0.85));
    col = pow(col, vec3(0.92));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroSculpture({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [modeIdx, setModeIdx] = useState(0);

  const rotRef = useRef({ rx: 0.32, ry: 0.25, vx: 0.002, vy: 0.0075 });
  const mouseRef = useRef({ x: 0.2, y: 0.15, targetX: 0.2, targetY: 0.15 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, moved: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const size = compact ? 250 : 440;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(size * dpr);
    canvas.height = Math.floor(size * dpr);
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });

    let rafId = 0;

    if (gl) {
      const compile = (type: number, src: string) => {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      };

      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

      if (vs && fs) {
        const prog = gl.createProgram();
        if (prog) {
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);

          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            gl.useProgram(prog);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
              gl.STATIC_DRAW
            );

            const aPos = gl.getAttribLocation(prog, 'aPos');
            gl.enableVertexAttribArray(aPos);
            gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

            const uRes = gl.getUniformLocation(prog, 'uRes');
            const uTime = gl.getUniformLocation(prog, 'uTime');
            const uRotX = gl.getUniformLocation(prog, 'uRotX');
            const uRotY = gl.getUniformLocation(prog, 'uRotY');
            const uMouse = gl.getUniformLocation(prog, 'uMouse');

            gl.viewport(0, 0, canvas.width, canvas.height);

            const start = performance.now();

            const renderWebGL = (now: number) => {
              const t = (now - start) * 0.001;
              const rot = rotRef.current;

              if (!dragRef.current.active) {
                rot.ry += rot.vy;
                rot.rx += rot.vx;
                rot.vy += (0.0068 - rot.vy) * 0.03;
                rot.vx += (0.0016 - rot.vx) * 0.03;
              }

              mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
              mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

              gl.clearColor(0, 0, 0, 0);
              gl.clear(gl.COLOR_BUFFER_BIT);
              gl.uniform2f(uRes, canvas.width, canvas.height);
              gl.uniform1f(uTime, t);
              gl.uniform1f(uRotX, rot.rx);
              gl.uniform1f(uRotY, rot.ry);
              gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);

              gl.drawArrays(gl.TRIANGLES, 0, 6);
              rafId = requestAnimationFrame(renderWebGL);
            };

            rafId = requestAnimationFrame(renderWebGL);
            return () => {
              cancelAnimationFrame(rafId);
              gl.deleteProgram(prog);
              gl.deleteShader(vs);
              gl.deleteShader(fs);
            };
          }
        }
      }
    }

    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    let fallbackT = 0;

    const renderFallback = () => {
      fallbackT += 0.02;
      ctx2d.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2 + Math.sin(fallbackT) * 5;
      const r = size * 0.25;
      const grad = ctx2d.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.08, cx, cy, r);
      grad.addColorStop(0, '#F7F2EA');
      grad.addColorStop(0.35, '#D49A6A');
      grad.addColorStop(0.78, '#141110');
      grad.addColorStop(1, '#0D0B0A');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      rafId = requestAnimationFrame(renderFallback);
    };

    rafId = requestAnimationFrame(renderFallback);
    return () => cancelAnimationFrame(rafId);
  }, [compact]);

  const currentMode = TELEMETRY_MODES[modeIdx];

  return (
    <div className="relative overflow-visible flex flex-col items-center justify-center select-none">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full blur-3xl opacity-60 ${
          compact ? 'w-48 h-48' : 'w-80 h-80'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(212,154,106,0.34) 0%, rgba(217,93,57,0.14) 55%, transparent 75%)',
        }}
      />

      <canvas
        ref={canvasRef}
        data-cursor="DRAG 3D"
        onPointerDown={(e) => {
          dragRef.current = {
            active: true,
            lastX: e.clientX,
            lastY: e.clientY,
            moved: false,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          mouseRef.current.targetY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;

          if (dragRef.current.active) {
            const dx = e.clientX - dragRef.current.lastX;
            const dy = e.clientY - dragRef.current.lastY;
            if (Math.hypot(dx, dy) > 3) dragRef.current.moved = true;
            rotRef.current.ry += dx * 0.012;
            rotRef.current.rx += dy * 0.012;
            rotRef.current.vy = dx * 0.008;
            rotRef.current.vx = dy * 0.008;
            dragRef.current.lastX = e.clientX;
            dragRef.current.lastY = e.clientY;
          }
        }}
        onPointerUp={() => {
          const moved = dragRef.current.moved;
          dragRef.current.active = false;
          if (!moved) {
            setModeIdx((prev) => (prev + 1) % TELEMETRY_MODES.length);
          }
        }}
        onPointerLeave={() => {
          mouseRef.current.targetX = 0.2;
          mouseRef.current.targetY = 0.15;
        }}
        className="relative z-10 touch-none overflow-visible"
      />

      {!compact && (
        <button
          type="button"
          onClick={() => setModeIdx((prev) => (prev + 1) % TELEMETRY_MODES.length)}
          data-cursor="SELECT"
          className="relative z-10 -mt-4 inline-flex items-center gap-3 px-4 py-2 rounded-full smoked-glass hover:border-[#D49A6A]/55 transition-colors"
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: currentMode.accent }}
          />
          <AnimatePresence mode="wait">
            <motion.span
              key={currentMode.code}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="flex items-center gap-2.5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F0E8] font-medium">
                {currentMode.code}
              </span>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.1em] text-[#B8AEA2]">
                · {currentMode.detail}
              </span>
            </motion.span>
          </AnimatePresence>
        </button>
      )}
    </div>
  );
}
