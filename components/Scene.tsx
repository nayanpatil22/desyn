"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus, Float, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function GeometricArt() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.cos(t / 2) / 2;
      meshRef.current.rotation.y = Math.sin(t / 2) / 2;
    }
  });
  return (
    <Float speed={4} rotationIntensity={1} floatIntensity={2}>
      <Torus ref={meshRef} args={[2.5, 0.8, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
         <meshStandardMaterial color="white" wireframe emissive="black" roughness={0} metalness={1} />
      </Torus>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </Float>
  );
}

export default function Scene() {
  return (
    <div className="w-full h-full absolute inset-0 -z-10 grayscale">
      <Canvas camera={{ position: [0, 0, 8] }} dpr={[1, 1.5]}>
        <ambientLight intensity={10} />
        <pointLight position={[10, 10, 10]} />
        <GeometricArt />
      </Canvas>
    </div>
  );
}