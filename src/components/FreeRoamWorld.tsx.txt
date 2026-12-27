"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  STATIONS,
  type AudienceMode,
  type MaterialMode,
  type MonumentKind,
  type PortfolioStation,
  type ThemeMode,
} from "@/data/portfolio";

interface FreeRoamWorldProps {
  theme: ThemeMode;
  material: MaterialMode;
  audience: AudienceMode;
  paused: boolean;
  audioActive: boolean;
  getAudioPulse: () => number;
  onInspectStation: (station: PortfolioStation) => void;
  onOpenNormalView: () => void;
  onExitWorld: () => void;
}

const SKY_VERT = `
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SKY_FRAG = `
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uGlow;
varying vec3 vWorldPos;
void main() {
  vec3 dir = normalize(vWorldPos);
  float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, pow(h, 0.62));
  float band = exp(-abs(dir.y - 0.04) * 14.0);
  col += uGlow * band * 0.35;
  gl_FragColor = vec4(col, 1.0);
}
`;

const ORB_VERT = `
uniform float uTime;
uniform float uPulse;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vec3 n = normalize(normal);
  float disp = sin(position.x * 3.1 + uTime * 1.4) * cos(position.y * 3.1 - uTime * 1.1) * (0.09 + uPulse * 0.06);
  vec3 displaced = position + n * disp;
  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vNormal = normalize(normalMatrix * n);
  vViewDir = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`;

const ORB_FRAG = `
uniform vec3 uBase;
uniform vec3 uRim;
uniform float uGlass;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  float ndv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 2.4);
  vec3 col = mix(uBase, uRim, fres * (0.72 + uGlass * 0.25));
  float alpha = mix(0.96, 0.78, uGlass * (1.0 - fres));
  gl_FragColor = vec4(col, alpha);
}
`;

const WATER_VERT = `
uniform float uTime;
varying vec2 vUv;
varying float vWave;
void main() {
  vUv = uv;
  vec3 p = position;
  float w = sin(p.x * 0.14 + uTime * 0.9) * 0.12 + cos(p.y * 0.16 - uTime * 0.7) * 0.1;
  p.z += w;
  vWave = w;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

const WATER_FRAG = `
uniform vec3 uDeep;
uniform vec3 uHighlight;
varying vec2 vUv;
varying float vWave;
void main() {
  float dist = length(vUv - 0.5) * 2.0;
  float sheen = smoothstep(-0.18, 0.22, vWave) * 0.22;
  vec3 col = mix(uDeep, uHighlight, sheen);
  float fade = 1.0 - smoothstep(0.68, 1.0, dist);
  gl_FragColor = vec4(col, fade * 0.9);
}
`;

function buildMonumentMesh(
  kind: MonumentKind,
  bodyMat: THREE.MeshStandardMaterial,
  accentMat: THREE.MeshStandardMaterial
): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.95, 0.65, 24), bodyMat);
  base.position.y = 0.325;
  g.add(base);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.06, 10, 32), accentMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.66;
  g.add(rim);

  switch (kind) {
    case "firewall-arch": {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.24, 14, 28, Math.PI), bodyMat);
      arch.position.y = 1.1;
      g.add(arch);
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), accentMat);
      core.position.y = 2.0;
      core.userData.spin = true;
      g.add(core);
      break;
    }
    case "prism-obelisk": {
      const ob = new THREE.Mesh(new THREE.ConeGeometry(1.05, 4.1, 4), bodyMat);
      ob.position.y = 2.7;
      g.add(ob);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.07, 10, 28), accentMat);
      ring.position.y = 2.3;
      ring.rotation.x = 1.1;
      ring.userData.spin = true;
      g.add(ring);
      break;
    }
    case "dual-monolith": {
      const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 3.6, 0.75), bodyMat);
      m1.position.set(-0.72, 2.45, 0);
      const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 3.1, 0.75), bodyMat);
      m2.position.set(0.72, 2.2, 0);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.22, 0.22), accentMat);
      bridge.position.y = 3.2;
      g.add(m1, m2, bridge);
      break;
    }
    case "glass-dome": {
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(1.45, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
        bodyMat
      );
      dome.position.y = 0.68;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.06, 10, 32), accentMat);
      halo.position.y = 1.5;
      halo.rotation.x = 0.75;
      halo.userData.spin = true;
      g.add(dome, halo);
      break;
    }
    case "radar-dishes": {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 3.3, 12), bodyMat);
      mast.position.y = 2.3;
      const dish = new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.55, 20, 1, true), accentMat);
      dish.position.set(0, 3.65, 0.25);
      dish.rotation.x = Math.PI * 0.65;
      dish.userData.spin = true;
      g.add(mast, dish);
      break;
    }
    case "luxury-plinth": {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 1.5), bodyMat);
      plinth.position.y = 1.75;
      const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 0), accentMat);
      gem.position.y = 3.55;
      gem.userData.spin = true;
      g.add(plinth, gem);
      break;
    }
    case "qa-gate": {
      const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 3.4, 12), bodyMat);
      p1.position.set(-1.1, 2.35, 0);
      const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 3.4, 12), bodyMat);
      p2.position.set(1.1, 2.35, 0);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.26, 0.35), accentMat);
      bar.position.y = 3.95;
      g.add(p1, p2, bar);
      break;
    }
    case "cinema-spire": {
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.85, 3.9, 6), bodyMat);
      spire.position.y = 2.6;
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), accentMat);
      beacon.position.y = 4.75;
      g.add(spire, beacon);
      break;
    }
    case "tactical-tower": {
      const t1 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.5, 1.3), bodyMat);
      t1.position.y = 1.4;
      const t2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.5, 0.9), bodyMat);
      t2.position.y = 2.9;
      const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), accentMat);
      cap.position.y = 4.15;
      cap.userData.spin = true;
      g.add(t1, t2, cap);
      break;
    }
    case "relay-hub": {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 3.1, 14), bodyMat);
      col.position.y = 2.2;
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.07, 10, 24), accentMat);
      r1.position.y = 2.2;
      r1.rotation.x = Math.PI / 2;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.07, 10, 24), accentMat);
      r2.position.y = 3.1;
      r2.rotation.x = Math.PI / 2;
      g.add(col, r1, r2);
      break;
    }
    case "mech-console": {
      const desk = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.4, 1.1), bodyMat);
      desk.position.y = 1.35;
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.95, 0.14), accentMat);
      screen.position.set(0, 2.55, -0.15);
      screen.rotation.x = -0.22;
      g.add(desk, screen);
      break;
    }
    case "naval-compass": {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.85, 2.1, 16), bodyMat);
      ped.position.y = 1.7;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.09, 10, 32), accentMat);
      ring.position.y = 3.35;
      ring.userData.spin = true;
      const needle = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.9, 4), accentMat);
      needle.position.y = 3.35;
      needle.rotation.z = Math.PI / 2;
      needle.userData.spin = true;
      g.add(ped, ring, needle);
      break;
    }
  }

  return g;
}

