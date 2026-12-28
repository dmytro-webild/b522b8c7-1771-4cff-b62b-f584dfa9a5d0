import { useEffect, useRef } from "react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { frameBudget } from "@/components/kit/frameBudget";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AiNeuralCore3DProps = {
  activeIndex?: number;
  className?: string;
  ariaLabel?: string;
};

const SYNAPSE_COUNT = 220;
const LINK_MAX_DIST = 0.52;
const EQ_BAR_COUNT = 72;
const TICK_COUNT = 120;
const DUST_COUNT = 180;

const CORE_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uActivity;
  uniform float uPulse;

  void main() {
    vLocalPos = position;
    float wave =
      sin(position.x * 5.2 + uTime * 2.1) *
      cos(position.y * 4.8 - uTime * 1.7) *
      sin(position.z * 5.6 + uTime * 1.5);
    float disp = wave * (0.022 + 0.018 * uActivity + 0.032 * uPulse);
    vec3 displaced = position + normal * disp;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CORE_FRAGMENT_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;
  uniform float uActivity;
  uniform float uPulse;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndv, 0.0), 2.2);

    // Flowing holographic neural filaments inside the sphere
    float f1 = sin(vLocalPos.x * 9.0 + uTime * 1.8) * cos(vLocalPos.y * 8.0 - uTime * 1.4);
    float f2 = sin(vLocalPos.z * 10.5 - uTime * 2.0 + f1 * 1.4);
    float f3 = cos(vLocalPos.x * 14.0 + vLocalPos.z * 12.0 + uTime * 2.6);
    float veins = smoothstep(0.28, 0.92, abs(f1 * 0.45 + f2 * 0.35 + f3 * 0.2));

    // Fine horizontal holographic scanlines
    float scan = 0.86 + 0.14 * sin(vLocalPos.y * 48.0 - uTime * 6.5);

    // Traveling latitude scan band
    float sweepY = sin(uTime * 0.95) * 0.95;
    float sweepBand = exp(-pow((vLocalPos.y - sweepY) * 6.5, 2.0));

    vec3 coreHot = mix(uPrimaryColor, vec3(1.0, 0.98, 0.9), 0.58 + 0.22 * uPulse);
    vec3 color = mix(uSecondaryColor * 0.45, uPrimaryColor, fresnel * 0.85 + veins * 0.4);
    color += coreHot * (veins * 0.32 + sweepBand * 0.55 + fresnel * 0.5 + uPulse * 0.35);

    float alpha = (0.18 + fresnel * 0.52 + veins * 0.18 + sweepBand * 0.22 + uPulse * 0.14) * scan;
    alpha *= 0.82 + 0.22 * uActivity;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.95));
  }
