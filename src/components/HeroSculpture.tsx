import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

function createBrushedBronzeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#8a8a8a';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y++) {
    const v = 115 + Math.floor(Math.random() * 55);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 512, 1);
  }
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 40 + Math.random() * 140;
    const v = 90 + Math.floor(Math.random() * 100);
    ctx.fillStyle = `rgba(${v},${v},${v},0.28)`;
    ctx.fillRect(x, y, w, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createTravertineTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#cfcfcf';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 3) {
    const shade = 185 + Math.floor(Math.sin(y * 0.08) * 18 + Math.random() * 16);
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.45)`;
    ctx.fillRect(0, y, 512, 2);
  }
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rx = 1 + Math.random() * 6;
    const ry = 0.6 + Math.random() * 2;
    const pit = 95 + Math.floor(Math.random() * 65);
    ctx.fillStyle = `rgba(${pit},${pit},${pit},0.55)`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (Math.random() - 0.5) * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createBeveledRingGeometry(
  outerRadius: number,
  innerRadius: number,
  depth: number,
  bevelThickness = 0.03,
  bevelSize = 0.025
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments: 5,
    curveSegments: 160,
  });
  geo.center();
  return geo;
}

function createCircuitTubeGeometry(radius: number, waveAmp: number, waves: number) {
  const pts: THREE.Vector3[] = [];
  const count = 160;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const stepWave = Math.round(Math.sin(a * waves) * 2) * (waveAmp * 0.5);
    const r = radius + Math.cos(a * waves) * waveAmp * 0.4;
    pts.push(new THREE.Vector3(Math.cos(a) * r, stepWave, Math.sin(a) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  return new THREE.TubeGeometry(curve, 200, 0.011, 10, true);
}

// Ensures bloom & edge pixels smoothly feather to zero alpha before canvas borders
const RadialAlphaEdgeShader = {
  uniforms: {
    tDiffuse: { value: null },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      float dist = distance(vUv, vec2(0.5));
      float mask = 1.0 - smoothstep(0.39, 0.495, dist);
      // Convert bright bloom on empty alpha into subtle premultiplied radiance, clipped by circular mask
      float lum = max(tex.r, max(tex.g, tex.b));
      float finalAlpha = clamp(max(tex.a, lum * 0.85) * mask, 0.0, 1.0);
      gl_FragColor = vec4(tex.rgb * mask, finalAlpha);
    }
  `,
};

const PLAQUES = [
  { id: 'edge', main: '0.4s', sub: 'EDGE' },
  { id: 'uptime', main: '99.9%', sub: 'UPTIME' },
  { id: 'ai', main: 'AI', sub: 'ORBIT' },
] as const;

