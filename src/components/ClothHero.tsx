"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Beautiful "Silk" effect using MeshDistort which looks like floating cloth
function Silk() {
    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={2}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
                <planeGeometry args={[10, 10, 64, 64]} />
                <MeshDistortMaterial
                    speed={2}
                    distort={0.4}
                    color="#7c3aed"
                    roughness={0.2}
                    metalness={0.8}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </Float>
    );
}

export default function ClothHero() {
    return (
        <div className="min-h-screen w-full relative bg-transparent flex items-center justify-center">
            {/* 3D Background Canvas */}
            <div className="absolute inset-0">
                <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} />
                    <Suspense fallback={null}>
                        <Silk />
                        <Environment preset="city" />
                    </Suspense>
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 text-center px-6 max-w-5xl">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-none"
                    style={{ fontFamily: "'Outfit', sans-serif" }}>
                    <span className="block gradient-text drop-shadow-2xl">
                        VELVET FLOW
                    </span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 mb-8 backdrop-blur-md bg-black/30 px-6 py-4 rounded-2xl inline-block border border-white/10">
                    Interactive Digital Fabrics • Immersive Experiences
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                    <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] transition-all duration-300 hover:scale-105">
                        Explore Now
                    </button>
                    <button className="px-8 py-4 backdrop-blur-md bg-white/10 border border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all duration-300">
                        Learn More
                    </button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
                <div className="text-gray-400 text-sm mb-2 text-center">Scroll to explore</div>
                <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-purple-500 rounded-full mt-2 animate-pulse"></div>
                </div>
            </div>
        </div>
    );
}
