"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics, useBox, usePlane } from '@react-three/cannon';
import { OrbitControls, Stars } from '@react-three/drei';

function Plane(props: any) {
    const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }));
    return (
        <mesh ref={ref as any} receiveShadow>
            <planeGeometry args={[100, 100]} />
            <shadowMaterial color="#171717" transparent opacity={0.4} />
        </mesh>
    );
}

function Cube(props: any) {
    const [ref] = useBox(() => ({ mass: 1, position: [0, 5, 0], rotation: [0.4, 0.2, 0.5], ...props }));
    return (
        <mesh ref={ref as any} castShadow receiveShadow>
            <boxGeometry />
            <meshLambertMaterial color={props.color || "hotpink"} />
        </mesh>
    );
}

export default function Physics3DSection() {
    return (
        <div className="w-full h-[600px] bg-gray-900 relative border-t border-gray-800">
            <div className="absolute top-10 left-10 pointer-events-none z-10">
                <h2 className="text-3xl font-bold text-white">3D Physics</h2>
                <p className="text-gray-400">Cannon.js + React Three Fiber</p>
            </div>
            <Canvas shadows dpr={[1, 2]} camera={{ position: [-5, 5, 5], fov: 50 }}>
                <fog attach="fog" args={['#111', 0, 50]} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={1} castShadow />
                <Physics>
                    <Plane />
                    <Cube position={[0, 10, 0]} color="#7c3aed" />
                    <Cube position={[2, 15, 2]} color="#db2777" />
                    <Cube position={[-2, 12, -2]} color="#3b82f6" />
                    <Cube position={[0.5, 20, 0]} color="#14b8a6" />
                </Physics>
                <OrbitControls enableZoom={false} autoRotate />
            </Canvas>
        </div>
    );
}
