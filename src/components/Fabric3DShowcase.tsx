"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics, useBox, usePlane } from '@react-three/cannon';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';

function Plane(props: any) {
    const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }));
    return (
        <mesh ref={ref as any} receiveShadow>
            <planeGeometry args={[50, 50]} />
            <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
        </mesh>
    );
}

function FabricBox({ position, color }: { position: [number, number, number], color: string }) {
    const [ref] = useBox(() => ({
        mass: 1,
        position,
        args: [1, 1, 1]
    }));

    return (
        <mesh ref={ref as any} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
                color={color}
                metalness={0.6}
                roughness={0.3}
                emissive={color}
                emissiveIntensity={0.2}
            />
        </mesh>
    );
}

export default function Fabric3DShowcase() {
    const colors = ['#d4af37', '#c9a0a0', '#8b7355', '#fafafa'];

    return (
        <section className="relative w-full h-screen bg-black border-t border-gray-900">
            {/* Header */}
            <div className="absolute top-10 left-10 z-20 mix-blend-difference">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold luxury-text text-white mb-2">3D Fabric Physics</h2>
                    <p className="text-gray-300 body-text text-sm">
                        Powered by Cannon.js & React Three Fiber
                    </p>
                </motion.div>
            </div>

            {/* 3D Canvas */}
            <Canvas shadows dpr={[1, 2]}>
                <color attach="background" args={['#0a0a0a']} />
                <fog attach="fog" args={['#0a0a0a', 10, 50]} />

                <PerspectiveCamera makeDefault position={[8, 6, 8]} />

                <ambientLight intensity={0.3} />
                <spotLight
                    position={[10, 20, 10]}
                    angle={0.3}
                    penumbra={1}
                    intensity={2}
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                />
                <pointLight position={[-10, 10, -10]} intensity={0.5} color="#d4af37" />

                <Suspense fallback={null}>
                    <Physics gravity={[0, -9.8, 0]}>
                        <Plane />
                        {colors.map((color, i) => (
                            <FabricBox
                                key={i}
                                position={[
                                    (Math.random() - 0.5) * 4,
                                    10 + i * 2,
                                    (Math.random() - 0.5) * 4
                                ]}
                                color={color}
                            />
                        ))}
                        {/* Additional scattered boxes */}
                        {Array.from({ length: 12 }).map((_, i) => (
                            <FabricBox
                                key={`extra-${i}`}
                                position={[
                                    (Math.random() - 0.5) * 6,
                                    15 + Math.random() * 10,
                                    (Math.random() - 0.5) * 6
                                ]}
                                color={colors[i % colors.length]}
                            />
                        ))}
                    </Physics>
                    <Environment preset="city" />
                </Suspense>

                <OrbitControls
                    enableZoom={true}
                    enablePan={false}
                    minDistance={5}
                    maxDistance={20}
                    autoRotate
                    autoRotateSpeed={0.5}
                />
            </Canvas>

            {/* Info Overlay */}
            <div className="absolute bottom-10 right-10 glass-effect p-6 rounded-lg max-w-sm">
                <p className="text-gray-400 body-text text-sm">
                    <span className="text-accent-gold font-semibold">Interactive:</span> Drag to rotate the view.
                    Watch as luxury fabric samples respond to realistic physics in 3D space.
                </p>
            </div>
        </section>
    );
}
