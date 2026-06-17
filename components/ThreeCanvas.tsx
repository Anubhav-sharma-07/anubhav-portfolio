"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;

    let width = container.clientWidth;
    let height = container.clientHeight;

    // Create scene
    const scene = new THREE.Scene();

    // Create camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 15;

    // Create renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle settings
    const particleCount = 80;
    const maxDistance = 4.0;
    const positions = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    // Initialize random particle positions & velocities
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 11;

      velocities.push({
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.012,
        z: (Math.random() - 0.5) * 0.012,
      });
    }

    // Buffer geometry for particles
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Glowing points material
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xa855f7, // Accent Purple
      size: 0.14,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // Line segments for connections
    const maxConnections = 160;
    const linePositions = new Float32Array(maxConnections * 2 * 3);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x06b6d4, // Accent Cyan
      transparent: true,
      opacity: 0.16,
    });

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSegments);

    // Mouse coordinates tracking for parallax camera pan
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      targetX = (event.clientX - windowHalfX) * 0.0006;
      targetY = (event.clientY - windowHalfY) * 0.0006;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Performance Observer: pause loop when canvas is off-screen
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Render loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      // Smooth camera interpolation (lerp)
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      camera.position.x += (mouseX * 12 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 8 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      // Rotate particle systems slowly
      particleSystem.rotation.y += 0.0004;
      lineSegments.rotation.y += 0.0004;

      // Update particle positions
      const posAttr = particleGeometry.getAttribute("position") as THREE.BufferAttribute;
      const array = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        array[i * 3] += velocities[i].x;
        array[i * 3 + 1] += velocities[i].y;
        array[i * 3 + 2] += velocities[i].z;

        // Bounce at boundaries
        if (Math.abs(array[i * 3]) > 9.0) velocities[i].x *= -1;
        if (Math.abs(array[i * 3 + 1]) > 6.5) velocities[i].y *= -1;
        if (Math.abs(array[i * 3 + 2]) > 6.5) velocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      // Calculate line segments inside network
      let lineIndex = 0;
      const lineArray = lineGeometry.getAttribute("position").array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          const dx = array[i * 3] - array[j * 3];
          const dy = array[i * 3 + 1] - array[j * 3 + 1];
          const dz = array[i * 3 + 2] - array[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDistance && lineIndex < maxConnections) {
            // First vertex
            lineArray[lineIndex * 6] = array[i * 3];
            lineArray[lineIndex * 6 + 1] = array[i * 3 + 1];
            lineArray[lineIndex * 6 + 2] = array[i * 3 + 2];

            // Second vertex
            lineArray[lineIndex * 6 + 3] = array[j * 3];
            lineArray[lineIndex * 6 + 4] = array[j * 3 + 1];
            lineArray[lineIndex * 6 + 5] = array[j * 3 + 2];

            lineIndex++;
          }
        }
      }

      // Clear remaining indexes in buffer
      for (let k = lineIndex; k < maxConnections; k++) {
        lineArray[k * 6] = 0;
        lineArray[k * 6 + 1] = 0;
        lineArray[k * 6 + 2] = 0;
        lineArray[k * 6 + 3] = 0;
        lineArray[k * 6 + 4] = 0;
        lineArray[k * 6 + 5] = 0;
      }

      lineGeometry.getAttribute("position").needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 h-full w-full overflow-hidden opacity-30 pointer-events-none"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
