import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function NeuralCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const ambientLight = new THREE.AmbientLight(0xfffdf8, 1.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xb59a6c, 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8299a5, 1.4);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8f3e9,
      roughness: 0.25,
      metalness: 0.15,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 0.9,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xb59a6c,
      wireframe: true,
      transparent: true,
      opacity: 0.52,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    const ringConfigs = [
      { radius: 1.92, tube: 0.014, color: 0xb59a6c, opacity: 0.65, rx: 1.15, ry: 0.35 },
      { radius: 2.18, tube: 0.011, color: 0x8299a5, opacity: 0.58, rx: -0.95, ry: 0.8 },
      { radius: 2.42, tube: 0.009, color: 0xc5b69e, opacity: 0.5, rx: 0.4, ry: -1.1 },
    ];

    const rings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.x = cfg.rx;
      ring.rotation.y = cfg.ry;
      group.add(ring);
      rings.push(ring);
    });

    const nodeCount = 36;
    const nodeGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const goldNodeMat = new THREE.MeshBasicMaterial({ color: 0xb59a6c });
    const blueNodeMat = new THREE.MeshBasicMaterial({ color: 0x8299a5 });

    const nodes: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yAmp: number }[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const mat = i % 2 === 0 ? goldNodeMat : blueNodeMat;
      const mesh = new THREE.Mesh(nodeGeo, mat);
      const radius = 1.65 + (i % 5) * 0.22;
      const offset = (i / nodeCount) * Math.PI * 2;
      const speed = 0.18 + (i % 4) * 0.07;
      const yAmp = ((i % 7) - 3) * 0.22;
      group.add(mesh);
      nodes.push({ mesh, radius, speed, offset, yAmp });
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      if (!renderer) return;
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = prefersReducedMotion ? 0.5 : clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      coreMesh.rotation.y = t * 0.22 + pointer.x * 0.45;
      coreMesh.rotation.x = Math.sin(t * 0.3) * 0.15 - pointer.y * 0.35;

      wireMesh.rotation.y = -t * 0.16 + pointer.x * 0.35;
      wireMesh.rotation.z = t * 0.1;

      rings.forEach((ring, idx) => {
        ring.rotation.z = t * (idx % 2 === 0 ? 0.22 : -0.18);
      });

      nodes.forEach((node) => {
        const angle = node.offset + t * node.speed;
        node.mesh.position.set(
          Math.cos(angle) * node.radius,
          Math.sin(angle * 1.3) * node.yAmp + Math.cos(t * 0.8 + node.offset) * 0.12,
          Math.sin(angle) * node.radius
        );
      });

      group.position.y = Math.sin(t * 0.9) * 0.09;
      group.rotation.y = pointer.x * 0.25;
      group.rotation.x = -pointer.y * 0.2;

      renderer?.render(scene, camera);

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      goldNodeMat.dispose();
      blueNodeMat.dispose();
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#B59A6C]/50 bg-gradient-to-br from-[#FFFDF8] via-[#F8F3E9] to-[#E8EEF0] shadow-inner">
          <div className="h-44 w-44 rounded-full border border-dashed border-[#8299A5]/60" />
          <span className="absolute font-serif text-3xl text-[#514B42]">AI · ML</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D neural lattice sculpture"
    />
  );
}
