"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import { useState, useRef, Suspense } from "react";
import * as THREE from "three";

function DynamicParticles(props: any) {
  const pointsRef = useRef<THREE.Points>(null!);
  
  const [coords] = useState(() => {
    const arr = new Float32Array(2500 * 3);
    for (let k = 0; k < 2500; k++) {
      arr[k * 3] = (Math.random() - 0.5) * 12;
      arr[k * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[k * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return arr;
  });

  useFrame((clock, timeDelta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x -= timeDelta / 8;
      pointsRef.current.rotation.y -= timeDelta / 12;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 3]}>
      <Points ref={pointsRef} positions={coords} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#34d399"
          size={0.035}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function BackgroundCanvas() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-70 mix-blend-screen">
      <Canvas camera={{ position: [0, 0, 1.5] }}>
        <Suspense fallback={null}>
          <DynamicParticles />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
}
