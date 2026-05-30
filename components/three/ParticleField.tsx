"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { colors } from "@/styles/design-system";

interface ParticleFieldProps {
  /** number of dust motes */
  count?: number;
  /** subtle drift speed */
  speed?: number;
  className?: string;
}

/**
 * Floating gold-dust particle field rendered with Three.js.
 * - additive-blended points with a soft radial sprite
 * - gentle vertical drift + parallax tied to pointer
 * - DPR-capped, visibility-paused, reduced-motion aware
 */
export function ParticleField({
  count = 1400,
  speed = 0.012,
  className,
}: ParticleFieldProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000,
    );
    camera.position.z = 60;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // --- geometry: random cloud in a box ---
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const spread = 140;
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.6;
      speeds[i] = 0.3 + Math.random() * 0.9;
      sizes[i] = 0.6 + Math.random() * 2.4;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    // --- soft circular sprite drawn to a canvas texture ---
    const sprite = makeDustSprite(colors.gold);

    const material = new THREE.PointsMaterial({
      size: 1.6,
      map: sprite,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.9,
      sizeAttenuation: true,
      color: new THREE.Color(colors.gold),
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // a faint secondary violet layer for depth
    const violetMat = material.clone();
    violetMat.color = new THREE.Color(colors.violet);
    violetMat.opacity = 0.35;
    violetMat.size = 1.0;
    const violetPoints = new THREE.Points(geometry.clone(), violetMat);
    violetPoints.position.z = -20;
    scene.add(violetPoints);

    // --- pointer parallax ---
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    function onPointerMove(e: PointerEvent) {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener("pointermove", onPointerMove);

    // --- animation loop ---
    const clock = new THREE.Clock();
    let frameId = 0;
    let running = true;

    function animate() {
      if (!running) return;
      frameId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;

      if (!prefersReducedMotion) {
        for (let i = 0; i < count; i++) {
          arr[i * 3 + 1] += speeds[i] * speed * 60 * dt;
          if (arr[i * 3 + 1] > spread / 2) arr[i * 3 + 1] = -spread / 2;
        }
        pos.needsUpdate = true;

        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;
        points.rotation.y = pointer.x * 0.18;
        points.rotation.x = pointer.y * 0.12;
        violetPoints.rotation.y = pointer.x * 0.3;
        violetPoints.rotation.x = pointer.y * 0.2;
      }

      renderer.render(scene, camera);
    }
    animate();

    // --- resize ---
    function onResize() {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    }
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(mount);

    // --- pause when tab hidden ---
    function onVisibility() {
      running = !document.hidden;
      if (running) {
        clock.start();
        animate();
      }
    }
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      resizeObserver.disconnect();
      geometry.dispose();
      violetPoints.geometry.dispose();
      material.dispose();
      violetMat.dispose();
      sprite.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [count, speed]);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className={className}
      style={{ position: "absolute", inset: 0 }}
    />
  );
}

/** Build a soft radial-gradient dust sprite as a CanvasTexture. */
function makeDustSprite(hex: string): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, hex);
    grad.addColorStop(0.35, hexWithAlpha(hex, 0.55));
    grad.addColorStop(1, hexWithAlpha(hex, 0));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function hexWithAlpha(hex: string, alpha: number): string {
  const a = Math.round(Math.min(1, Math.max(0, alpha)) * 255)
    .toString(16)
    .padStart(2, "0");
  return `${hex}${a}`;
}
