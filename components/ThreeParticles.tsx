"use client";
import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
// @ts-ignore
import * as random from "maath/random/dist/maath-random.esm";

function ParticleField() {
  const ref = useRef<any>(null);
  const [sphere] = useState(() => {
    try {
      const pts = random.inSphere(new Float32Array(6000), { radius: 1.5 });
      // Ensure there are no NaNs in the buffer
      for (let i = 0; i < pts.length; i++) {
        if (isNaN(pts[i])) pts[i] = 0;
      }
      return pts as Float32Array;
    } catch (e) {
      // Fallback manual spherical coordinate distribution if math helpers fail
      const pts = new Float32Array(6000);
      for (let i = 0; i < 2000; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = Math.cbrt(Math.random()) * 1.5;
        pts[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pts[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pts[i * 3 + 2] = r * Math.cos(phi);
      }
      return pts;
    }
  });

  useFrame((state, delta) => {
    if (ref.current) {
      // Subtle float rotations
      ref.current.rotation.x -= delta / 18;
      ref.current.rotation.y -= delta / 24;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#6366f1"
          size={0.007}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.45}
        />
      </Points>
    </group>
  );
}

export default function ThreeParticles() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full pointer-events-none select-none">
      <Canvas camera={{ position: [0, 0, 1] }} gl={{ antialias: true, alpha: true }}>
        <ParticleField />
      </Canvas>
    </div>
  );
}
