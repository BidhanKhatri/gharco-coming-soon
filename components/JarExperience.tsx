"use client";
import React, { useRef, useEffect, useMemo } from "react";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

export default function JarExperience({ activeData }: any) {
    const groupRef = useRef<THREE.Group>(null);

    const spices = useMemo(() => {
        return Array.from({ length: 20 }).map(() => ({
            position: [
                (Math.random() - 0.5) * 1.2,
                (Math.random() - 0.5) * 1.6,
                (Math.random() - 0.5) * 1.2,
            ],
        }));
    }, []);

    useEffect(() => {
        if (!groupRef.current) return;

        gsap.fromTo(
            groupRef.current.rotation,
            { y: Math.PI },
            { y: 0, duration: 1, ease: "power4.out" }
        );

        gsap.fromTo(
            groupRef.current.scale,
            { x: 0.8, y: 0.8, z: 0.8 },
            { x: 1, y: 1, z: 1, duration: 0.6, ease: "power3.out" }
        );
    }, [activeData]);

    return (
        <group ref={groupRef}>
            <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>

                {/* Glass */}
                <mesh>
                    <cylinderGeometry args={[1, 0.9, 2.4, 32]} />
                    <MeshTransmissionMaterial
                        thickness={0.3}
                        roughness={0.1}
                        transmission={1}
                        ior={1.4}
                    />
                </mesh>

                {/* Lid */}
                <mesh position={[0, 1.3, 0]}>
                    <cylinderGeometry args={[1.05, 1.05, 0.3, 32]} />
                    <meshStandardMaterial color="#C8A96A" metalness={0.8} />
                </mesh>

                {/* Content */}
                <mesh>
                    <cylinderGeometry args={[0.85, 0.8, 2, 16]} />
                    <meshStandardMaterial
                        color={activeData.color}
                        transparent
                        opacity={0.85}
                    />
                </mesh>

                {/* Spices */}
                {spices.map((s, i) => (
                    <mesh key={i} position={s.position as any}>
                        <sphereGeometry args={[0.05, 8, 8]} />
                        <meshStandardMaterial color="#D64A2E" />
                    </mesh>
                ))}
            </Float>
        </group>
    );
}