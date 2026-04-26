"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

interface JarProps {
  variantColor: string;
}

export default function AcharJar({ variantColor }: JarProps) {
  const jarRef = useRef<THREE.Group>(null);
  
  // Create floating spice particles
  const particles = useMemo(() => {
    const temp = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      temp[i * 3] = (Math.random() - 0.5) * 4;
      temp[i * 3 + 1] = (Math.random() - 0.5) * 6;
      temp[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (!jarRef.current) return;
    // Mouse follow effect
    const { x, y } = state.mouse;
    jarRef.current.rotation.y = THREE.MathUtils.lerp(jarRef.current.rotation.y, x * 0.4, 0.1);
    jarRef.current.rotation.x = THREE.MathUtils.lerp(jarRef.current.rotation.x, -y * 0.2, 0.1);
  });

  return (
    <group ref={jarRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Jar Body */}
        <mesh castShadow>
          <cylinderGeometry args={[1, 1, 2.5, 32]} />
          <MeshTransmissionMaterial
            backside
            samples={16}
            resolution={512}
            thickness={0.2}
            roughness={0.1}
            chromaticAberration={0.5}
            anisotropy={0.3}
            color="#ffffff"
          />
        </mesh>

        {/* Inner Content (The Achar) */}
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 1.8, 32]} />
          <meshStandardMaterial color={variantColor} roughness={0.8} />
        </mesh>

        {/* Lid */}
        <mesh position={[0, 1.3, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.4, 32]} />
          <meshStandardMaterial color="#120B09" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Label Band */}
        <mesh position={[0, 0, 0.05]}>
          <cylinderGeometry args={[1.02, 1.02, 0.8, 32, 1, true]} />
          <meshStandardMaterial color="#F7E9D2" side={THREE.DoubleSide} />
        </mesh>
      </Float>

      {/* Spice Particles */}
      <Points positions={particles}>
        <PointMaterial
          transparent
          color={variantColor}
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}
