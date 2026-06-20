import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles() {
  const pointsRef = useRef();
  const count = 150;

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // spread in a wide plane
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2;
      spd[i] = 0.05 + Math.random() * 0.15;
    }
    return [pos, spd];
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      const positionAttribute = pointsRef.current.geometry.attributes.position;
      for (let i = 0; i < count; i++) {
        // dynamic wave pattern movement
        const x = positionAttribute.getX(i);
        const z = positionAttribute.getZ(i);
        positionAttribute.setY(i, Math.sin(t * speeds[i] + x * 0.5) * 0.8);
      }
      positionAttribute.needsUpdate = true;
      pointsRef.current.rotation.y = t * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00f5ff"
        size={0.035}
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  );
}

export default function ContactParticles() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Particles />
    </Canvas>
  );
}
