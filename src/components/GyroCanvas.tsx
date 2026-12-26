"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { PortfolioMode } from "@/data/portfolio";

interface GyroCanvasProps {
  mode: PortfolioMode;
}

export function GyroCanvas({ mode }: GyroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<PortfolioMode>(mode);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "pan-y";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.2);

    scene.add(new THREE.AmbientLight(0xf6f4ef, 1.35));
    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.85);
    keyLight.position.set(4.5, 5.5, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xc2410c, 0.75);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x181816, metalness: 0.45, roughness: 0.32 });
    const slateMat = new THREE.MeshStandardMaterial({ color: 0x4c4a44, metalness: 0.35, roughness: 0.42 });
    const signalMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, metalness: 0.3, roughness: 0.35 });
    const paperCoreMat = new THREE.MeshStandardMaterial({ color: 0xece9e1, metalness: 0.08, roughness: 0.65, flatShading: true });

    const outerGroup = new THREE.Group();
    const outerRingGeo = new THREE.TorusGeometry(1.88, 0.026, 20, 128);
    outerGroup.add(new THREE.Mesh(outerRingGeo, obsidianMat));

    const tickPositions: number[] = [];
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2;
      const innerR = i % 9 === 0 ? 1.66 : 1.75;
      const outerR = 1.84;
      tickPositions.push(Math.cos(angle) * innerR, Math.sin(angle) * innerR, 0, Math.cos(angle) * outerR, Math.sin(angle) * outerR, 0);
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute("position", new THREE.Float32BufferAttribute(tickPositions, 3));
    const tickMat = new THREE.LineBasicMaterial({ color: 0x141413, transparent: true, opacity: 0.42 });
    outerGroup.add(new THREE.LineSegments(tickGeo, tickMat));
    root.add(outerGroup);

    const midGroup = new THREE.Group();
    const midRingGeo = new THREE.TorusGeometry(1.42, 0.028, 20, 112);
    midGroup.add(new THREE.Mesh(midRingGeo, signalMat));
    const pinGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.24, 16);
    const pinTop = new THREE.Mesh(pinGeo, obsidianMat);
    pinTop.position.set(0, 1.42, 0);
    const pinBottom = new THREE.Mesh(pinGeo, obsidianMat);
    pinBottom.position.set(0, -1.42, 0);
    midGroup.add(pinTop, pinBottom);
    root.add(midGroup);

    const innerGroup = new THREE.Group();
    const innerRingGeo = new THREE.TorusGeometry(1.04, 0.02, 16, 96);
    innerGroup.add(new THREE.Mesh(innerRingGeo, slateMat));
    root.add(innerGroup);

    const coreGroup = new THREE.Group();
    const icoGeo = new THREE.IcosahedronGeometry(0.66, 1);
    coreGroup.add(new THREE.Mesh(icoGeo, paperCoreMat));
    const edgeGeo = new THREE.EdgesGeometry(icoGeo);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x141413, transparent: true, opacity: 0.72 });
    coreGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));
    root.add(coreGroup);

    const nodeGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const nodeA = new THREE.Mesh(nodeGeo, signalMat);
    nodeA.position.set(1.88, 0, 0);
    outerGroup.add(nodeA);
    const nodeB = new THREE.Mesh(nodeGeo, obsidianMat);
    nodeB.position.set(0, 1.04, 0);
    innerGroup.add(nodeB);

    let pointerX = 0, pointerY = 0, dragRotX = 0.22, dragRotY = -0.35, isDragging = false, lastX = 0, lastY = 0;
    const onPointerDown = (e: PointerEvent) => { isDragging = true; lastX = e.clientX; lastY = e.clientY; };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (finePointer && rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      if (isDragging) {
        dragRotY += (e.clientX - lastX) * 0.008;
        dragRotX += (e.clientY - lastY) * 0.008;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const onPointerUp = () => { isDragging = false; };

    const el = renderer.domElement;
    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, Math.floor(entry.contentRect.width));
      const h = Math.max(240, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    let morphProgress = modeRef.current === "devrayog" ? 1 : 0;

    const renderFrame = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const targetMorph = modeRef.current === "devrayog" ? 1 : 0;
      morphProgress += (targetMorph - morphProgress) * Math.min(1, dt * 4.5);
      const motionFactor = reducedMotion ? 0 : 1;

      outerGroup.scale.setScalar(1 + morphProgress * 0.05);
      outerGroup.rotation.x = 0.35 + morphProgress * 0.35 + elapsed * 0.14 * motionFactor;
      outerGroup.rotation.y = 0.2 + elapsed * 0.22 * motionFactor;
      midGroup.scale.setScalar(1 + morphProgress * 0.08);
      midGroup.rotation.x = 1.15 - morphProgress * 0.55 - elapsed * 0.28 * motionFactor;
      midGroup.rotation.y = 0.45 + morphProgress * 0.7 + elapsed * 0.18 * motionFactor;
      innerGroup.rotation.x = -0.6 + morphProgress * 0.9 + elapsed * 0.34 * motionFactor;
      innerGroup.rotation.z = 0.4 + elapsed * 0.25 * motionFactor;
      coreGroup.scale.setScalar(1 - morphProgress * 0.08);
      coreGroup.rotation.y = elapsed * 0.3 * motionFactor;
      coreGroup.rotation.x = elapsed * 0.18 * motionFactor;

      root.rotation.y += ((dragRotY + pointerX * 0.22) - root.rotation.y) * Math.min(1, dt * 6);
      root.rotation.x += ((dragRotX + pointerY * 0.18) - root.rotation.x) * Math.min(1, dt * 6);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      outerRingGeo.dispose(); tickGeo.dispose(); midRingGeo.dispose(); pinGeo.dispose();
      innerRingGeo.dispose(); icoGeo.dispose(); edgeGeo.dispose(); nodeGeo.dispose();
      obsidianMat.dispose(); slateMat.dispose(); signalMat.dispose(); paperCoreMat.dispose();
      tickMat.dispose(); edgeMat.dispose(); renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-sm border border-hairline bg-linen/70 p-8" aria-label="Navigational instrument graphic">
        <svg viewBox="0 0 240 240" className="h-64 w-64 text-obsidian" fill="none" aria-hidden="true">
          <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="72" stroke="#C2410C" strokeWidth="1.75" strokeDasharray="6 4" />
          <circle cx="120" cy="120" r="44" stroke="currentColor" strokeWidth="1" />
          <polygon points="120,86 150,120 120,154 90,120" stroke="currentColor" strokeWidth="1.25" fill="#ECE9E1" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full select-none">
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label={mode === "engineering" ? "Interactive 3D gyroscopic calibration instrument in Engineering mode" : "Interactive 3D gyroscopic orbital assembly in DEVRAYOG Studio mode"}
        role="img"
      />
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between border-t border-hairline pt-2 font-mono text-[11px] text-slateink tabular-nums">
        <span>{mode === "engineering" ? "AXIS · CALIBRATED PROOF-OF-WORK" : "AXIS · DEVRAYOG STUDIO ORBIT"}</span>
        <span>DRAG TO INSPECT · WEBGL2</span>
      </div>
    </div>
  );
}
