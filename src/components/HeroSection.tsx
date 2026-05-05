"use client";

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, MeshTransmissionMaterial, useTexture } from '@react-three/drei';
import * as THREE from 'three';

function LuxuryFabric() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
            meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.2;
        }
    });

    return (
        <mesh ref={meshRef} position={[0, 0, 0]}>
            <torusKnotGeometry args={[2, 0.6, 200, 32]} />
            <MeshTransmissionMaterial
                backside
                samples={16}
                resolution={512}
                transmission={0.95}
                roughness={0.1}
                thickness={1.5}
                ior={1.5}
                chromaticAberration={0.5}
                anisotropy={0.5}
                distortion={0.2}
                distortionScale={0.5}
                temporalDistortion={0.1}
                color="#d4af37"
            />
        </mesh>
    );
}

export default function HeroSection() {
    return (
        <section className="relative w-full h-screen overflow-hidden bg-black">
            {/* 3D Canvas Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                    <color attach="background" args={['#0a0a0a']} />
                    <ambientLight intensity={0.3} />
                    <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1} castShadow />
                    <pointLight position={[-10, -10, -5]} intensity={0.5} color="#d4af37" />
                    <Suspense fallback={null}>
                        <LuxuryFabric />
                        <Environment preset="studio" />
                    </Suspense>
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
                </Canvas>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                <div className="space-y-6">
                    <h1
                        className="text-7xl md:text-9xl font-bold luxury-text gold-gradient opacity-0 animate-[fadeInUp_1s_ease-out_0.2s_forwards]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        VELOUR
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 tracking-[0.3em] uppercase opacity-0 animate-[fadeInUp_1s_ease-out_0.5s_forwards]">
                        Maison de Haute Couture
                    </p>
                    <div className="opacity-0 animate-[fadeInUp_1s_ease-out_0.8s_forwards]">
                        <p className="text-sm md:text-base text-gray-500 max-w-md mx-auto mb-8 body-text">
                            Where timeless elegance meets contemporary artistry.
                            Discover our exclusive 2026 collection.
                        </p>
                        <button className="luxury-button">
                            Explore Collection
                        </button>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 animate-[fadeInUp_1s_ease-out_1.2s_forwards]">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
                        <div className="w-[2px] h-12 bg-gradient-to-b from-transparent via-gray-500 to-transparent animate-pulse" />
                    </div>
                </div>
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70 pointer-events-none z-[5]" />
        </section>
    );
}
