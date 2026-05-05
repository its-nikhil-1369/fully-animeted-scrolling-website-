"use client";

import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
// import WAVES from 'vanta/dist/vanta.waves.min'; // Removed for SSR compatibility
import { motion } from 'framer-motion';

export default function LuxuryExperience() {
    const [vantaEffect, setVantaEffect] = useState<any>(null);
    const vantaRef = useRef(null);

    useEffect(() => {
        if (!vantaEffect && vantaRef.current) {
            (async () => {
                // @ts-ignore
                const WAVES = (await import('vanta/dist/vanta.waves.min')).default;
                setVantaEffect(
                    WAVES({
                        el: vantaRef.current,
                        THREE: THREE,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        scale: 1.00,
                        scaleMobile: 1.00,
                        color: 0x0a0a0a,
                        shininess: 30.00,
                        waveHeight: 15.00,
                        waveSpeed: 0.50,
                        zoom: 0.75
                    })
                );
            })();
        }
        return () => {
            if (vantaEffect) vantaEffect.destroy();
        };
    }, [vantaEffect]);

    return (
        <section ref={vantaRef} className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
            {/* Content Overlay */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-6xl md:text-8xl font-bold luxury-text gold-gradient mb-8">
                        The Velour Experience
                    </h2>

                    <p className="text-xl md:text-2xl text-gray-300 body-text max-w-3xl mx-auto mb-12 leading-relaxed">
                        Step into a world where every thread tells a story, where craftsmanship
                        meets innovation, and where luxury is redefined for the modern era.
                    </p>

                    {/* Feature Cards */}
                    <div className="grid md:grid-cols-3 gap-8 mt-16">
                        {[
                            {
                                title: "Bespoke Tailoring",
                                description: "Custom-fitted pieces designed exclusively for you",
                                icon: "✂️"
                            },
                            {
                                title: "Sustainable Luxury",
                                description: "Ethically sourced materials, zero carbon footprint",
                                icon: "🌿"
                            },
                            {
                                title: "Lifetime Service",
                                description: "Complimentary alterations and care for life",
                                icon: "♾️"
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="glass-effect p-8 rounded-xl hover:bg-white/10 transition-all duration-300 premium-shadow"
                            >
                                <div className="text-5xl mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-bold luxury-text mb-3 text-accent-gold">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 body-text text-sm">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        viewport={{ once: true }}
                        className="mt-16"
                    >
                        <button className="luxury-button mx-auto">
                            Book Private Consultation
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none" />
        </section>
    );
}
