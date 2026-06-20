import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Stars } from '@react-three/drei';
import * as THREE from 'three';

function FloatingOrb({ mouseX, mouseY }) {
  const meshRef = useRef();
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.15;
      meshRef.current.rotation.y = t * 0.2;
    }

    if (groupRef.current) {
      // Subtle mouse parallax
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouseY * 0.3,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseX * 0.3,
        0.05
      );
      // Float animation
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main distorted sphere */}
      <Sphere ref={meshRef} args={[1.4, 128, 128]}>
        <MeshDistortMaterial
          color="#0a0f2e"
          distort={0.4}
          speed={2}
          roughness={0}
          metalness={0.1}
          envMapIntensity={1}
        />
      </Sphere>

      {/* Outer wireframe ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.9, 0.005, 16, 100]} />
        <meshBasicMaterial color="#00f5ff" transparent opacity={0.4} />
      </mesh>

      {/* Second ring */}
      <mesh rotation={[0, Math.PI / 4, Math.PI / 3]}>
        <torusGeometry args={[2.1, 0.003, 16, 100]} />
        <meshBasicMaterial color="#4f8ef7" transparent opacity={0.25} />
      </mesh>

      {/* Glow core */}
      <Sphere args={[1.45, 32, 32]}>
        <meshBasicMaterial
          color="#00f5ff"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Point light for glow effect */}
      <pointLight color="#00f5ff" intensity={2} distance={8} />
      <pointLight color="#4f8ef7" intensity={1} distance={6} position={[2, 2, 2]} />
    </group>
  );
}

function ParticleField() {
  const particlesRef = useRef();
  const count = 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#4f8ef7"
        size={0.04}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroScene({ mouseX, mouseY }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.3} />
      <Stars radius={100} depth={50} count={1000} factor={3} saturation={0} fade speed={1} />
      <ParticleField />
      <FloatingOrb mouseX={mouseX} mouseY={mouseY} />
    </Canvas>
  );
}
