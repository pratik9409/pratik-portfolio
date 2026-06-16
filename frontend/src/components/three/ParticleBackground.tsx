"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const count = 1500;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  // Store the arrays in a mutable ref to comply with React 19 immutability guidelines
  const particlesData = useRef<{
    positions: Float32Array;
    velocities: Float32Array;
    colors: Float32Array;
    scales: Float32Array;
  } | null>(null);

  // Initialize particles data in useEffect so render is pure
  useEffect(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      velocities[i * 3] = (Math.random() - 0.5) * 0.005;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.005;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;

      const colorChoice = Math.random();
      if (colorChoice < 0.33) {
        colors[i * 3] = 0.23;
        colors[i * 3 + 1] = 0.51;
        colors[i * 3 + 2] = 0.96;
      } else if (colorChoice < 0.66) {
        colors[i * 3] = 0.58;
        colors[i * 3 + 1] = 0.34;
        colors[i * 3 + 2] = 0.92;
      } else {
        colors[i * 3] = 0.25;
        colors[i * 3 + 1] = 0.78;
        colors[i * 3 + 2] = 0.86;
      }

      scales[i] = Math.random() * 0.03 + 0.01;
    }

    particlesData.current = { positions, velocities, colors, scales };

    // Set initial matrices & colors immediately
    if (meshRef.current) {
      const dummy = new THREE.Object3D();
      const tempColor = new THREE.Color();
      for (let i = 0; i < count; i++) {
        dummy.position.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
        const s = scales[i];
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);

        // Render dynamic instanced colors
        tempColor.setRGB(colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2]);
        meshRef.current.setColorAt(i, tempColor);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
      if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, []);

  useFrame((state) => {
    if (!meshRef.current || !particlesData.current) return;
    const time = state.clock.getElapsedTime();
    const dummy = new THREE.Object3D();
    const { positions, velocities, scales } = particlesData.current;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;

      positions[idx] += velocities[idx] + Math.sin(time * 0.3 + i) * 0.001;
      positions[idx + 1] += velocities[idx + 1] + Math.cos(time * 0.2 + i) * 0.001;
      positions[idx + 2] += velocities[idx + 2];

      // Wrap around boundaries
      for (let j = 0; j < 3; j++) {
        const limit = j === 2 ? 5 : 10;
        if (positions[idx + j] > limit) positions[idx + j] = -limit;
        if (positions[idx + j] < -limit) positions[idx + j] = limit;
      }

      dummy.position.set(positions[idx], positions[idx + 1], positions[idx + 2]);
      const pulse = Math.sin(time * 2 + i * 0.1) * 0.3 + 1;
      const s = scales[i] * pulse;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#6366f1" transparent opacity={0.6} />
    </instancedMesh>
  );
}

function FloatingOrbs() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.05;
    groupRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
  });

  return (
    <group ref={groupRef}>
      {[
        { pos: [3, 2, -3] as [number, number, number], color: "#3b82f6", size: 0.3 },
        { pos: [-4, -1, -2] as [number, number, number], color: "#8b5cf6", size: 0.2 },
        { pos: [1, -3, -4] as [number, number, number], color: "#06b6d4", size: 0.25 },
        { pos: [-2, 3, -5] as [number, number, number], color: "#f59e0b", size: 0.15 },
      ].map((orb, i) => (
        <mesh key={i} position={orb.pos}>
          <sphereGeometry args={[orb.size, 32, 32]} />
          <meshBasicMaterial color={orb.color} transparent opacity={0.15} />
        </mesh>
      ))}
    </group>
  );
}

export function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <Particles />
        <FloatingOrbs />
      </Canvas>
      {/* Gradient overlay for blending */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-primary)]" />
    </div>
  );
}
