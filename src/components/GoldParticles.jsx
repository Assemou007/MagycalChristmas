import { useEffect, useRef } from "react";
import * as THREE from "three";

const PALETTE = ["#f9efcf", "#e8ca7f", "#d9ad58", "#fff5d9", "#c38e38"];

function createParticleTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255, 250, 235, 1)");
  gradient.addColorStop(0.28, "rgba(249, 239, 207, 0.9)");
  gradient.addColorStop(0.62, "rgba(232, 202, 127, 0.28)");
  gradient.addColorStop(1, "rgba(232, 202, 127, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function GoldParticles() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, 7);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const texture = createParticleTexture();
    const count = window.innerWidth < 640 ? 80 : 170;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);
    const color = new THREE.Color();

    for (let index = 0; index < count; index += 1) {
      const offset = index * 3;
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 13;
      const z = (Math.random() - 0.5) * 9;
      positions[offset] = x;
      positions[offset + 1] = y;
      positions[offset + 2] = z;
      basePositions[offset] = x;
      basePositions[offset + 1] = y;
      basePositions[offset + 2] = z;
      speeds[index] = 0.035 + Math.random() * 0.12;
      phases[index] = Math.random() * Math.PI * 2;

      color.set(PALETTE[Math.floor(Math.random() * PALETTE.length)]);
      colors[offset] = color.r;
      colors[offset + 1] = color.g;
      colors[offset + 2] = color.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.09,
      map: texture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    const clock = new THREE.Clock();

    const render = () => {
      const elapsed = clock.getElapsedTime();
      const positionAttribute = geometry.getAttribute("position");

      for (let index = 0; index < count; index += 1) {
        const offset = index * 3;
        const baseY = basePositions[offset + 1];
        let y = baseY + elapsed * speeds[index];
        y = ((((y + 6.5) % 13) + 13) % 13) - 6.5;
        positionAttribute.array[offset] =
          basePositions[offset] +
          Math.sin(elapsed * 0.22 + phases[index]) * 0.35;
        positionAttribute.array[offset + 1] = y;
      }
      positionAttribute.needsUpdate = true;

      camera.position.x += (targetX * 0.55 - camera.position.x) * 0.022;
      camera.position.y += (-targetY * 0.4 - camera.position.y) * 0.022;
      camera.lookAt(0, 0, 0);

      points.rotation.z = Math.sin(elapsed * 0.04) * 0.03;
      renderer.render(scene, camera);

      if (!reducedMotion) frame = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (reducedMotion) renderer.render(scene, camera);
    };

    if (!reducedMotion) {
      window.addEventListener("pointermove", handlePointerMove);
    }
    window.addEventListener("resize", handleResize);
    render();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      texture?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="gold-particles" aria-hidden="true" />;
}
