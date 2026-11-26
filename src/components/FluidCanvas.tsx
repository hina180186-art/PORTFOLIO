import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_velocity;

  // Smooth organic domain-warped fluid field
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / u_resolution.y;
    vec2 p = vec2(uv.x * aspect, uv.y);

    vec2 mouse = vec2(u_mouse.x * aspect, u_mouse.y);
    float dist = length(p - mouse);
    float mouseInfluence = exp(-dist * 3.2);

    float t = u_time * 0.18;

    // Multi-layered fluid domain warping
    vec2 q = vec2(
      fbm(p * 1.6 + vec2(t, -t * 0.6) + u_velocity * mouseInfluence * 1.4),
      fbm(p * 1.6 + vec2(-t * 0.7, t * 0.9))
    );

    vec2 r = vec2(
      fbm(p * 2.1 + 3.2 * q + vec2(1.7, 9.2) + 0.35 * t - mouseInfluence * 0.8),
      fbm(p * 2.1 + 3.2 * q + vec2(8.3, 2.8) + 0.28 * t)
    );

    float f = fbm(p * 1.8 + 2.6 * r);

    // Luxury Silk Alabaster base (#F7F5F0) infused with luminous Klein Cobalt, Soft Champagne & Chartreuse silk
    vec3 basePaper = vec3(0.969, 0.961, 0.941);
    vec3 cobaltSilk = vec3(0.114, 0.224, 0.961);
    vec3 warmChampagne = vec3(0.95, 0.88, 0.78);
    vec3 chartreuseGlow = vec3(0.85, 0.97, 0.30);
    vec3 vermilionHint = vec3(0.91, 0.29, 0.15);

    vec3 color = mix(basePaper, warmChampagne, smoothstep(0.2, 0.75, f));
    color = mix(color, cobaltSilk, smoothstep(0.45, 0.92, length(q)) * 0.16);
    color = mix(color, chartreuseGlow, smoothstep(0.55, 0.95, r.x) * 0.14);
    color = mix(color, vermilionHint, mouseInfluence * 0.14);

    // Subtle luminous sheen around cursor
    color += cobaltSilk * mouseInfluence * 0.08;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function FluidCanvas({ enabled = true }: { enabled?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: true, powerPreference: 'high-performance' });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const velLoc = gl.getUniformLocation(program, 'u_velocity');

    let targetX = 0.5;
    let targetY = 0.5;
    let currentX = 0.5;
    let currentY = 0.5;
    let velX = 0;
    let velY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth;
      const ny = 1.0 - e.clientY / window.innerHeight;
      velX = (nx - targetX) * 6.0;
      velY = (ny - targetY) * 6.0;
      targetX = nx;
      targetY = ny;
    };
    window.addEventListener('mousemove', onMove);

    let rafId: number;
    const start = performance.now();

    const render = (now: number) => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      velX *= 0.92;
      velY *= 0.92;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform2f(mouseLoc, currentX, currentY);
      gl.uniform2f(velLoc, velX, velY);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 w-full h-full"
    />
  );
}
