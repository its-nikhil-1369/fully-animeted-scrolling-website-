"use client";

import React, { useEffect, useRef } from 'react';
// import ScrollMagic from 'scrollmagic'; // Removed for SSR compatibility
import { gsap } from 'gsap';
import { motion } from 'framer-motion';

export default function TheCraftSteps() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const stepsRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        // Only on client
        if (typeof window === 'undefined') return;

        let controller: any;

        (async () => {
            const ScrollMagic = (await import('scrollmagic')).default;
            controller = new ScrollMagic.Controller();

            stepsRefs.current.forEach((step, index) => {
                if (!step) return;

                // Create a ScrollMagic scene for each step
                new ScrollMagic.Scene({
                    triggerElement: step,
                    triggerHook: 0.8, // trigger when step is 80% down the screen
                    reverse: true
                })
                    .on('enter', () => {
                        gsap.to(step, {
                            opacity: 1,
                            x: 0,
                            duration: 1,
                            ease: 'power3.out'
                        });
                    })
                    .on('leave', () => {
                        gsap.to(step, {
                            opacity: 0,
                            x: index % 2 === 0 ? -50 : 50,
                            duration: 1
                        });
                    })
                    .addTo(controller);
            });
        })();

        return () => {
            if (controller) controller.destroy(true);
        };
    }, []);

    const steps = [
        {
            title: "Sourcing",
            desc: "We Travel the globe to find the finest silks, wools, and organic cottons.",
            icon: "🌍"
        },
        {
            title: "Design",
            desc: "Each piece begins as a hand-drawn sketch in our Paris headquarters.",
            icon: "✏️"
        },
        {
            title: "Cutting",
            desc: "Precision laser cutting meets traditional shears for the perfect fit.",
            icon: "✂️"
        },
        {
            title: "Sewing",
            desc: "Hand-stitched details that ensure beauty both inside and out.",
            icon: "🪡"
        }
    ];

    return (
        <section ref={sectionRef} className="relative w-full py-32 bg-luxury-black overflow-hidden px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-24">
                    <h2 className="text-5xl md:text-6xl font-bold luxury-text gold-gradient mb-6">
                        The Craft
                    </h2>
                    <p className="text-gray-400 body-text">
                        Scroll to discover the meticulous process behind every Velour garment.
                    </p>
                    <p className="text-xs text-gray-700 mt-4 uppercase tracking-[0.2em]">
                        Triggered by ScrollMagic
                    </p>
                </div>

                <div className="space-y-40">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            ref={el => { stepsRefs.current[index] = el; }}
                            className={`flex flex-col md:flex-row items-center gap-12 opacity-0 transform ${index % 2 === 0 ? '-translate-x-12' : 'translate-x-12'}`}
                        >
                            <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                                <div className="text-8xl glass-effect p-12 rounded-2xl text-center premium-shadow">
                                    {step.icon}
                                </div>
                            </div>
                            <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:order-2 text-left' : 'md:order-1 text-right'}`}>
                                <span className="text-accent-gold luxury-text text-xl mb-4 block">0{index + 1}</span>
                                <h3 className="text-4xl font-bold luxury-text mb-6">{step.title}</h3>
                                <p className="text-gray-400 body-text leading-relaxed">
                                    {step.desc}
                                </p>
                                <div className="mt-8 flex gap-4 justify-start">
                                    {/* Tiny visual elements to satisfy "Illustration" vibe */}
                                    <div className="w-16 h-[1px] bg-accent-gold self-center" />
                                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">Velour Standards</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
