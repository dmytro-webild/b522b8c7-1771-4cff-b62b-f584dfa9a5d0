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

const NODE_COUNT = 6;
const WAVE_SEGMENTS = 96;
const PARTICLE_COUNT = 420;

const createGlowTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  gradient.addColorStop(0.22, "rgba(196, 181, 253, 0.85)");
  gradient.addColorStop(0.5, "rgba(139, 92, 246, 0.3)");
  gradient.addColorStop(1, "rgba(139, 92, 246, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const NODE_CONFIGS = [
  { radius: 2.38, speed: 0.42, phase: 0.0, tilt: 0.34, elev: 0.55 },
  { radius: 2.52, speed: 0.36, phase: 1.05, tilt: -0.28, elev: -0.45 },
  { radius: 2.28, speed: 0.48, phase: 2.1, tilt: 0.45, elev: 0.25 },
  { radius: 2.6, speed: 0.32, phase: 3.14, tilt: -0.36, elev: 0.62 },
  { radius: 2.34, speed: 0.44, phase: 4.18, tilt: 0.24, elev: -0.58 },
  { radius: 2.46, speed: 0.38, phase: 5.22, tilt: -0.42, elev: 0.1 },
] as const;

const AiNeuralCore3D = ({
  activeIndex = 0,
  className,
  ariaLabel = "Interactive 3D AI agent network core",
}: AiNeuralCore3DProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(activeIndex);

  useEffect(() => {
    activeRef.current = activeIndex;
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
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0, 0.25, 9.8);

    const root = new THREE.Group();
    scene.add(root);

    // Lighting — electric violet key, warm champagne gold rim, soft ivory fill
    const ambient = new THREE.AmbientLight(0xd8cff8, 0.55);
    const keyLight = new THREE.DirectionalLight(0xc4b5fd, 2.2);
    keyLight.position.set(4, 5, 6);
    const rimLight = new THREE.DirectionalLight(0xe6cf9c, 1.8);
    rimLight.position.set(-5, -2.5, -4);
    const corePoint = new THREE.PointLight(0xa78bfa, 4.5, 9, 1.6);
    scene.add(ambient, keyLight, rimLight, corePoint);

    const glowTexture = createGlowTexture();

    // Central core — inner luminous sphere + faceted translucent shell + gold lattice
    const innerGeo = new THREE.SphereGeometry(0.46, 28, 28);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xd8c8ff,
      transparent: true,
      opacity: 0.92,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    root.add(innerCore);

    const shellGeo = new THREE.IcosahedronGeometry(0.96, 2);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0x6d4aff,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.72,
      roughness: 0.22,
      metalness: 0.65,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.76,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    root.add(shell);

    const wireGeo = new THREE.IcosahedronGeometry(1.14, 1);
    const wireEdgeGeo = new THREE.WireframeGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xe6cf9c,
      transparent: true,
      opacity: 0.42,
    });
    const wireLattice = new THREE.LineSegments(wireEdgeGeo, wireMat);
    root.add(wireLattice);

    const outerCageGeo = new THREE.IcosahedronGeometry(1.36, 0);
    const outerCageEdgeGeo = new THREE.WireframeGeometry(outerCageGeo);
    const outerCageMat = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.24,
    });
    const outerCage = new THREE.LineSegments(outerCageEdgeGeo, outerCageMat);
    root.add(outerCage);

    // Central volumetric glow sprite
    const coreGlowMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreGlow = new THREE.Sprite(coreGlowMat);
    coreGlow.scale.set(3.4, 3.4, 1);
    root.add(coreGlow);

    // Gyroscopic orbital rings
    const ring1Geo = new THREE.TorusGeometry(1.78, 0.012, 12, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.52,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, 0.3, 0);
    root.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.14, 0.01, 12, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xe6cf9c,
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, -0.5, 0.4);
    root.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.58, 0.008, 12, 128);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0xf5f3ee,
      transparent: true,
      opacity: 0.16,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.48, 0.18, -0.2);
    root.add(ring3);

    // Dynamic 3D AI voice waveform ring around the equator
    const wavePositions = new Float32Array(WAVE_SEGMENTS * 3);
    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute("position", new THREE.BufferAttribute(wavePositions, 3));
    const waveMat = new THREE.LineBasicMaterial({
      color: 0xc4b5fd,
      transparent: true,
      opacity: 0.78,
    });
    const waveLine = new THREE.LineLoop(waveGeo, waveMat);
    waveLine.rotation.x = Math.PI * 0.46;
    root.add(waveLine);

    // Secondary gold echo waveform ring
    const wave2Positions = new Float32Array(WAVE_SEGMENTS * 3);
    const wave2Geo = new THREE.BufferGeometry();
    wave2Geo.setAttribute("position", new THREE.BufferAttribute(wave2Positions, 3));
    const wave2Mat = new THREE.LineBasicMaterial({
      color: 0xe6cf9c,
      transparent: true,
      opacity: 0.38,
    });
    const wave2Line = new THREE.LineLoop(wave2Geo, wave2Mat);
    wave2Line.rotation.x = Math.PI * 0.46;
    root.add(wave2Line);

    // 6 orbiting interconnected AI agent nodes
    const nodeGeo = new THREE.OctahedronGeometry(0.14, 1);
    const nodeHaloGeo = new THREE.TorusGeometry(0.24, 0.008, 8, 32);
    const nodeGroups: THREE.Group[] = [];
    const nodeMaterials: THREE.MeshPhysicalMaterial[] = [];
    const nodeGlowMaterials: THREE.SpriteMaterial[] = [];
    const nodeHaloMaterials: THREE.MeshBasicMaterial[] = [];
    const nodePositions: THREE.Vector3[] = Array.from(
      { length: NODE_COUNT },
      () => new THREE.Vector3(),
    );

    for (let i = 0; i < NODE_COUNT; i++) {
      const group = new THREE.Group();
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xc4b5fd,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.85,
        roughness: 0.25,
        metalness: 0.55,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      group.add(mesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xe6cf9c,
        transparent: true,
        opacity: 0.35,
      });
      const halo = new THREE.Mesh(nodeHaloGeo, haloMat);
      halo.rotation.x = Math.PI * 0.5;
      group.add(halo);

      const glowMat = new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xc4b5fd,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(glowMat);
      sprite.scale.set(0.95, 0.95, 1);
      group.add(sprite);

      nodeGroups.push(group);
      nodeMaterials.push(mat);
      nodeGlowMaterials.push(glowMat);
      nodeHaloMaterials.push(haloMat);
      root.add(group);
    }

    // Dynamic connection lines: 6 core-to-node + 6 ring neighbor links = 12 segments
    const totalSegments = NODE_COUNT * 2;
    const linkPositions = new Float32Array(totalSegments * 2 * 3);
    const linkColors = new Float32Array(totalSegments * 2 * 3);
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPositions, 3));
    linkGeo.setAttribute("color", new THREE.BufferAttribute(linkColors, 3));
    const linkMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.56,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const links = new THREE.LineSegments(linkGeo, linkMat);
    root.add(links);

    // Traveling data pulse packets along the 6 core-to-node beams
    const pulsePositions = new Float32Array(NODE_COUNT * 3);
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePositions, 3));
    const pulseMat = new THREE.PointsMaterial({
      map: glowTexture,
      color: 0xe6cf9c,
      size: 0.34,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulses = new THREE.Points(pulseGeo, pulseMat);
    root.add(pulses);

    // Ambient spatial particle cloud
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
    const particleColors = new Float32Array(PARTICLE_COUNT * 3);
    const violetColor = new THREE.Color(0xa78bfa);
    const goldColor = new THREE.Color(0xe6cf9c);
    const ivoryColor = new THREE.Color(0xf5f3ee);
    const tempColor = new THREE.Color();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.65 + Math.pow(Math.random(), 0.72) * 3.1;
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.82;
      particlePositions[i * 3 + 2] = r * Math.cos(phi);

      const pick = Math.random();
      if (pick < 0.62) tempColor.copy(violetColor);
      else if (pick < 0.86) tempColor.copy(goldColor);
      else tempColor.copy(ivoryColor);
      particleColors[i * 3] = tempColor.r;
      particleColors[i * 3 + 1] = tempColor.g;
      particleColors[i * 3 + 2] = tempColor.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));
    const particleMat = new THREE.PointsMaterial({
      map: glowTexture,
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    root.add(particles);

    const activeGold = new THREE.Color(0xe6cf9c);
    const baseViolet = new THREE.Color(0xa78bfa);
    const coreTint = new THREE.Color(0xd8c8ff);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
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
      camera.position.z = width < 480 ? 10.6 : 9.8;
      camera.updateProjectionMatrix();
    };

    const updateWave = (t: number, ampBoost: number) => {
      const waveAttr = waveGeo.attributes.position as THREE.BufferAttribute;
      const wave2Attr = wave2Geo.attributes.position as THREE.BufferAttribute;
      const w1 = waveAttr.array as Float32Array;
      const w2 = wave2Attr.array as Float32Array;
      const baseR = 1.56;
      const baseR2 = 1.68;

      for (let i = 0; i < WAVE_SEGMENTS; i++) {
        const angle = (i / WAVE_SEGMENTS) * Math.PI * 2;
        const mod =
          Math.sin(angle * 6 + t * 2.4) * 0.08 +
          Math.cos(angle * 10 - t * 3.1) * 0.045 +
          Math.sin(angle * 3 + t * 1.4) * 0.05;
        const r = baseR + mod * ampBoost;
        w1[i * 3] = Math.cos(angle) * r;
        w1[i * 3 + 1] = Math.sin(angle) * r;
        w1[i * 3 + 2] = Math.sin(angle * 4 + t * 1.9) * 0.09 * ampBoost;

        const mod2 =
          Math.cos(angle * 8 - t * 1.9) * 0.055 +
          Math.sin(angle * 5 + t * 2.6) * 0.035;
        const r2 = baseR2 + mod2 * ampBoost;
        w2[i * 3] = Math.cos(angle) * r2;
        w2[i * 3 + 1] = Math.sin(angle) * r2;
        w2[i * 3 + 2] = Math.cos(angle * 3 - t * 1.3) * 0.08 * ampBoost;
      }
      waveAttr.needsUpdate = true;
      wave2Attr.needsUpdate = true;
    };

    const renderFrame = (t: number) => {
      const rawActive = activeRef.current;
      const isNetworkAll = rawActive < 0;
      const currentActive = isNetworkAll ? -1 : rawActive % NODE_COUNT;
      const isVoice = currentActive === 0;
      const ampBoost = isVoice ? 1.32 : isNetworkAll ? 1.15 : 0.92;

      const breathe = 1 + Math.sin(t * 1.8) * 0.055;
      innerCore.scale.setScalar(breathe);
      shell.rotation.y = t * 0.22;
      shell.rotation.x = t * 0.14;
      wireLattice.rotation.y = -t * 0.18;
      wireLattice.rotation.z = t * 0.09;
      outerCage.rotation.y = t * 0.11;
      outerCage.rotation.x = -t * 0.08;

      ring1.rotation.z = t * 0.28;
      ring2.rotation.z = -t * 0.21;
      ring3.rotation.z = t * 0.12;
      particles.rotation.y = t * 0.04;
      particles.rotation.x = Math.sin(t * 0.2) * 0.06;

      coreGlow.scale.setScalar((isNetworkAll ? 3.5 : 3.25) + Math.sin(t * 2.1) * 0.26);
      linkMat.opacity += ((isNetworkAll ? 0.9 : 0.56) - linkMat.opacity) * 0.12;
      wireMat.opacity += ((isNetworkAll ? 0.62 : 0.42) - wireMat.opacity) * 0.12;
      outerCageMat.opacity += ((isNetworkAll ? 0.4 : 0.24) - outerCageMat.opacity) * 0.12;
      updateWave(t, ampBoost);

      const linkPosAttr = linkGeo.attributes.position as THREE.BufferAttribute;
      const linkColAttr = linkGeo.attributes.color as THREE.BufferAttribute;
      const lPos = linkPosAttr.array as Float32Array;
      const lCol = linkColAttr.array as Float32Array;

      const pulsePosAttr = pulseGeo.attributes.position as THREE.BufferAttribute;
      const pPos = pulsePosAttr.array as Float32Array;

      for (let i = 0; i < NODE_COUNT; i++) {
        const cfg = NODE_CONFIGS[i];
        const a = t * cfg.speed + cfg.phase;
        const x = Math.cos(a) * cfg.radius;
        const z = Math.sin(a) * cfg.radius * Math.cos(cfg.tilt);
        const y = Math.sin(a * 1.4 + cfg.phase) * cfg.elev + Math.sin(a) * cfg.radius * Math.sin(cfg.tilt) * 0.35;

        nodePositions[i].set(x, y, z);
        const group = nodeGroups[i];
        group.position.copy(nodePositions[i]);
        group.rotation.y = t * 0.8 + i;
        group.rotation.x = t * 0.45;

        const isActive = isNetworkAll || i === currentActive;
        const targetScale = isNetworkAll ? 1.22 : isActive ? 1.42 : 0.94;
        group.scale.lerp(tempVec.set(targetScale, targetScale, targetScale), 0.12);

        const nMat = nodeMaterials[i];
        const gMat = nodeGlowMaterials[i];
        const hMat = nodeHaloMaterials[i];
        if (isActive) {
          nMat.color.lerp(activeGold, 0.14);
          nMat.emissive.lerp(activeGold, 0.1);
          gMat.color.lerp(activeGold, 0.14);
          gMat.opacity = isNetworkAll ? 0.88 : 0.95;
          hMat.opacity = isNetworkAll ? 0.72 : 0.88;
        } else {
          nMat.color.lerp(coreTint, 0.12);
          nMat.emissive.lerp(baseViolet, 0.12);
          gMat.color.lerp(baseViolet, 0.12);
          gMat.opacity = 0.56;
          hMat.opacity = 0.25;
        }

        // Core-to-node link
        const baseIdx = i * 6;
        lPos[baseIdx] = 0;
        lPos[baseIdx + 1] = 0;
        lPos[baseIdx + 2] = 0;
        lPos[baseIdx + 3] = x;
        lPos[baseIdx + 4] = y;
        lPos[baseIdx + 5] = z;

        const cA = isActive ? activeGold : baseViolet;
        const cB = isActive ? activeGold : coreTint;
        lCol[baseIdx] = cA.r;
        lCol[baseIdx + 1] = cA.g;
        lCol[baseIdx + 2] = cA.b;
        lCol[baseIdx + 3] = cB.r;
        lCol[baseIdx + 4] = cB.g;
        lCol[baseIdx + 5] = cB.b;

        // Data pulse packet along core-to-node link
        const travel = ((t * (0.48 + i * 0.05) + i * 0.19) % 1);
        const eased = travel < 0.5 ? travel * 2 : 2 - travel * 2;
        pPos[i * 3] = x * eased;
        pPos[i * 3 + 1] = y * eased;
        pPos[i * 3 + 2] = z * eased;
      }

      // Neighbor-to-neighbor ring connections
      for (let i = 0; i < NODE_COUNT; i++) {
        const next = (i + 1) % NODE_COUNT;
        const idx = (NODE_COUNT + i) * 6;
        const p1 = nodePositions[i];
        const p2 = nodePositions[next];
        lPos[idx] = p1.x;
        lPos[idx + 1] = p1.y;
        lPos[idx + 2] = p1.z;
        lPos[idx + 3] = p2.x;
        lPos[idx + 4] = p2.y;
        lPos[idx + 5] = p2.z;

        const highlighted = isNetworkAll || i === currentActive || next === currentActive;
        const lc = highlighted ? activeGold : baseViolet;
        const dim = isNetworkAll ? 0.92 : highlighted ? 0.72 : 0.36;
        lCol[idx] = lc.r * dim;
        lCol[idx + 1] = lc.g * dim;
        lCol[idx + 2] = lc.b * dim;
        lCol[idx + 3] = lc.r * dim;
        lCol[idx + 4] = lc.g * dim;
        lCol[idx + 5] = lc.b * dim;
      }

      linkPosAttr.needsUpdate = true;
      linkColAttr.needsUpdate = true;
      pulsePosAttr.needsUpdate = true;

      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;
      root.rotation.y = pointer.x * 0.42;
      root.rotation.x = pointer.y * 0.28 + 0.08;

      renderer.render(scene, camera);
    };

    const tempVec = new THREE.Vector3(1, 1, 1);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const ms = now - last;
      last = now;
      if (!visible || lost || document.hidden) return;
      if (budget.measure(ms)) resize();
      elapsed += Math.min(ms, 50) / 1000;
      renderFrame(elapsed);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.tx = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      pointer.ty = THREE.MathUtils.clamp(ny, -1.2, 1.2);
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
    };

    resize();
    renderFrame(1.4);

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

      innerGeo.dispose();
      innerMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      wireGeo.dispose();
      wireEdgeGeo.dispose();
      wireMat.dispose();
      outerCageGeo.dispose();
      outerCageEdgeGeo.dispose();
      outerCageMat.dispose();
      coreGlowMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
      wave2Geo.dispose();
      wave2Mat.dispose();
      nodeGeo.dispose();
      nodeHaloGeo.dispose();
      nodeMaterials.forEach((m) => m.dispose());
      nodeGlowMaterials.forEach((m) => m.dispose());
      nodeHaloMaterials.forEach((m) => m.dispose());
      linkGeo.dispose();
      linkMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      glowTexture.dispose();

      releaseRenderer(renderer);
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={ariaLabel}
      className={cn("relative aspect-square w-full select-none", className)}
    >
      {/* Subtle ambient CSS backing visible immediately and if WebGL is unavailable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28)_0%,rgba(109,40,217,0.12)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[22%] -z-10 rounded-full border border-violet-300/15"
      />
    </div>
  );
};

export default AiNeuralCore3D;
