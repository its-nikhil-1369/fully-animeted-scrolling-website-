"use client";

import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
// import FOG from 'vanta/dist/vanta.fog.min'; // Removed for SSR compatibility
import { motion } from 'framer-motion';

export default function VantaSection() {
    const [vantaEffect, setVantaEffect] = useState<any>(null);
    const myRef = useRef(null);

    useEffect(() => {
        if (!vantaEffect && myRef.current) {
            (async () => {
                // @ts-ignore
                const FOG = (await import('vanta/dist/vanta.fog.min')).default;
                setVantaEffect(
                    FOG({
                        el: myRef.current,
                        THREE: THREE,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        highlightColor: 0xff00ff,
                        midtoneColor: 0x7c3aed,
                        lowlightColor: 0x2d00ff,
                        baseColor: 0x0a0a0a,
                        blurFactor: 0.6,
                        speed: 1.5,
                        zoom: 0.8
                    })
                );
            })();
        }
        return () => {
            if (vantaEffect) vantaEffect.destroy();
        };
    }, [vantaEffect]);

    return (
        <section ref={myRef} className="w-full h-[80vh] flex items-center justify-center relative overlow-hidden">
            <div className="z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl md:text-7xl font-black text-white mix-blend-overlay">
                        ATMOSPHERE
                    </h2>
                    <p className="mt-4 text-xl text-gray-300 max-w-lg mx-auto bg-black/30 backdrop-blur-md p-4 rounded-xl border border-white/10">
                        Dense, interactive fog powered by Vanta.js and Three.js.
                        <br />
                        <span className="text-sm text-purple-400 mt-2 block">Animated with Framer Motion on scroll.</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