export function HeroSculpture({ compact = false }: { compact?: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const plaqueRefs = useRef<Array<HTMLDivElement | null>>([null, null, null]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const getSize = () =>
      compact ? 250 : Math.min(container.clientWidth || 460, 460);

    let size = getSize();

    // 1. Renderer with ACESFilmicToneMapping & Transparent Alpha
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = `${size}px`;
    renderer.domElement.style.height = `${size}px`;
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    // 2. Scene + Procedural Studio Environment Map (RoomEnvironment)
    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.95;
    roomEnv.dispose();

    // 3. Camera (FOV & Distance tuned so outer assembly + bloom fits cleanly inside circular mask)
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.35, 6.8);

    // 4. Damped OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.65;

    // 5. Three-Point Rim & Core Studio Lighting
    const keyLight = new THREE.DirectionalLight('#FFE4C4', 2.4);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#D94E34', 4.5, 12);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight('#FFB347', 6.0, 6);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    // 6. Post-Processing: Selective UnrealBloomPass (threshold > 1.0 blooms only HDR emissive core/circuits)
    const dpr = renderer.getPixelRatio();
    const renderTarget = new THREE.WebGLRenderTarget(
      Math.floor(size * dpr),
      Math.floor(size * dpr),
      { type: THREE.HalfFloatType, samples: 4 }
    );
    const composer = new EffectComposer(renderer, renderTarget);
    const renderPass = new RenderPass(scene, camera);
    renderPass.clearColor = new THREE.Color(0x000000);
    renderPass.clearAlpha = 0;
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(size * dpr, size * dpr),
      0.55,
      0.65,
      1.02
    );
    bloomPass.blendMaterial.blending = THREE.CustomBlending;
    bloomPass.blendMaterial.blendEquation = THREE.AddEquation;
    bloomPass.blendMaterial.blendSrc = THREE.OneFactor;
    bloomPass.blendMaterial.blendDst = THREE.OneFactor;
    bloomPass.blendMaterial.blendSrcAlpha = THREE.ZeroFactor;
    bloomPass.blendMaterial.blendDstAlpha = THREE.OneFactor;
    composer.addPass(bloomPass);

    composer.addPass(new OutputPass());
    composer.addPass(new ShaderPass(RadialAlphaEdgeShader));

    // 7. Procedural PBR Textures
    const bronzeTex = createBrushedBronzeTexture();
    const travertineTex = createTravertineTexture();

    // 8. Root Astrolabe Group
    const root = new THREE.Group();
    scene.add(root);

    // Layer A: 3 Intersecting Sculpted Brushed-Bronze Gimbal Rings (ExtrudeGeometry)
    const bronzeMat = new THREE.MeshPhysicalMaterial({
      color: '#C6865A',
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.4,
      clearcoatRoughness: 0.15,
      roughnessMap: bronzeTex,
      bumpMap: bronzeTex,
      bumpScale: 0.014,
    });

    const bronzeRingGeo1 = createBeveledRingGeometry(1.74, 1.62, 0.06, 0.03, 0.025);
    const bronzeRingGeo2 = createBeveledRingGeometry(1.64, 1.54, 0.052, 0.028, 0.022);
    const bronzeRingGeo3 = createBeveledRingGeometry(1.54, 1.45, 0.046, 0.025, 0.02);

    const bronzeRing1 = new THREE.Mesh(bronzeRingGeo1, bronzeMat);
    bronzeRing1.rotation.set(0.45, 0.2, 0.15);
    const bronzeRing2 = new THREE.Mesh(bronzeRingGeo2, bronzeMat);
    bronzeRing2.rotation.set(-0.72, 0.55, -0.3);
    const bronzeRing3 = new THREE.Mesh(bronzeRingGeo3, bronzeMat);
    bronzeRing3.rotation.set(1.1, -0.45, 0.6);

    root.add(bronzeRing1, bronzeRing2, bronzeRing3);

    // Layer B: Textured Warm Travertine Stone Structural Ring
    const travertineMat = new THREE.MeshStandardMaterial({
      color: '#E6DDD0',
      roughness: 0.72,
      metalness: 0.08,
      bumpMap: travertineTex,
      roughnessMap: travertineTex,
      bumpScale: 0.028,
    });
    const travertineGeo = createBeveledRingGeometry(1.42, 1.29, 0.068, 0.03, 0.025);
    const travertineRing = new THREE.Mesh(travertineGeo, travertineMat);
    travertineRing.rotation.set(0.25, -0.6, 0.78);
    root.add(travertineRing);

    // Layer C: Anodized Matte Obsidian Mechanical Ring with 24 Rivets & Inner Struts
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: '#161312',
      metalness: 0.88,
      roughness: 0.32,
    });
    const obsidianRingGroup = new THREE.Group();
    const obsidianGeo = createBeveledRingGeometry(1.31, 1.21, 0.056, 0.024, 0.02);
    const obsidianRing = new THREE.Mesh(obsidianGeo, obsidianMat);
    obsidianRingGroup.add(obsidianRing);

    const rivetGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.115, 16);
    const strutGeo = new THREE.BoxGeometry(0.026, 0.072, 0.04);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const rivet = new THREE.Mesh(rivetGeo, bronzeMat);
      rivet.position.set(Math.cos(a) * 1.26, Math.sin(a) * 1.26, 0);
      rivet.rotation.x = Math.PI / 2;
      obsidianRingGroup.add(rivet);

      if (i % 4 === 0) {
        const strut = new THREE.Mesh(strutGeo, bronzeMat);
        strut.position.set(Math.cos(a) * 1.19, Math.sin(a) * 1.19, 0);
        strut.rotation.z = a + Math.PI / 2;
        obsidianRingGroup.add(strut);
      }
    }
    obsidianRingGroup.rotation.set(-0.5, 0.35, -0.45);
    root.add(obsidianRingGroup);

    // Layer D: Faceted Dark Smoked-Glass Containment Shell & Glowing Circuitry
    const glassGeo = new THREE.IcosahedronGeometry(1.06, 1);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#1A1412',
      attenuationColor: new THREE.Color('#241814'),
      attenuationDistance: 0.55,
      transmission: 0.88,
      opacity: 1,
      transparent: true,
      roughness: 0.12,
      ior: 1.52,
      thickness: 0.8,
      specularIntensity: 1.0,
      metalness: 0.05,
    });
    const glassShell = new THREE.Mesh(glassGeo, glassMat);
    root.add(glassShell);

    const glassEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(glassGeo),
      new THREE.LineBasicMaterial({
        color: '#C6865A',
        transparent: true,
        opacity: 0.32,
      })
    );
    glassShell.add(glassEdges);

    // 2 Concentric Glowing Circuit Rings inside the Glass Shell
    const circuitMat1 = new THREE.MeshStandardMaterial({
      color: '#F2994A',
      emissive: '#F2994A',
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.5,
      toneMapped: false,
    });
    const circuitMat2 = new THREE.MeshStandardMaterial({
      color: '#D94E34',
      emissive: '#D94E34',
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.5,
      toneMapped: false,
    });
    const circuitRing1 = new THREE.Mesh(createCircuitTubeGeometry(0.84, 0.08, 8), circuitMat1);
    circuitRing1.rotation.set(0.5, 0.2, 0.3);
    const circuitRing2 = new THREE.Mesh(createCircuitTubeGeometry(0.74, 0.07, 6), circuitMat2);
    circuitRing2.rotation.set(-0.6, -0.4, 0.7);
    root.add(circuitRing1, circuitRing2);

    // Layer E: Radiant Golden-Amber Icosahedron Core + Inner Wireframe Cage
    const coreGroup = new THREE.Group();
    const coreGeo = new THREE.IcosahedronGeometry(0.46, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#FFD27D',
      emissive: '#FF8C24',
      emissiveIntensity: 2.8,
      roughness: 0.16,
      metalness: 0.2,
      toneMapped: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    const coreCage = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.54, 0)),
      new THREE.LineBasicMaterial({
        color: '#FFE4C4',
        transparent: true,
        opacity: 0.72,
      })
    );
    coreGroup.add(coreCage);
    root.add(coreGroup);

    // Layer F: 5 Razor-Thin Orbital Wires (TorusGeometry) + Gliding Metallic Micro-Nodes
    const wireMat = new THREE.MeshStandardMaterial({
      color: '#C6865A',
      metalness: 0.9,
      roughness: 0.25,
      transparent: true,
      opacity: 0.45,
    });
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#FFE4C4',
      emissive: '#F2994A',
      emissiveIntensity: 2.1,
      metalness: 0.85,
      roughness: 0.15,
      toneMapped: false,
    });

    const nodeGeo = new THREE.SphereGeometry(0.025, 16, 16);
    const orbitalTracks = [
      { r: 1.82, rx: 0.65, ry: 0.25, rz: 0.1, speed: 0.75 },
      { r: 1.76, rx: -0.5, ry: 0.85, rz: 0.4, speed: -0.62 },
      { r: 1.69, rx: 1.15, ry: -0.3, rz: -0.5, speed: 0.88 },
      { r: 1.6, rx: -0.95, ry: -0.65, rz: 0.25, speed: -0.78 },
      { r: 1.5, rx: 0.35, ry: 1.15, rz: -0.7, speed: 0.95 },
    ].map((cfg, i) => {
      const group = new THREE.Group();
      group.rotation.set(cfg.rx, cfg.ry, cfg.rz);
      const wire = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, 0.004, 16, 200), wireMat);
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      group.add(wire, node);
      root.add(group);
      return { ...cfg, group, node, phase: i * 1.4 };
    });

    // 3D Anchor Points attached directly to outer gimbal rings for the 3 micro-plaques
    const anchor1 = new THREE.Object3D();
    anchor1.position.set(Math.cos(2.35) * 1.72, Math.sin(2.35) * 1.72, 0.08);
    bronzeRing1.add(anchor1);

    const anchor2 = new THREE.Object3D();
    anchor2.position.set(Math.cos(0.65) * 1.62, Math.sin(0.65) * 1.62, 0.08);
    bronzeRing2.add(anchor2);

    const anchor3 = new THREE.Object3D();
    anchor3.position.set(Math.cos(4.15) * 1.52, Math.sin(4.15) * 1.52, 0.08);
    bronzeRing3.add(anchor3);

    const anchors = [anchor1, anchor2, anchor3];
    const tmpVec = new THREE.Vector3();

    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let resizeRaf = 0;
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        size = getSize();
        const pixelRatio = renderer.getPixelRatio();
        renderer.setSize(size, size);
        renderer.domElement.style.width = `${size}px`;
        renderer.domElement.style.height = `${size}px`;
        composer.setSize(size, size);
        bloomPass.setSize(size * pixelRatio, size * pixelRatio);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
      });
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      mouse.sx += (mouse.x - mouse.sx) * 0.05;
      mouse.sy += (mouse.y - mouse.sy) * 0.05;
      root.position.x = mouse.sx * 0.07;
      root.position.y = Math.sin(t * 1.4) * 0.045 - mouse.sy * 0.05;

      bronzeRing1.rotation.y += 0.0038;
      bronzeRing1.rotation.x += 0.0014;

      bronzeRing2.rotation.x -= 0.0032;
      bronzeRing2.rotation.z += 0.0022;

      bronzeRing3.rotation.z -= 0.0041;
      bronzeRing3.rotation.y += 0.0018;

      travertineRing.rotation.y -= 0.0028;
      travertineRing.rotation.x += 0.0016;

      obsidianRingGroup.rotation.z += 0.0034;
      obsidianRingGroup.rotation.y -= 0.0021;

      glassShell.rotation.y += 0.0026;
      glassShell.rotation.x -= 0.0015;

      circuitRing1.rotation.y += 0.0075;
      circuitRing2.rotation.z -= 0.0068;

      const corePulse = 1 + Math.sin(t * 2.5) * 0.08;
      coreGroup.scale.setScalar(corePulse);
      coreGroup.rotation.y += 0.011;
      coreGroup.rotation.x += 0.0065;
      coreLight.intensity = 5.2 + Math.sin(t * 2.5) * 1.4;

      for (const track of orbitalTracks) {
        const a = track.phase + t * track.speed;
        track.node.position.set(Math.cos(a) * track.r, Math.sin(a) * track.r, 0);
      }

      controls.update();
      composer.render();

      if (!compact) {
        root.updateMatrixWorld();
        for (let i = 0; i < anchors.length; i++) {
          const el = plaqueRefs.current[i];
          if (!el) continue;
          anchors[i].getWorldPosition(tmpVec);
          tmpVec.project(camera);

          const rawX = (tmpVec.x * 0.5 + 0.5) * size;
          const rawY = (-tmpVec.y * 0.5 + 0.5) * size;
          const clampedX = Math.max(40, Math.min(size - 40, rawX));
          const clampedY = Math.max(26, Math.min(size - 26, rawY));
          const depthOpacity = tmpVec.z < 0.99 ? (tmpVec.z > 0.85 ? 0.65 : 0.96) : 0;

          el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0) translate(-50%, -50%)`;
          el.style.opacity = `${depthOpacity}`;
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      controls.dispose();
      composer.dispose();
      renderTarget.dispose();
      envRT.dispose();
      pmremGenerator.dispose();
      bronzeTex.dispose();
      travertineTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [compact]);

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG 3D"
      className={`relative ${
        compact ? 'w-[250px]' : 'w-[320px] sm:w-[460px] max-w-[460px]'
      } aspect-square mx-auto flex items-center justify-center select-none overflow-visible cursor-grab active:cursor-grabbing`}
    >
      {/* Compact Integrated Glass Telemetry Micro-Plaques Anchored to Outer Rings */}
      {!compact &&
        PLAQUES.map((plaque, idx) => (
          <div
            key={plaque.id}
            ref={(el) => {
              plaqueRefs.current[idx] = el;
            }}
            style={{
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              backgroundColor: 'rgba(15, 12, 10, 0.82)',
              border: '1px solid rgba(198, 134, 90, 0.5)',
              borderRadius: '6px',
            }}
            className="pointer-events-none absolute top-0 left-0 z-20 min-w-[48px] px-2.5 py-1 flex flex-col items-center justify-center leading-none shadow-[0_8px_20px_rgba(0,0,0,0.55)] transition-opacity duration-150 will-change-transform"
          >
            <span className="font-sans text-[11px] font-bold text-[#F5F0E8]">
              {plaque.main}
            </span>
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#D49A6A] mt-0.5">
              {plaque.sub}
            </span>
          </div>
        ))}
    </div>
  );
}