`;

const createGlowTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255, 250, 235, 1)");
  grad.addColorStop(0.2, "rgba(255, 210, 120, 0.85)");
  grad.addColorStop(0.5, "rgba(230, 168, 72, 0.28)");
  grad.addColorStop(1, "rgba(230, 168, 72, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const createHudDialTexture = (): THREE.CanvasTexture => {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const cx = size / 2;
  const cy = size / 2;
  ctx.clearRect(0, 0, size, size);
  ctx.translate(cx, cy);

  const strokeCircle = (r: number, width: number, color: string, dash?: number[]) => {
    ctx.beginPath();
    ctx.setLineDash(dash ?? []);
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.setLineDash([]);
  };

  // Concentric calibration hairlines
  strokeCircle(488, 1.5, "rgba(245, 205, 120, 0.34)");
  strokeCircle(468, 1, "rgba(230, 207, 156, 0.2)");
  strokeCircle(432, 1.5, "rgba(245, 205, 120, 0.42)", [12, 8]);
  strokeCircle(392, 1.2, "rgba(167, 139, 250, 0.32)");
  strokeCircle(358, 1, "rgba(245, 205, 120, 0.28)");
  strokeCircle(292, 1.5, "rgba(245, 205, 120, 0.32)", [4, 6]);
  strokeCircle(228, 1, "rgba(245, 205, 120, 0.22)");

  // Thick segmented HUD arc blocks
  const arcSegments = [
    { r: 448, w: 9, start: -0.25, end: 0.58, color: "rgba(255, 212, 120, 0.62)" },
    { r: 448, w: 9, start: 1.05, end: 1.72, color: "rgba(245, 192, 95, 0.48)" },
    { r: 448, w: 9, start: 2.35, end: 3.1, color: "rgba(255, 212, 120, 0.56)" },
    { r: 448, w: 9, start: 3.7, end: 4.55, color: "rgba(167, 139, 250, 0.48)" },
    { r: 448, w: 9, start: 5.05, end: 5.55, color: "rgba(255, 212, 120, 0.42)" },
    { r: 374, w: 6, start: 0.1, end: 0.92, color: "rgba(255, 224, 152, 0.5)" },
    { r: 374, w: 6, start: 1.88, end: 2.86, color: "rgba(255, 204, 108, 0.46)" },
    { r: 374, w: 6, start: 3.38, end: 4.18, color: "rgba(167, 139, 250, 0.45)" },
    { r: 374, w: 6, start: 4.78, end: 5.65, color: "rgba(255, 212, 120, 0.44)" },
    { r: 318, w: 12, start: 0.4, end: 0.95, color: "rgba(255, 216, 132, 0.36)" },
    { r: 318, w: 12, start: 2.25, end: 2.95, color: "rgba(255, 216, 132, 0.32)" },
    { r: 318, w: 12, start: 4.0, end: 4.82, color: "rgba(167, 139, 250, 0.28)" },
  ];

  for (const seg of arcSegments) {
    ctx.beginPath();
    ctx.arc(0, 0, seg.r, seg.start, seg.end);
    ctx.lineWidth = seg.w;
    ctx.strokeStyle = seg.color;
    ctx.stroke();
  }

  // Degree tick marks around outer azimuth ring
  for (let deg = 0; deg < 360; deg += 3) {
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const isMid = deg % 15 === 0;
    const r0 = isMajor ? 458 : isMid ? 464 : 472;
    const r1 = 486;
    ctx.beginPath();
    ctx.moveTo(Math.cos(rad) * r0, Math.sin(rad) * r0);
    ctx.lineTo(Math.cos(rad) * r1, Math.sin(rad) * r1);
    ctx.lineWidth = isMajor ? 2.4 : isMid ? 1.6 : 1;
    ctx.strokeStyle = isMajor
      ? "rgba(255, 224, 152, 0.78)"
      : isMid
        ? "rgba(245, 205, 120, 0.5)"
        : "rgba(230, 207, 156, 0.25)";
    ctx.stroke();
  }

  // Crisp micro radial telemetry bars inside inner ring
  for (let i = 0; i < 64; i++) {
    if (i % 8 === 0 || i % 8 === 1) continue;
    const rad = (i / 64) * Math.PI * 2;
    const h = 8 + ((Math.sin(i * 1.7) * 0.5 + 0.5) * 20);
    const r0 = 330;
    const r1 = r0 + h;
    ctx.beginPath();
    ctx.moveTo(Math.cos(rad) * r0, Math.sin(rad) * r0);
    ctx.lineTo(Math.cos(rad) * r1, Math.sin(rad) * r1);
    ctx.lineWidth = 3;
    ctx.strokeStyle =
      i % 7 === 0 ? "rgba(167, 139, 250, 0.62)" : "rgba(255, 212, 120, 0.42)";
    ctx.stroke();
  }

  // Cardinal crosshair hairlines
  for (let i = 0; i < 4; i++) {
    const rad = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(rad) * 212, Math.sin(rad) * 212);
    ctx.lineTo(Math.cos(rad) * 282, Math.sin(rad) * 282);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = "rgba(255, 224, 152, 0.55)";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(Math.cos(rad) * 400, Math.sin(rad) * 400);
    ctx.lineTo(Math.cos(rad) * 426, Math.sin(rad) * 426);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = "rgba(255, 224, 152, 0.72)";
    ctx.stroke();
  }

  // Azimuth degree numerals
  ctx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(255, 232, 178, 0.76)";
  for (let deg = 0; deg < 360; deg += 45) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const label = deg.toString().padStart(3, "0");
    ctx.save();
    ctx.translate(Math.cos(rad) * 412, Math.sin(rad) * 412);
    ctx.rotate(rad + Math.PI / 2);
    ctx.fillText(label, 0, 0);
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
};

const createReticleTexture = (): THREE.CanvasTexture => {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const cx = size / 2;
  const cy = size / 2;
  ctx.clearRect(0, 0, size, size);
  ctx.translate(cx, cy);

  // Subtle dashed outer ring
  ctx.beginPath();
  ctx.setLineDash([6, 10]);
  ctx.arc(0, 0, 238, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(255, 212, 120, 0.36)";
  ctx.stroke();
  ctx.setLineDash([]);

  // Four precision caliper corner arcs
  for (let i = 0; i < 4; i++) {
    const base = (i * Math.PI) / 2 + 0.18;
    ctx.beginPath();
    ctx.arc(0, 0, 220, base, base + 0.48);
    ctx.lineWidth = 6;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 224, 152, 0.68)" : "rgba(167, 139, 250, 0.52)";
    ctx.stroke();

    // Inner notch tick
    const mid = base + 0.24;
    ctx.beginPath();
    ctx.moveTo(Math.cos(mid) * 194, Math.sin(mid) * 194);
    ctx.lineTo(Math.cos(mid) * 212, Math.sin(mid) * 212);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255, 235, 190, 0.72)";
    ctx.stroke();
  }

  // Fine inner orbital ring with nodes
  ctx.beginPath();
  ctx.arc(0, 0, 178, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(245, 205, 120, 0.26)";
  ctx.stroke();

  for (let i = 0; i < 12; i++) {
    const rad = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(rad) * 178, Math.sin(rad) * 178, i % 3 === 0 ? 4 : 2.2, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? "rgba(255, 224, 152, 0.8)" : "rgba(167, 139, 250, 0.6)";
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
};

const createBaseEmitterTexture = (): THREE.CanvasTexture => {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const c = size / 2;
  const grad = ctx.createRadialGradient(c, c, 8, c, c, 240);
  grad.addColorStop(0, "rgba(255, 218, 135, 0.55)");
  grad.addColorStop(0.28, "rgba(235, 175, 76, 0.22)");
  grad.addColorStop(0.55, "rgba(167, 139, 250, 0.08)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.translate(c, c);
  [92, 148, 204].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.lineWidth = idx === 1 ? 2 : 1;
    ctx.strokeStyle =
      idx === 1 ? "rgba(255, 218, 135, 0.52)" : "rgba(255, 208, 120, 0.28)";
    ctx.stroke();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
};

const buildSegmentedRing = (
  innerR: number,
  outerR: number,
  segments: ReadonlyArray<{ start: number; sweep: number }>,
  material: THREE.Material,
  geometries: THREE.BufferGeometry[],
): THREE.Group => {
  const group = new THREE.Group();
  for (const seg of segments) {
    const geo = new THREE.RingGeometry(innerR, outerR, Math.max(12, Math.round(seg.sweep * 24)), 1, seg.start, seg.sweep);
    geometries.push(geo);
    group.add(new THREE.Mesh(geo, material));
  }
  return group;
};

const MODE_PRESETS = [
  { primary: 0xf4c45c, secondary: 0xa78bfa, activity: 1.15, spin: 1.15, spread: 1.0 }, // 0: Voice Agent
  { primary: 0xe6cf9c, secondary: 0x9b82f3, activity: 0.85, spin: 0.85, spread: 1.0 }, // 1: Email Ops
  { primary: 0xffd275, secondary: 0x8f75ec, activity: 0.92, spin: 0.95, spread: 1.02 }, // 2: Scheduling
  { primary: 0xf2b84b, secondary: 0xb49afc, activity: 1.0, spin: 1.02, spread: 1.01 }, // 3: Order Desk
] as const;

const NETWORK_PRESET = {
  primary: 0xffd98a,
  secondary: 0xb49afc,
  activity: 1.32,
  spin: 1.25,
  spread: 1.12,
};

const AiNeuralCore3D = ({
  activeIndex = 0,
  className,
  ariaLabel = "Interactive 3D Jarvis-style holographic AI interface",
}: AiNeuralCore3DProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(activeIndex);
  const pulseRef = useRef(0);

  useEffect(() => {
    activeRef.current = activeIndex;
    pulseRef.current = 0.85;
  }, [activeIndex]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const renderer = createRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!renderer) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const budget = frameBudget();
    const canvas = renderer.domElement;
    canvas.style.cssText = "width:100%;height:100%;display:block;pointer-events:none";
    host.appendChild(canvas);

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.08, 10.6);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const glowTexture = createGlowTexture();
    const hudDialTexture = createHudDialTexture();
    const reticleTexture = createReticleTexture();
    const emitterTexture = createBaseEmitterTexture();

    const root = new THREE.Group();
    scene.add(root);

    // Depth-layered tilt groups for genuine 3D parallax
    const layerCore = new THREE.Group();
    const layerInnerHud = new THREE.Group();
    const layerOuterHud = new THREE.Group();
    const layerEmitter = new THREE.Group();
    layerEmitter.position.y = -2.28;
    root.add(layerEmitter, layerOuterHud, layerInnerHud, layerCore);

    // 1. Central Jarvis holographic plasma sphere (custom GLSL)
    const primaryCol = new THREE.Color(0xf4c45c);
    const secondaryCol = new THREE.Color(0xa78bfa);
    const targetPrimary = new THREE.Color(0xf4c45c);
    const targetSecondary = new THREE.Color(0xa78bfa);

    const coreUniforms = {
      uTime: { value: 0 },
      uPrimaryColor: { value: primaryCol.clone() },
      uSecondaryColor: { value: secondaryCol.clone() },
      uActivity: { value: 1.0 },
      uPulse: { value: 0.0 },
    };

    const plasmaGeo = trackGeo(new THREE.IcosahedronGeometry(0.96, 4));
    const plasmaMat = trackMat(
      new THREE.ShaderMaterial({
        vertexShader: CORE_VERTEX_SHADER,
        fragmentShader: CORE_FRAGMENT_SHADER,
        uniforms: coreUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    );
    const plasmaSphere = new THREE.Mesh(plasmaGeo, plasmaMat);
    layerCore.add(plasmaSphere);

    // Tight bright inner nucleus + arc-reactor crystal lattice
    const nucleusGeo = trackGeo(new THREE.SphereGeometry(0.24, 24, 24));
    const nucleusMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xfff3cf,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    layerCore.add(nucleus);

    const innerPrismGeo = trackGeo(new THREE.OctahedronGeometry(0.56, 0));
    const innerPrismEdges = trackGeo(new THREE.EdgesGeometry(innerPrismGeo));
    const innerPrismMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0xffe096,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const innerPrism = new THREE.LineSegments(innerPrismEdges, innerPrismMat);
    layerCore.add(innerPrism);

    const innerShellGeo = trackGeo(new THREE.IcosahedronGeometry(0.76, 1));
    const innerShellEdges = trackGeo(new THREE.WireframeGeometry(innerShellGeo));
    const innerShellMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0xf4c45c,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const innerShell = new THREE.LineSegments(innerShellEdges, innerShellMat);
    layerCore.add(innerShell);

    // Soft central volumetric glow sprite
    const coreGlowMat = trackMat(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xf6c358,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const coreGlow = new THREE.Sprite(coreGlowMat);
    coreGlow.scale.set(3.2, 3.2, 1);
    layerCore.add(coreGlow);

    // 2. Jarvis golden synaptic cortex — Fibonacci sphere nodes + dense neural web
    const synapsePts: THREE.Vector3[] = [];
    const synapseBase = new Float32Array(SYNAPSE_COUNT * 3);
    const synapsePos = new Float32Array(SYNAPSE_COUNT * 3);
    const synapseCols = new Float32Array(SYNAPSE_COUNT * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const goldNodeCol = new THREE.Color(0xffdc8a);
    const violetNodeCol = new THREE.Color(0xb49afc);
    const tmpColor = new THREE.Color();

    for (let i = 0; i < SYNAPSE_COUNT; i++) {
      const y = 1 - (i / (SYNAPSE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const shellR = 1.06 + ((i * 37) % 13) * 0.014;
      const x = Math.cos(theta) * radiusAtY * shellR;
      const py = y * shellR;
      const z = Math.sin(theta) * radiusAtY * shellR;

      synapsePts.push(new THREE.Vector3(x, py, z));
      synapseBase[i * 3] = x;
      synapseBase[i * 3 + 1] = py;
      synapseBase[i * 3 + 2] = z;
      synapsePos[i * 3] = x;
      synapsePos[i * 3 + 1] = py;
      synapsePos[i * 3 + 2] = z;

      tmpColor.copy(i % 6 === 0 ? violetNodeCol : goldNodeCol);
      synapseCols[i * 3] = tmpColor.r;
      synapseCols[i * 3 + 1] = tmpColor.g;
      synapseCols[i * 3 + 2] = tmpColor.b;
    }

    const synapseGeo = trackGeo(new THREE.BufferGeometry());
    synapseGeo.setAttribute("position", new THREE.BufferAttribute(synapsePos, 3));
    synapseGeo.setAttribute("color", new THREE.BufferAttribute(synapseCols, 3));
    const synapseMat = trackMat(
      new THREE.PointsMaterial({
        map: glowTexture,
        size: 0.11,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const synapseCloud = new THREE.Points(synapseGeo, synapseMat);
    layerCore.add(synapseCloud);

    // Connect nearby Fibonacci nodes into an organic neural filament mesh
    const webVertices: number[] = [];
    const webColors: number[] = [];
    const webPairs: [number, number][] = [];
    const maxLinks = 950;
    for (let i = 0; i < SYNAPSE_COUNT && webPairs.length < maxLinks; i++) {
      let degree = 0;
      for (let j = i + 1; j < SYNAPSE_COUNT && degree < 4 && webPairs.length < maxLinks; j++) {
        const d = synapsePts[i].distanceTo(synapsePts[j]);
        if (d < LINK_MAX_DIST) {
          const pA = synapsePts[i];
          const pB = synapsePts[j];
          webVertices.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
          const isAccent = (i + j) % 9 === 0;
          const c = isAccent ? violetNodeCol : goldNodeCol;
          webColors.push(c.r, c.g, c.b, c.r, c.g, c.b);
          webPairs.push([i, j]);
          degree++;
        }
      }
    }

    const webGeo = trackGeo(new THREE.BufferGeometry());
    webGeo.setAttribute("position", new THREE.Float32BufferAttribute(webVertices, 3));
    webGeo.setAttribute("color", new THREE.Float32BufferAttribute(webColors, 3));
    const webMat = trackMat(
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const webMesh = new THREE.LineSegments(webGeo, webMat);
    layerCore.add(webMesh);

    // 3. Equatorial 3D radial audio-spectrum equalizer corona (72 dynamic bars)
    const eqPos = new Float32Array(EQ_BAR_COUNT * 2 * 3);
    const eqCol = new Float32Array(EQ_BAR_COUNT * 2 * 3);
    const eqGeo = trackGeo(new THREE.BufferGeometry());
    eqGeo.setAttribute("position", new THREE.BufferAttribute(eqPos, 3));
    eqGeo.setAttribute("color", new THREE.BufferAttribute(eqCol, 3));
    const eqMat = trackMat(
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const eqRing = new THREE.LineSegments(eqGeo, eqMat);
    eqRing.rotation.set(Math.PI * 0.42, 0.14, 0);
    layerInnerHud.add(eqRing);

    // 4. Primary concentric procedural HUD dial disc (high-DPI CanvasTexture)
    const hudPlaneGeo = trackGeo(new THREE.PlaneGeometry(4.95, 4.95));
    const hudPlaneMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: hudDialTexture,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const hudDialPlane = new THREE.Mesh(hudPlaneGeo, hudPlaneMat);
    hudDialPlane.rotation.set(-0.22, 0.14, 0);
    layerInnerHud.add(hudDialPlane);

    // Secondary tilted reticle plane intersecting in true 3D
    const reticleGeo = trackGeo(new THREE.PlaneGeometry(4.35, 4.35));
    const reticleMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: reticleTexture,
        transparent: true,
        opacity: 0.68,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const reticlePlane = new THREE.Mesh(reticleGeo, reticleMat);
    reticlePlane.rotation.set(Math.PI * 0.38, -0.35, 0.2);
    layerInnerHud.add(reticlePlane);

    // 5. Nested segmented 3D gyroscopic arc rings (NO planets/solar system!)
    const goldArcMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xf6c96a,
        transparent: true,
        opacity: 0.66,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const brightArcMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffe6a8,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const violetArcMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        transparent: true,
        opacity: 0.44,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );

    const gyroInner = buildSegmentedRing(
      1.66,
      1.73,
      [
        { start: 0.1, sweep: 1.15 },
        { start: 1.75, sweep: 0.88 },
        { start: 3.15, sweep: 1.42 },
        { start: 5.0, sweep: 0.78 },
      ],
      brightArcMat,
      geometries,
    );
    gyroInner.rotation.set(Math.PI * 0.28, -0.35, 0.12);
    layerInnerHud.add(gyroInner);

    const gyroMid = buildSegmentedRing(
      1.96,
      2.02,
      [
        { start: 0.35, sweep: 1.4 },
        { start: 2.35, sweep: 1.15 },
        { start: 4.15, sweep: 1.35 },
      ],
      goldArcMat,
      geometries,
    );
    gyroMid.rotation.set(-Math.PI * 0.34, 0.42, -0.2);
    layerOuterHud.add(gyroMid);

    const gyroViolet = buildSegmentedRing(
      2.24,
      2.285,
      [
        { start: 0.0, sweep: 1.05 },
        { start: 1.65, sweep: 0.9 },
        { start: 3.2, sweep: 1.2 },
        { start: 4.9, sweep: 0.8 },
      ],
      violetArcMat,
      geometries,
    );
    gyroViolet.rotation.set(Math.PI * 0.46, 0.18, 0.45);
    layerOuterHud.add(gyroViolet);

    // Outer 120-tick precision azimuth compass ring
    const tickVerts = new Float32Array(TICK_COUNT * 2 * 3);
    const tickCols = new Float32Array(TICK_COUNT * 2 * 3);
    for (let i = 0; i < TICK_COUNT; i++) {
      const angle = (i / TICK_COUNT) * Math.PI * 2;
      const isMajor = i % 10 === 0;
      const isMid = i % 5 === 0;
      const r0 = isMajor ? 2.46 : isMid ? 2.52 : 2.58;
      const r1 = 2.66;
      const idx = i * 6;
      tickVerts[idx] = Math.cos(angle) * r0;
      tickVerts[idx + 1] = Math.sin(angle) * r0;
      tickVerts[idx + 2] = 0;
      tickVerts[idx + 3] = Math.cos(angle) * r1;
      tickVerts[idx + 4] = Math.sin(angle) * r1;
      tickVerts[idx + 5] = 0;

      const c = isMajor ? brightArcMat.color : isMid ? goldArcMat.color : violetArcMat.color;
      const intensity = isMajor ? 0.95 : isMid ? 0.65 : 0.38;
      tickCols[idx] = c.r * intensity;
      tickCols[idx + 1] = c.g * intensity;
      tickCols[idx + 2] = c.b * intensity;
      tickCols[idx + 3] = c.r * intensity;
      tickCols[idx + 4] = c.g * intensity;
      tickCols[idx + 5] = c.b * intensity;
    }
    const tickGeo = trackGeo(new THREE.BufferGeometry());
    tickGeo.setAttribute("position", new THREE.BufferAttribute(tickVerts, 3));
    tickGeo.setAttribute("color", new THREE.BufferAttribute(tickCols, 3));
    const tickMat = trackMat(
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const tickRing = new THREE.LineSegments(tickGeo, tickMat);
    tickRing.rotation.set(0.18, -0.14, 0);
    layerOuterHud.add(tickRing);

    // Interactive expanding shockwave ring (triggered on click/tap or tab switch)
    const shockGeo = trackGeo(new THREE.RingGeometry(0.95, 1.04, 72));
    const shockMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffe8b0,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const shockRing = new THREE.Mesh(shockGeo, shockMat);
    layerCore.add(shockRing);

    // 6. Subtle projected emitter base plate + rising holographic motes
    const emitterGeo = trackGeo(new THREE.PlaneGeometry(3.4, 3.4));
    const emitterMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: emitterTexture,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const emitterDisc = new THREE.Mesh(emitterGeo, emitterMat);
    emitterDisc.rotation.x = -Math.PI / 2;
    layerEmitter.add(emitterDisc);

    const dustPos = new Float32Array(DUST_COUNT * 3);
    const dustBase = new Float32Array(DUST_COUNT * 3);
    const dustCols = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.55 + Math.pow(Math.random(), 0.7) * 2.25;
      const y = (Math.random() - 0.5) * 4.4;
      dustPos[i * 3] = Math.cos(a) * r;
      dustPos[i * 3 + 1] = y;
      dustPos[i * 3 + 2] = Math.sin(a) * r;
      dustBase[i * 3] = a;
      dustBase[i * 3 + 1] = r;
      dustBase[i * 3 + 2] = 0.16 + Math.random() * 0.34;
      const c = Math.random() < 0.72 ? goldNodeCol : violetNodeCol;
      dustCols[i * 3] = c.r;
      dustCols[i * 3 + 1] = c.g;
      dustCols[i * 3 + 2] = c.b;
    }
    const dustGeo = trackGeo(new THREE.BufferGeometry());
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustCols, 3));
    const dustMat = trackMat(
      new THREE.PointsMaterial({
        map: glowTexture,
        size: 0.068,
        vertexColors: true,
        transparent: true,
        opacity: 0.58,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const dustCloud = new THREE.Points(dustGeo, dustMat);
    root.add(dustCloud);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const state = { activity: 1.0, spin: 1.0, spread: 1.0 };
    let visible = true;
    let lost = false;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2) * budget.scale();
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 480 ? 11.2 : 10.6;
      camera.updateProjectionMatrix();
    };

    const updateEqualizer = (t: number, activity: number, pulse: number) => {
      const posAttr = eqGeo.attributes.position as THREE.BufferAttribute;
      const colAttr = eqGeo.attributes.color as THREE.BufferAttribute;
      const pArr = posAttr.array as Float32Array;
      const cArr = colAttr.array as Float32Array;
      const baseR = 1.46;

      for (let i = 0; i < EQ_BAR_COUNT; i++) {
        const a = (i / EQ_BAR_COUNT) * Math.PI * 2;
        const harmonic =
          Math.abs(Math.sin(a * 6 + t * 3.1)) * 0.14 +
          Math.abs(Math.cos(a * 11 - t * 2.4)) * 0.1 +
          Math.abs(Math.sin(a * 3 + t * 1.6)) * 0.08;
        const len = (0.045 + harmonic * (0.72 + activity * 0.55) + pulse * 0.16);
        const r0 = baseR;
        const r1 = baseR + len;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const idx = i * 6;
        pArr[idx] = cosA * r0;
        pArr[idx + 1] = sinA * r0;
        pArr[idx + 2] = 0;
        pArr[idx + 3] = cosA * r1;
        pArr[idx + 4] = sinA * r1;
        pArr[idx + 5] = 0;

        const isAccent = i % 6 === 0;
        const cIn = isAccent ? secondaryCol : primaryCol;
        cArr[idx] = cIn.r * 0.72;
        cArr[idx + 1] = cIn.g * 0.72;
        cArr[idx + 2] = cIn.b * 0.72;
        cArr[idx + 3] = Math.min(1, cIn.r * 1.25 + pulse * 0.2);
        cArr[idx + 4] = Math.min(1, cIn.g * 1.18 + pulse * 0.2);
        cArr[idx + 5] = Math.min(1, cIn.b * 1.12 + pulse * 0.25);
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    };

    const updateSynapses = (t: number, activity: number, pulse: number) => {
      const sAttr = synapseGeo.attributes.position as THREE.BufferAttribute;
      const sArr = sAttr.array as Float32Array;
      for (let i = 0; i < SYNAPSE_COUNT; i++) {
        const bx = synapseBase[i * 3];
        const by = synapseBase[i * 3 + 1];
        const bz = synapseBase[i * 3 + 2];
        const breath = 1 + Math.sin(t * 1.9 + i * 0.14) * (0.025 + 0.015 * activity) + pulse * 0.06;
        sArr[i * 3] = bx * breath;
        sArr[i * 3 + 1] = by * breath;
        sArr[i * 3 + 2] = bz * breath;
      }
      sAttr.needsUpdate = true;

      const wAttr = webGeo.attributes.position as THREE.BufferAttribute;
      const wArr = wAttr.array as Float32Array;
      for (let k = 0; k < webPairs.length; k++) {
        const [a, b] = webPairs[k];
        const idx = k * 6;
        wArr[idx] = sArr[a * 3];
        wArr[idx + 1] = sArr[a * 3 + 1];
        wArr[idx + 2] = sArr[a * 3 + 2];
        wArr[idx + 3] = sArr[b * 3];
        wArr[idx + 4] = sArr[b * 3 + 1];
        wArr[idx + 5] = sArr[b * 3 + 2];
      }
      wAttr.needsUpdate = true;
    };

    const renderFrame = (t: number, dt: number) => {
      const rawIdx = activeRef.current;
      const preset = rawIdx < 0 ? NETWORK_PRESET : MODE_PRESETS[rawIdx % MODE_PRESETS.length];

      targetPrimary.setHex(preset.primary);
      targetSecondary.setHex(preset.secondary);

      const lerpFactor = Math.min(1, dt * 4.5);
      primaryCol.lerp(targetPrimary, lerpFactor);
      secondaryCol.lerp(targetSecondary, lerpFactor);
      state.activity += (preset.activity - state.activity) * lerpFactor;
      state.spin += (preset.spin - state.spin) * lerpFactor;
      state.spread += (preset.spread - state.spread) * lerpFactor;

      pulseRef.current = Math.max(0, pulseRef.current - dt * 1.45);
      const pulse = pulseRef.current;

      // Update core plasma uniforms
      coreUniforms.uTime.value = t;
      coreUniforms.uPrimaryColor.value.copy(primaryCol);
      coreUniforms.uSecondaryColor.value.copy(secondaryCol);
      coreUniforms.uActivity.value = state.activity;
      coreUniforms.uPulse.value = pulse;

      // Core breathing & internal geometric rotations
      const breathe = 1 + Math.sin(t * 2.2) * 0.045 + pulse * 0.09;
      nucleus.scale.setScalar(breathe);
      innerPrism.rotation.y = t * 0.65 * state.spin;
      innerPrism.rotation.x = t * 0.38 * state.spin;
      innerShell.rotation.y = -t * 0.34 * state.spin;
      innerShell.rotation.z = t * 0.22 * state.spin;

      synapseCloud.rotation.y = t * 0.19 * state.spin;
      synapseCloud.rotation.x = Math.sin(t * 0.25) * 0.12;
      webMesh.rotation.copy(synapseCloud.rotation);

      coreGlowMat.color.copy(primaryCol);
      coreGlow.scale.setScalar(3.15 + Math.sin(t * 2.1) * 0.2 + pulse * 0.55);
      goldArcMat.color.copy(primaryCol);
      violetArcMat.color.copy(secondaryCol);

      // Update synaptic cortex & radial audio equalizer
      updateSynapses(t, state.activity, pulse);
      updateEqualizer(t, state.activity, pulse);

      // Counter-rotating concentric HUD planes & segmented gyroscopic arcs
      hudDialPlane.rotation.z = t * 0.09 * state.spin;
      reticlePlane.rotation.z = -t * 0.16 * state.spin;
      eqRing.rotation.z = t * 0.14 * state.spin;

      gyroInner.rotation.z = t * 0.36 * state.spin;
      gyroMid.rotation.z = -t * 0.22 * state.spin;
      gyroViolet.rotation.z = t * 0.18 * state.spin;
      tickRing.rotation.z = -t * 0.07 * state.spin;

      layerInnerHud.scale.setScalar(1 + (state.spread - 1) * 0.45);
      layerOuterHud.scale.setScalar(state.spread);

      // Interactive shockwave pulse ring expansion
      const waveProgress = 1 - pulse;
      if (pulse > 0.01) {
        shockRing.visible = true;
        shockRing.scale.setScalar(1 + waveProgress * 1.85);
        shockMat.opacity = pulse * 0.72;
        shockRing.lookAt(camera.position);
      } else {
        shockRing.visible = false;
      }

      // Gently rising holographic dust motes
      const dAttr = dustGeo.attributes.position as THREE.BufferAttribute;
      const dArr = dAttr.array as Float32Array;
      for (let i = 0; i < DUST_COUNT; i++) {
        const a0 = dustBase[i * 3];
        const r = dustBase[i * 3 + 1];
        const spd = dustBase[i * 3 + 2];
        const a = a0 + t * 0.14 * spd;
        let y = dArr[i * 3 + 1] + dt * spd * 0.42;
        if (y > 2.35) y = -2.25;
        dArr[i * 3] = Math.cos(a) * r;
        dArr[i * 3 + 1] = y;
        dArr[i * 3 + 2] = Math.sin(a) * r;
      }
      dAttr.needsUpdate = true;

      // Multi-depth pointer parallax tilt for true holographic 3D feel
      pointer.x += (pointer.tx - pointer.x) * 0.075;
      pointer.y += (pointer.ty - pointer.y) * 0.075;

      layerCore.rotation.y = pointer.x * 0.28;
      layerCore.rotation.x = pointer.y * 0.2;
      layerInnerHud.rotation.y = pointer.x * 0.44;
      layerInnerHud.rotation.x = pointer.y * 0.3;
      layerOuterHud.rotation.y = pointer.x * 0.56;
      layerOuterHud.rotation.x = pointer.y * 0.36;
      layerEmitter.rotation.y = pointer.x * 0.22;

      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const ms = now - last;
      last = now;
      if (!visible || lost || document.hidden) return;
      if (budget.measure(ms)) resize();
      const dt = Math.min(ms, 50) / 1000;
      elapsed += dt;
      renderFrame(elapsed, dt);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.tx = THREE.MathUtils.clamp(nx, -1.15, 1.15);
      pointer.ty = THREE.MathUtils.clamp(ny, -1.15, 1.15);
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
    };

    resize();
    renderFrame(1.8, 0.016);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) last = performance.now();
      },
      { rootMargin: "120px" },
    );
    intersectionObserver.observe(host);

    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    if (!reduce) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      glowTexture.dispose();
      hudDialTexture.dispose();
      reticleTexture.dispose();
      emitterTexture.dispose();

      releaseRenderer(renderer);
      canvas.remove();
    };
  }, []);

  const triggerPulse = () => {
    pulseRef.current = 1.0;
  };

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={ariaLabel}
      onClick={triggerPulse}
      className={cn("relative aspect-square w-full cursor-pointer select-none", className)}
    >
      {/* Subtle amber-gold + violet ambient backing visible immediately and if WebGL is unavailable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(244,196,92,0.28)_0%,rgba(167,139,250,0.16)_46%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[22%] -z-10 rounded-full border border-accent/20"
      />
    </div>
  );
};

export default AiNeuralCore3D;
