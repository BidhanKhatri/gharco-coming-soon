"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Decal, useTexture, Text } from "@react-three/drei";
import * as THREE from "three";

interface IngredientProps {
    count: number;
    color: string;
    type: 'chili' | 'garlic' | 'marij';
}

// Suspended Spice Pieces
function SpiceSuspension({ count, color, type }: IngredientProps) {
    const meshRef = useRef<THREE.InstancedMesh>(null);

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const position = new THREE.Vector3(
                (Math.random() - 0.5) * 1.8,
                (Math.random() - 0.5) * 2.2,
                (Math.random() - 0.5) * 1.8
            );
            const rotation = new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            const scale = type === 'marij' ? 0.03 : 0.12;
            temp.push({ position, rotation, scale });
        }
        return temp;
    }, [count, type]);

    useFrame((state) => {
        if (!meshRef.current) return;
        particles.forEach((p, i) => {
            const t = state.clock.elapsedTime + i;
            const matrix = new THREE.Matrix4();
            // Subtle floating movement in "oil"
            matrix.makeRotationFromEuler(new THREE.Euler(p.rotation.x + t * 0.2, p.rotation.y + t * 0.3, p.rotation.z));
            matrix.setPosition(p.position.x, p.position.y + Math.sin(t * 0.5) * 0.1, p.position.z);
            meshRef.current!.setMatrixAt(i, matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    const geometry = useMemo(() => {
        if (type === 'chili') return new THREE.CapsuleGeometry(0.05, 0.3, 4, 8);
        if (type === 'garlic') return new THREE.SphereGeometry(0.08, 8, 8);
        return new THREE.SphereGeometry(0.03, 6, 6); // Marij
    }, [type]);

    return (
        <instancedMesh ref={meshRef} args={[geometry, undefined, count]}>
            <meshStandardMaterial
                color={type === 'garlic' ? '#F7E9D2' : type === 'marij' ? '#120B09' : color}
                roughness={0.3}
            />
        </instancedMesh>
    );
}

export default function GharcoJar({ variantColor }: { variantColor: string }) {
    const jarRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!jarRef.current) return;
        const { x, y } = state.mouse;
        jarRef.current.rotation.y = THREE.MathUtils.lerp(jarRef.current.rotation.y, x * 0.3, 0.05);
        jarRef.current.rotation.x = THREE.MathUtils.lerp(jarRef.current.rotation.x, -y * 0.1, 0.05);
    });

    return (
        <group ref={jarRef} scale={1.2}>
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
                {/* Main Jar Body */}
                <mesh castShadow>
                    <cylinderGeometry args={[0.8, 0.75, 2, 32]} />
                    <MeshTransmissionMaterial
                        backside
                        samples={8}
                        thickness={0.15}
                        roughness={0.05}
                        chromaticAberration={0.4}
                        anisotropy={0.2}
                        color="#ffffff"
                    />

                    {/* Professional Brand Label (Decal) */}
                    <Decal
                        position={[0, 0, 0.78]}
                        rotation={[0, 0, 0]}
                        scale={[1.2, 0.8, 1]}
                    >
                        <meshStandardMaterial
                            color="#F7E9D2"
                            roughness={0.8}
                            transparent
                            polygonOffset
                            polygonOffsetFactor={-1}
                        />
                        {/* Overlay Text simulated within the Decal area */}
                        <Text
                            position={[0, 0, 0.01]}
                            fontSize={0.1}
                            color="#2A0D0A"
                            font="/fonts/BebasNeue-Regular.ttf" // Ensure font is in /public
                        >
                            GHARCO HERITAGE
                        </Text>
                    </Decal>
                </mesh>

                {/* The "Liquid/Oil" content inside */}
                <mesh position={[0, -0.1, 0]}>
                    <cylinderGeometry args={[0.7, 0.65, 1.7, 32]} />
                    <meshStandardMaterial
                        color={variantColor}
                        transparent
                        opacity={0.8}
                        roughness={0.2}
                    />
                </mesh>

                {/* Realistic Lid (Deep Gold/Brass) */}
                <mesh position={[0, 1.05, 0]}>
                    <cylinderGeometry args={[0.85, 0.85, 0.25, 32]} />
                    <meshStandardMaterial
                        color="#E3B23C"
                        metalness={0.9}
                        roughness={0.1}
                    />
                </mesh>

                {/* Suspended Ingredients */}
                <group position={[0, 0, 0]}>
                    <SpiceSuspension count={6} color="#D64A2E" type="chili" />
                    <SpiceSuspension count={8} color="#F7E9D2" type="garlic" />
                    <SpiceSuspension count={20} color="#120B09" type="marij" />
                </group>
            </Float>
        </group>
    );
}