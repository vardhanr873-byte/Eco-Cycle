"use client";

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Instances, Instance } from '@react-three/drei';
import * as THREE from 'three';

function Particles({ count = 150 }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100;
      const factor = 10 + Math.random() * 50;
      const speed = 0.01 + Math.random() / 200;
      const x = (Math.random() - 0.5) * 50;
      const y = (Math.random() - 0.5) * 50;
      const z = (Math.random() - 0.5) * 50;
      // Randomly assign either green or blue color for eco-theme
      const color = Math.random() > 0.5 ? '#00ff88' : '#0066ff';
      temp.push({ time, factor, speed, x, y, z, color });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    particles.forEach((particle, i) => {
      let { time, factor, speed, x, y, z } = particle;
      // Calculate continuous movement
      const t = (particle.time += speed);
      
      // Update dummy object
      dummy.position.set(
        x + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        y + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        z + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      
      // Slight rotation for the particles
      dummy.rotation.set(t * 0.2, t * 0.3, t * 0.1);
      
      // Add a slight scaling pulse effect
      const s = Math.cos(t) * 0.2 + 0.8;
      dummy.scale.set(s, s, s);
      
      dummy.updateMatrix();
      if (ref.current) {
        ref.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if (ref.current) {
      ref.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <Instances ref={ref} limit={count} range={count}>
      <octahedronGeometry args={[0.2, 0]} />
      <meshBasicMaterial transparent opacity={0.6} blending={THREE.AdditiveBlending} />
      {particles.map((data, i) => (
        <Instance key={i} color={data.color} />
      ))}
    </Instances>
  );
}

export default function FloatingParticles() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
      <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <Particles count={150} />
      </Canvas>
    </div>
  );
}
