import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AbstractShape({ theme }) {
    const meshRef = useRef();

    useFrame((state) => {
        meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
        meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    });

    // Dynamic gold color based on theme
    const goldColor = theme === 'light' ? '#B8860B' : '#d4af37';
    const emissiveColor = theme === 'light' ? '#000000' : '#443300';

    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <mesh ref={meshRef}>
                <torusKnotGeometry args={[1, 0.35, 128, 64]} />
                <MeshDistortMaterial
                    color={goldColor}
                    emissive={emissiveColor}
                    envMapIntensity={theme === 'light' ? 2 : 1}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                    metalness={0.8}
                    roughness={0.2}
                    distort={0.4}
                    speed={2}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </Float>
    );
}

export default function Scene3D({ theme }) {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none', opacity: 0.7 }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={theme === 'light' ? 0.8 : 0.2} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
                <directionalLight position={[-10, -10, -5]} intensity={0.5} color={theme === 'light' ? "#ffffff" : "#d4af37"} />
                <Environment preset={theme === 'light' ? "studio" : "city"} />
                <AbstractShape theme={theme} />
            </Canvas>
        </div>
    );
}
