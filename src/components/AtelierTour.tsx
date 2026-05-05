"use client";

import React, { useEffect, useState } from 'react';

export default function AtelierTour() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Dynamically import aframe only on client
        import('aframe').then(() => {
            console.log('A-Frame loaded');
        });
    }, []);

    if (!isClient) return <div className="h-screen bg-black" />;

    return (
        <section className="relative w-full h-screen bg-black overflow-hidden border-t border-gray-900">
            <div className="absolute top-10 left-10 z-20 mix-blend-difference pointer-events-none">
                <h2 className="text-4xl font-bold luxury-text text-white mb-2">Virtual Atelier</h2>
                <p className="text-gray-300 body-text text-sm">
                    A-Frame 360° Digital Experience
                </p>
            </div>

            {/* A-Frame Scene */}
            <div className="w-full h-full">
                {/* @ts-ignore */}
                <a-scene embedded style={{ height: '100%', width: '100%' }}>
                    {/* @ts-ignore */}
                    <a-sky color="#0a0a0a"></a-sky>

                    {/* @ts-ignore */}
                    <a-entity position="0 0 -5">
                        {/* A luxurious floating logo or centerpiece */}
                        {/* @ts-ignore */}
                        <a-box
                            position="0 1.5 0"
                            rotation="0 45 0"
                            color="#d4af37"
                            material="metalness: 0.8; roughness: 0.2"
                            animation="property: rotation; to: 0 405 0; loop: true; dur: 10000; easing: linear"
                        ></a-box>

                        {/* Text labels */}
                        {/* @ts-ignore */}
                        <a-text
                            value="VELOUR ATELIER"
                            position="0 2.5 0"
                            align="center"
                            color="#fafafa"
                            font="luxury"
                        ></a-text>

                        {/* Architectural elements */}
                        {/* @ts-ignore */}
                        <a-cylinder
                            position="-3 0.75 0"
                            radius="0.5"
                            height="1.5"
                            color="#1a1a1a"
                        ></a-cylinder>
                        {/* @ts-ignore */}
                        <a-cylinder
                            position="3 0.75 0"
                            radius="0.5"
                            height="1.5"
                            color="#1a1a1a"
                        ></a-cylinder>
                    </a-entity>

                    {/* Lighting */}
                    {/* @ts-ignore */}
                    <a-light type="ambient" color="#444"></a-light>
                    {/* @ts-ignore */}
                    <a-light type="point" intensity="2" position="2 4 4" color="#d4af37"></a-light>

                    {/* Camera */}
                    {/* @ts-ignore */}
                    <a-entity camera look-controls position="0 1.6 0"></a-entity>
                </a-scene>
            </div>

            <div className="absolute bottom-10 right-10 glass-effect p-6 rounded-lg max-w-sm pointer-events-none">
                <p className="text-gray-400 body-text text-xs">
                    Drag your mouse to look around our digital atelier.
                    Experience the space where our master artisans bring dreams to life.
                </p>
            </div>
        </section>
    );
}