export default function FreeRoamWorld({
  theme,
  material,
  audience,
  paused,
  audioActive,
  getAudioPulse,
  onInspectStation,
  onOpenNormalView,
  onExitWorld,
}: FreeRoamWorldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [nearbyStation, setNearbyStation] = useState<PortfolioStation | null>(null);
  const [autopilotId, setAutopilotId] = useState<string | null>(null);
  const [webglError, setWebglError] = useState(false);

  const themeRef = useRef(theme);
  const materialRef = useRef(material);
  const pausedRef = useRef(paused);
  const audioRef = useRef(audioActive);
  const pulseRef = useRef(getAudioPulse);
  const inspectRef = useRef(onInspectStation);
  const autopilotTargetRef = useRef<PortfolioStation | null>(null);
  const joyInputRef = useRef({ x: 0, y: 0 });
  const joyOriginRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [joyKnob, setJoyKnob] = useState({ x: 0, y: 0 });

  themeRef.current = theme;
  materialRef.current = material;
  pausedRef.current = paused;
  audioRef.current = audioActive;
  pulseRef.current = getAudioPulse;
  inspectRef.current = onInspectStation;

  const isLight = theme === "light";

  const flyToStation = (station: PortfolioStation) => {
    autopilotTargetRef.current = station;
    setAutopilotId(station.id);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    container.replaceChildren(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.2, 260);
    camera.position.set(0, 7.6, 15.8);

    const fog = new THREE.FogExp2(0x060b16, 0.0115);
    scene.fog = fog;

    // Sky dome
    const skyUniforms = {
      uTop: { value: new THREE.Color(0x040711) },
      uHorizon: { value: new THREE.Color(0x0f1f3a) },
      uGlow: { value: new THREE.Color(0x38bdf8) },
    };
    const skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(180, 28, 20), skyMat);
    scene.add(skyMesh);

    // Water sea
    const waterUniforms = {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(0x071324) },
      uHighlight: { value: new THREE.Color(0x164e63) },
    };
    const waterMat = new THREE.ShaderMaterial({
      vertexShader: WATER_VERT,
      fragmentShader: WATER_FRAG,
      uniforms: waterUniforms,
      transparent: true,
    });
    const waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(240, 240, 64, 64), waterMat);
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.y = -0.18;
    scene.add(waterMesh);

    // Lighting
    const hemi = new THREE.HemisphereLight(0xbbe8ff, 0x0b1220, 1.05);
    scene.add(hemi);
    const dirLight = new THREE.DirectionalLight(0xe0f2fe, 1.35);
    dirLight.position.set(22, 34, 18);
    scene.add(dirLight);
    const rimLight = new THREE.PointLight(0x38bdf8, 28, 45, 1.6);
    rimLight.position.set(0, 7.5, 0);
    scene.add(rimLight);

    // Central Dais + Raised Hero Orb (y=5.15, gyro rings r=3.85 / 3.15, zero dais clipping)
    const daisMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.72,
      roughness: 0.28,
    });
    const daisRimMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.35,
      metalness: 0.4,
      roughness: 0.2,
    });
    const dais = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 6.2, 0.85, 40), daisMat);
    dais.position.y = 0.28;
    scene.add(dais);

    const daisRim = new THREE.Mesh(new THREE.TorusGeometry(5.3, 0.1, 12, 64), daisRimMat);
    daisRim.rotation.x = Math.PI / 2;
    daisRim.position.y = 0.72;
    scene.add(daisRim);

    const orbUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uBase: { value: new THREE.Color(0x0c4a6e) },
      uRim: { value: new THREE.Color(0x7dd3fc) },
      uGlass: { value: 0 },
    };
    const orbMat = new THREE.ShaderMaterial({
      vertexShader: ORB_VERT,
      fragmentShader: ORB_FRAG,
      uniforms: orbUniforms,
      transparent: true,
    });
    const heroOrb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.95, 5), orbMat);
    heroOrb.position.set(0, 5.15, 0);
    scene.add(heroOrb);

    const gyroOuter = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.065, 12, 64), daisRimMat);
    gyroOuter.position.set(0, 5.15, 0);
    scene.add(gyroOuter);

    const gyroInner = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.055, 12, 56), daisRimMat);
    gyroInner.position.set(0, 5.15, 0);
    scene.add(gyroInner);

    // 12 Sculpted Station Monuments
    const stationBodyMats: THREE.MeshStandardMaterial[] = [];
    const clickableMeshes: THREE.Object3D[] = [];
    const spinNodes: THREE.Object3D[] = [];
    const colliders: { x: number; z: number; r: number }[] = [{ x: 0, z: 0, r: 6.4 }];

    STATIONS.forEach((st) => {
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.72,
        roughness: 0.26,
      });
      const accentColor = new THREE.Color(st.accentHex);
      const accentMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.85,
        metalness: 0.35,
        roughness: 0.22,
      });
      stationBodyMats.push(bodyMat);

      const monument = buildMonumentMesh(st.monument, bodyMat, accentMat);
      monument.position.set(st.position[0], 0, st.position[1]);
      monument.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData.stationId = st.id;
          clickableMeshes.push(child);
        }
        if (child.userData.spin) {
          spinNodes.push(child);
        }
      });
      scene.add(monument);
      colliders.push({ x: st.position[0], z: st.position[1], r: 3.3 });
    });

    // Sleek Hover-Skimmer Craft
    const craft = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.82,
      roughness: 0.2,
    });
    const wingAccentMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.4,
      metalness: 0.2,
      roughness: 0.15,
    });
    const hull = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.35, 6), hullMat);
    hull.rotation.x = -Math.PI / 2;
    hull.scale.set(1.15, 1, 0.45);
    craft.add(hull);

    const wingGeo = new THREE.BoxGeometry(2.35, 0.08, 0.52);
    const wings = new THREE.Mesh(wingGeo, hullMat);
    wings.position.set(0, -0.02, 0.35);
    craft.add(wings);

    const tipL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.48), wingAccentMat);
    tipL.position.set(-1.18, -0.01, 0.35);
    const tipR = tipL.clone();
    tipR.position.x = 1.18;
    const thruster = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), wingAccentMat);
    thruster.position.set(0, 0, 1.15);
    craft.add(tipL, tipR, thruster);

    craft.position.set(0, 1.1, 9.6);
    scene.add(craft);

    // Starfield / Atmospheric particles
    const starCount = 320;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 25 + Math.random() * 115;
      starPos[i * 3] = Math.cos(angle) * dist;
      starPos[i * 3 + 1] = 4 + Math.random() * 58;
      starPos[i * 3 + 2] = Math.sin(angle) * dist;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.32,
      transparent: true,
      opacity: 0.72,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    let lastSyncedThemeKey = "";
    const syncThemeMaterials = () => {
      const t = themeRef.current;
      const m = materialRef.current;
      const key = `${t}:${m}`;
      if (key === lastSyncedThemeKey) return;
      lastSyncedThemeKey = key;

      const light = t === "light";
      const glass = m === "glass";

      fog.color.setHex(light ? 0xdbeafe : 0x060b16);
      skyUniforms.uTop.value.setHex(light ? 0x60a5fa : 0x040711);
      skyUniforms.uHorizon.value.setHex(light ? 0xeff6ff : 0x0f1f3a);
      skyUniforms.uGlow.value.setHex(light ? 0x38bdf8 : 0x38bdf8);

      waterUniforms.uDeep.value.setHex(light ? 0x93c5fd : 0x071324);
      waterUniforms.uHighlight.value.setHex(light ? 0xe0f2fe : 0x164e63);

      orbUniforms.uBase.value.setHex(light ? 0x0284c7 : 0x0c4a6e);
      orbUniforms.uRim.value.setHex(light ? 0xffffff : 0x7dd3fc);
      orbUniforms.uGlass.value = glass ? 1 : 0;

      daisMat.color.setHex(light ? 0xcbd5e1 : 0x1e293b);
      daisMat.metalness = glass ? 0.25 : 0.74;
      daisMat.roughness = glass ? 0.14 : 0.28;

      stationBodyMats.forEach((mat) => {
        mat.color.setHex(light ? 0xe2e8f0 : 0x1e293b);
        mat.metalness = glass ? 0.24 : 0.74;
        mat.roughness = glass ? 0.14 : 0.26;
      });

      hullMat.color.setHex(light ? 0x1e293b : 0xe2e8f0);
      starMat.color.setHex(light ? 0x0284c7 : 0xbae6fd);
      starMat.opacity = light ? 0.45 : 0.72;
      hemi.intensity = light ? 1.45 : 1.05;
    };

    syncThemeMaterials();

    const keys = new Set<string>();
    const onKeyDown = (e: KeyboardEvent) => {
      if (pausedRef.current) return;
      const k = e.key.toLowerCase();
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"].includes(k)) {
        keys.add(k);
        if (autopilotTargetRef.current) {
          autopilotTargetRef.current = null;
          setAutopilotId(null);
        }
      }
      if (k === "e" || k === "enter") {
        const nearest = findNearestStation(craft.position.x, craft.position.z);
        if (nearest && nearest.dist < 8.6) {
          inspectRef.current(nearest.station);
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    // Raycast click on monuments
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onCanvasClick = (e: MouseEvent) => {
      if (pausedRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const stId = hits[0].object.userData.stationId as string | undefined;
        const found = STATIONS.find((s) => s.id === stId);
        if (found) {
          const dist = Math.hypot(
            craft.position.x - found.position[0],
            craft.position.z - found.position[1]
          );
          if (dist < 11) {
            inspectRef.current(found);
          } else {
            autopilotTargetRef.current = found;
            setAutopilotId(found.id);
          }
        }
      }
    };
    renderer.domElement.addEventListener("click", onCanvasClick);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const findNearestStation = (x: number, z: number) => {
      let best: { station: PortfolioStation; dist: number } | null = null;
      for (const st of STATIONS) {
        const d = Math.hypot(x - st.position[0], z - st.position[1]);
        if (!best || d < best.dist) best = { station: st, dist: d };
      }
      return best;
    };

    let heading = 0;
    let velX = 0;
    let velZ = 0;
    let lastNearbyId: string | null = null;
    let lastTime = performance.now();
    let rafId = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (pausedRef.current || document.hidden) return;
      syncThemeMaterials();

      const t = now * 0.001;
      const pulse = audioRef.current ? pulseRef.current() : 0;

      waterUniforms.uTime.value = t;
      orbUniforms.uTime.value = t;
      orbUniforms.uPulse.value = pulse;

      heroOrb.rotation.y = t * 0.25;
      gyroOuter.rotation.x = t * 0.42;
      gyroOuter.rotation.y = t * 0.28;
      gyroInner.rotation.z = -t * 0.52;
      gyroInner.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.4) * 0.25;

      spinNodes.forEach((node, idx) => {
        node.rotation.y = t * (0.55 + (idx % 3) * 0.18);
      });

      // Controls: keyboard + mobile joystick + smart CW/CCW autopilot avoidance
      let fwd = 0;
      let turn = 0;
      if (keys.has("w") || keys.has("arrowup")) fwd += 1;
      if (keys.has("s") || keys.has("arrowdown")) fwd -= 0.7;
      if (keys.has("a") || keys.has("arrowleft")) turn += 1;
      if (keys.has("d") || keys.has("arrowright")) turn -= 1;

      if (Math.abs(joyInputRef.current.y) > 0.08) fwd -= joyInputRef.current.y;
      if (Math.abs(joyInputRef.current.x) > 0.08) turn -= joyInputRef.current.x;

      const target = autopilotTargetRef.current;
      if (target) {
        const dx = target.position[0] - craft.position.x;
        const dz = target.position[1] - craft.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 6.4) {
          autopilotTargetRef.current = null;
          setAutopilotId(null);
        } else {
          let desiredX = dx / dist;
          let desiredZ = dz / dist;

          // Smart CW/CCW tangent steering around central dais or intermediate monuments
          for (const col of colliders) {
            if (Math.hypot(col.x - target.position[0], col.z - target.position[1]) < 0.5) continue;
            const ocx = col.x - craft.position.x;
            const ocz = col.z - craft.position.z;
            const dCol = Math.hypot(ocx, ocz);
            if (dCol < col.r + 3.2 && dCol > 0.1) {
              const cross = desiredX * ocz - desiredZ * ocx;
              const sign = cross >= 0 ? -1 : 1;
              const tangX = (-ocz / dCol) * sign;
              const tangZ = (ocx / dCol) * sign;
              const weight = (col.r + 3.2 - dCol) / (col.r + 3.2);
              desiredX += tangX * weight * 1.45;
              desiredZ += tangZ * weight * 1.45;
            }
          }

          const desiredHeading = Math.atan2(-desiredX, -desiredZ);
          let diff = desiredHeading - heading;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          heading += Math.max(-2.8 * dt, Math.min(2.8 * dt, diff * 4.5 * dt));
          fwd = 1.08;
        }
      } else {
        heading += turn * 2.15 * dt;
      }

      const boost = keys.has("shift") ? 1.48 : 1.0;
      const accel = fwd * 22 * boost;
      velX += -Math.sin(heading) * accel * dt;
      velZ += -Math.cos(heading) * accel * dt;

      const damping = Math.exp(-3.4 * dt);
      velX *= damping;
      velZ *= damping;

      craft.position.x += velX * dt;
      craft.position.z += velZ * dt;

      // World boundary clamp
      const rWorld = Math.hypot(craft.position.x, craft.position.z);
      if (rWorld > 56) {
        craft.position.x = (craft.position.x / rWorld) * 56;
        craft.position.z = (craft.position.z / rWorld) * 56;
      }

      // Collision velocity projection against dais & monuments
      for (const col of colliders) {
        const dx = craft.position.x - col.x;
        const dz = craft.position.z - col.z;
        const dist = Math.hypot(dx, dz);
        const minDist = col.r + 1.05;
        if (dist < minDist && dist > 0.001) {
          const nx = dx / dist;
          const nz = dz / dist;
          craft.position.x = col.x + nx * minDist;
          craft.position.z = col.z + nz * minDist;
          const vn = velX * nx + velZ * nz;
          if (vn < 0) {
            velX -= vn * nx;
            velZ -= vn * nz;
          }
        }
      }

      craft.position.y = 1.08 + Math.sin(t * 2.4) * 0.14;
      craft.rotation.y = heading;
      craft.rotation.z = THREE.MathUtils.lerp(craft.rotation.z, turn * 0.24, 0.12);

      // Chase camera
      const camTargetX = craft.position.x + Math.sin(heading) * 7.8;
      const camTargetZ = craft.position.z + Math.cos(heading) * 7.8;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, 1 - Math.exp(-5.2 * dt));
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 5.1, 1 - Math.exp(-4.5 * dt));
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, camTargetZ, 1 - Math.exp(-5.2 * dt));
      camera.lookAt(craft.position.x, 1.85, craft.position.z);

      // Proximity station detection
      const nearest = findNearestStation(craft.position.x, craft.position.z);
      const nextId = nearest && nearest.dist < 8.6 ? nearest.station.id : null;
      if (nextId !== lastNearbyId) {
        lastNearbyId = nextId;
        setNearbyStation(nextId && nearest ? nearest.station : null);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("click", onCanvasClick);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, []);

  const handleJoyStart = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    joyOriginRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      active: true,
    };
    if (autopilotTargetRef.current) {
      autopilotTargetRef.current = null;
      setAutopilotId(null);
    }
    handleJoyMove(e);
  };

  const handleJoyMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!joyOriginRef.current.active) return;
    const maxR = 32;
    const dx = e.clientX - joyOriginRef.current.x;
    const dy = e.clientY - joyOriginRef.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const nx = dist > 0.001 ? (dx / dist) * (clamped / maxR) : 0;
    const ny = dist > 0.001 ? (dy / dist) * (clamped / maxR) : 0;
    joyInputRef.current = { x: nx, y: ny };
    setJoyKnob({ x: nx * maxR, y: ny * maxR });
  };

  const handleJoyEnd = () => {
    joyOriginRef.current.active = false;
    joyInputRef.current = { x: 0, y: 0 };
    setJoyKnob({ x: 0, y: 0 });
  };

  const hudBg = isLight
    ? "bg-white/80 text-slate-900 border-slate-900/10"
    : "bg-slate-950/75 text-slate-100 border-white/15";

  return (
    <div className="relative h-screen w-full overflow-hidden select-none">
      <div ref={containerRef} className="absolute inset-0 h-full w-full" />

      {webglError && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/90 p-6 text-center text-white">
          <div className="max-w-md space-y-4 rounded-2xl border border-white/15 bg-slate-900/90 p-6">
            <h2 className="font-display text-2xl">WebGL2 Unavailable on This Device</h2>
            <p className="text-sm text-slate-300">
              Your browser paused or disabled 3D hardware acceleration. You can browse all 12
              verified engineering stations and credentials instantly in Normal View.
            </p>
            <button
              type="button"
              onClick={onOpenNormalView}
              className="rounded-full bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-sky-400"
            >
              Open Normal View
            </button>
          </div>
        </div>
      )}

      {/* Top Left World HUD */}
      <div className="pointer-events-none absolute left-3 top-16 z-20 flex flex-wrap items-center gap-2 sm:left-5 sm:top-20">
        <button
          type="button"
          onClick={onExitWorld}
          className={`pointer-events-auto rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition hover:scale-[1.02] ${hudBg}`}
        >
          ← Pre-Entry
        </button>
        <div
          className={`hidden rounded-full border px-3 py-1.5 font-mono text-[11px] backdrop-blur-md md:block ${hudBg}`}
        >
          WASD / Arrows · Shift Boost · Click Monument or Station Rail
        </div>
      </div>

      {/* Nearby Station Inspect Prompt */}
      {nearbyStation && (
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-20 flex justify-center px-4">
          <div
            className={`pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl border px-4 py-2.5 shadow-2xl backdrop-blur-xl ${hudBg}`}
          >
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400">
                {nearbyStation.code} · In Range
              </div>
              <div className="truncate text-sm font-semibold">{nearbyStation.title}</div>
            </div>
            <button
              type="button"
              onClick={() => onInspectStation(nearbyStation)}
              className="shrink-0 rounded-full bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Inspect [E]
            </button>
          </div>
        </div>
      )}

      {/* Mobile Touch Joystick */}
      <div
        onPointerDown={handleJoyStart}
        onPointerMove={handleJoyMove}
        onPointerUp={handleJoyEnd}
        onPointerCancel={handleJoyEnd}
        aria-label="Touch steering joystick"
        className={`absolute bottom-24 left-4 z-20 flex h-24 w-24 touch-none items-center justify-center rounded-full border backdrop-blur-md md:hidden ${hudBg}`}
      >
        <span className="pointer-events-none absolute top-1.5 text-[10px] opacity-75">▲</span>
        <span className="pointer-events-none absolute bottom-1.5 text-[10px] opacity-75">▼</span>
        <span className="pointer-events-none absolute left-2 text-[10px] opacity-75">◄</span>
        <span className="pointer-events-none absolute right-2 text-[10px] opacity-75">►</span>
        <div
          style={{ transform: `translate(${joyKnob.x}px, ${joyKnob.y}px)` }}
          className="h-9 w-9 rounded-full border border-sky-400/70 bg-sky-400/30 shadow-inner"
        />
      </div>

      {/* Bottom 12-Station Rail */}
      <div className="absolute inset-x-0 bottom-3 z-20 px-3 sm:px-5">
        <div
          className={`rail-fade no-scrollbar mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto rounded-full border px-4 py-2 backdrop-blur-xl ${hudBg}`}
        >
          {STATIONS.map((st) => {
            const isActive = autopilotId === st.id || nearbyStation?.id === st.id;
            const highlighted =
              audience === "devrayog"
                ? st.audienceFocus === "devrayog" || st.audienceFocus === "both"
                : st.audienceFocus === "engineering" || st.audienceFocus === "both";
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => flyToStation(st)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                  isActive
                    ? "border-sky-400 bg-sky-500 text-slate-950"
                    : highlighted
                    ? isLight
                      ? "border-slate-900/15 bg-slate-900/5 hover:border-sky-500"
                      : "border-white/15 bg-white/5 hover:border-sky-400"
                    : isLight
                    ? "border-transparent text-slate-500 hover:text-slate-900"
                    : "border-transparent text-slate-400 hover:text-white"
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] opacity-75">{st.code}</span>
                {st.shortTitle}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
