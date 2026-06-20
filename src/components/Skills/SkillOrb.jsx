import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const SKILLS = [
  { name: 'Java', color: '#f89820', angle: 0 },
  { name: 'Python', color: '#3776ab', angle: Math.PI * 2 / 8 },
  { name: 'JavaScript', color: '#f7df1e', angle: Math.PI * 4 / 8 },
  { name: 'React', color: '#61dafb', angle: Math.PI * 6 / 8 },
  { name: 'Node.js', color: '#8cc84b', angle: Math.PI * 8 / 8 },
  { name: 'MongoDB', color: '#47a248', angle: Math.PI * 10 / 8 },
  { name: 'Firebase', color: '#ffca28', angle: Math.PI * 12 / 8 },
  { name: 'Android', color: '#3ddc84', angle: Math.PI * 14 / 8 },
];

function OrbitingSkill({ skill, index, totalCount, isPaused }) {
  const ref = useRef();
  const speed = 0.4;
  const radius = 2.2;
  const verticalOffset = Math.sin((index / totalCount) * Math.PI * 2) * 0.8;

  useFrame((state) => {
    if (isPaused.current) return;
    const t = state.clock.getElapsedTime();
    const angle = skill.angle + t * speed;
    ref.current.position.x = Math.cos(angle) * radius;
    ref.current.position.z = Math.sin(angle) * radius;
    ref.current.position.y = verticalOffset + Math.sin(t * 0.5 + index) * 0.15;
  });

  return (
    <group ref={ref}>
      <Html center distanceFactor={8}>
        <div
          className="px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap select-none pointer-events-none"
          style={{
            background: `${skill.color}18`,
            border: `1px solid ${skill.color}60`,
            color: skill.color,
            backdropFilter: 'blur(8px)',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {skill.name}
        </div>
      </Html>
    </group>
  );
}

function CoreSphere({ isPaused }) {
  const meshRef = useRef();
  const innerRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.5;
    meshRef.current.rotation.x = t * 0.2;
    innerRef.current.rotation.y = -t * 0.3;
  });

  return (
    <>
      {/* Wireframe outer sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshBasicMaterial color="#00f5ff" wireframe transparent opacity={0.12} />
      </mesh>

      {/* Inner glowing core */}
      <Sphere ref={innerRef} args={[0.6, 32, 32]}>
        <meshBasicMaterial color="#0a1628" />
      </Sphere>

      {/* Glow */}
      <pointLight color="#00f5ff" intensity={3} distance={5} />
    </>
  );
}

export default function SkillOrb() {
  const isPaused = useRef(false);

  return (
    <div
      className="w-full h-[420px] relative"
      onMouseEnter={() => { isPaused.current = true; }}
      onMouseLeave={() => { isPaused.current = false; }}
    >
      <Canvas
        camera={{ position: [0, 1.5, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <CoreSphere isPaused={isPaused} />
        {SKILLS.map((skill, i) => (
          <OrbitingSkill
            key={skill.name}
            skill={skill}
            index={i}
            totalCount={SKILLS.length}
            isPaused={isPaused}
          />
        ))}
      </Canvas>
    </div>
  );
}
