import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Procedural 3D Tomato
function Tomato({ position, speed = 1, offset = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + offset;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.15;
    meshRef.current.rotation.x = t * 0.1;
    meshRef.current.rotation.y = t * 0.2;
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Tomato Body */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#dc2626" roughness={0.1} metalness={0.1} />
      </mesh>
      {/* Leaf Top */}
      <mesh position={[0, 0.23, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.08, 0.08, 5]} />
        <meshStandardMaterial color="#16a34a" roughness={0.5} />
      </mesh>
    </group>
  );
}

// Procedural 3D Egg
function Egg({ position, speed = 1, offset = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + offset;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.18;
    meshRef.current.rotation.z = t * 0.15;
    meshRef.current.rotation.y = t * 0.05;
  });

  return (
    <mesh ref={meshRef} position={position} scale={[0.16, 0.22, 0.16]} castShadow receiveShadow>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#fef08a" roughness={0.2} />
    </mesh>
  );
}

// Procedural 3D Carrot
function Carrot({ position, speed = 1, offset = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + offset;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.12;
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.z = t * 0.1;
  });

  return (
    <group ref={meshRef} position={position} rotation={[0.4, 0.5, 0.9]}>
      {/* Carrot body */}
      <mesh castShadow receiveShadow>
        <coneGeometry args={[0.09, 0.5, 16]} />
        <meshStandardMaterial color="#f97316" roughness={0.4} />
      </mesh>
      {/* Carrot stem */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.1, 8]} />
        <meshStandardMaterial color="#16a34a" roughness={0.6} />
      </mesh>
    </group>
  );
}

// Procedural 3D Broccoli
function Broccoli({ position, speed = 1, offset = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + offset;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.14;
    meshRef.current.rotation.y = t * 0.15;
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Stalk */}
      <mesh castShadow receiveShadow position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.25, 16]} />
        <meshStandardMaterial color="#86efac" roughness={0.7} />
      </mesh>
      {/* Florets */}
      <group position={[0, 0.08, 0]}>
        <mesh castShadow position={[0, 0, 0]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color="#15803d" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[0.07, 0.05, 0.05]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#166534" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[-0.07, 0.05, -0.05]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#166534" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

// Procedural 3D Onion
function Onion({ position, speed = 1, offset = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + offset;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.16;
    meshRef.current.rotation.x = t * 0.08;
    meshRef.current.rotation.y = t * 0.12;
  });

  return (
    <group ref={meshRef} position={position}>
      <mesh castShadow scale={[0.22, 0.18, 0.22]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#86198f" roughness={0.3} metalness={0.1} />
      </mesh>
      {/* Stem top */}
      <mesh position={[0, 0.18, 0]}>
        <coneGeometry args={[0.03, 0.1, 8]} />
        <meshStandardMaterial color="#22c55e" roughness={0.5} />
      </mesh>
    </group>
  );
}

// Procedural Herb Leaves
function HerbLeaf({ position, speed = 1, offset = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + offset;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.2;
    meshRef.current.rotation.x = t * 0.3;
    meshRef.current.rotation.y = t * 0.15;
  });

  return (
    <mesh ref={meshRef} position={position} scale={[0.04, 0.01, 0.1]} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#4ade80" roughness={0.8} />
    </mesh>
  );
}

// Interactive Scene component
function SceneContent() {
  const groupRef = useRef();
  
  // Track mouse coordinates for subtle parallax
  useFrame((state) => {
    const mouse = state.pointer; // between -1 and 1
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.35, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.25, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ambient Lighting */}
      <ambientLight intensity={1.5} />
      
      {/* Dynamic Key Light */}
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={2.5} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />
      
      {/* Soft Secondary Light */}
      <directionalLight position={[-5, 5, -5]} intensity={0.5} color="#7c3aed" />

      {/* Bowl */}
      <group position={[0, -0.6, 0]}>
        {/* Outer Shell */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.3, 0.9, 0.6, 32, 1, false]} />
          <meshStandardMaterial color="#1f1f2e" roughness={0.2} metalness={0.4} />
        </mesh>
        {/* Inner Food Rim */}
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[1.25, 1.25, 0.05, 32]} />
          <meshStandardMaterial color="#fef08a" roughness={0.6} /> {/* Rice/Noodle base representation */}
        </mesh>
        
        {/* Sparkles / Steam animation rising from bowl */}
        <group position={[0, 0.4, 0]}>
          <Sparkles count={15} scale={1.2} size={1.8} speed={0.4} color="#a78bfa" />
        </group>
      </group>

      {/* Floating Ingredients */}
      <Tomato position={[-1.2, 0.6, -0.2]} speed={0.9} offset={0.5} />
      <Tomato position={[1.4, 0.4, 0.5]} speed={1.1} offset={1.2} />
      
      <Egg position={[-0.6, 0.9, 0.8]} speed={1.2} offset={2.1} />
      <Egg position={[0.7, 1.1, -0.9]} speed={0.8} offset={0.1} />

      <Carrot position={[-1.5, 0.2, 0.9]} speed={1.3} offset={3.4} />
      <Carrot position={[1.1, 0.8, -0.4]} speed={1.0} offset={1.7} />

      <Broccoli position={[0.0, 1.2, 0.3]} speed={0.7} offset={4.0} />
      
      <Onion position={[-0.8, 1.0, -1.0]} speed={1.1} offset={2.8} />
      
      {/* Floating Herbs */}
      <HerbLeaf position={[0.5, 0.5, 0.5]} speed={1.4} offset={0.5} />
      <HerbLeaf position={[-0.5, 0.7, -0.5]} speed={1.2} offset={1.5} />
      <HerbLeaf position={[1.0, 0.6, 0.9]} speed={1.6} offset={2.5} />
      <HerbLeaf position={[-1.2, 0.8, -0.8]} speed={1.1} offset={3.5} />

      {/* Kitchen Table */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.91, 0]} receiveShadow>
        <cylinderGeometry args={[2.8, 2.8, 0.05, 64]} />
        <meshStandardMaterial color="#0f0f15" roughness={0.8} metalness={0.1} />
      </mesh>

      {/* Soft Shadows */}
      <ContactShadows 
        position={[0, -0.9, 0]} 
        opacity={0.6} 
        scale={6} 
        blur={1.5} 
        far={2} 
      />
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        camera={{ position: [0, 1.5, 4.2], fov: 45 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#09090B"]} />
        
        {/* Soft fog for depth */}
        <fog attach="fog" args={["#09090B", 3, 7]} />

        <SceneContent />
        
        <OrbitControls 
          enableZoom={false} 
          maxPolarAngle={Math.PI / 2 - 0.05} 
          minPolarAngle={0.2}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
}
