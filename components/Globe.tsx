'use client';

import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

type Props = {
  className?: string;
  interactive?: boolean;
};

export default function Globe({ className = '', interactive = true }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.set(0, 0, 5);

    // Wireframe sphere representing Earth
    const geo = new THREE.SphereGeometry(1.5, 48, 32);
    const material = new THREE.MeshBasicMaterial({
      color: 0x1268B3,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const globe = new THREE.Mesh(geo, material);
    scene.add(globe);

    // Points on the "map"
    const pointsGeo = new THREE.BufferGeometry();
    const count = 1200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection();
      positions.set([v.x, v.y, v.z], i * 3);
    }
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({ color: 0xD9A329, size: 0.02 });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    // Lighting via ambient sphere for glow feel
    const ambientGeo = new THREE.SphereGeometry(1.6, 8, 6);
    const ambientMat = new THREE.MeshBasicMaterial({
      color: 0x082B59,
      wireframe: true,
      opacity: 0.15,
      transparent: true,
    });
    const ambient = new THREE.Mesh(ambientGeo, ambientMat);
    scene.add(ambient);

    // Stars background
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i++) {
      starPositions.set([
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
      ], i * 3);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.05 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Animation loop
    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      if (interactive) {
        globe.rotation.y = t * 0.3;
        globe.rotation.x = Math.sin(t * 0.2) * 0.1;
      }
      scene.rotation.y += interactive ? 0.002 : 0;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    animate();

    // Handle resize
    const resizeObserver = new ResizeObserver(() => {
      if (mountRef.current) {
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
      }
    });
    if (mountRef.current) resizeObserver.observe(mountRef.current);

    setReady(true);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      renderer.dispose();
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, [interactive]);

  if (!ready) return <div ref={mountRef} className={className} style={{ width: '100%', height: '100%' }} />;
  return <div ref={mountRef} className={className} style={{ width: '100%', height: '100%' }} />;
}
