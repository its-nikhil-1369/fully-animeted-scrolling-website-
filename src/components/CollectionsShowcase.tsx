"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

const collections = [
    {
        id: 1,
        name: "Eternal Spring",
        season: "Spring/Summer 2026",
        description: "Flowing silhouettes inspired by botanical gardens and morning dew.",
        color: "#c9a0a0"
    },
    {
        id: 2,
        name: "Midnight Symphony",
        season: "Fall/Winter 2026",
        description: "Dark elegance meets modern sophistication in our most daring collection.",
        color: "#1a1a1a"
    },
    {
        id: 3,
        name: "Desert Rose",
        season: "Resort 2026",
        description: "Luxurious fabrics meet bold patterns in this exotic collection.",
        color: "#d4af37"
    },
    {
        id: 4,
        name: "Arctic Grace",
        season: "Pre-Fall 2026",
        description: "Minimalist designs with maximum impact, crafted in premium materials.",
        color: "#f5f5f5"
    }
];

export default function CollectionsShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const panels = gsap.utils.toArray(".collection-panel");

            gsap.to(panels, {
                xPercent: -100 * (panels.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    snap: 1 / (panels.length - 1),
                    end: () => "+=" + (containerRef.current?.offsetWidth || 0) * panels.length,
                }
            });

            // Animate collection items on scroll
            panels.forEach((panel: any) => {
                gsap.fromTo(panel.querySelector('.collection-content'),
                    { opacity: 0, y: 100 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        scrollTrigger: {
                            trigger: panel,
                            containerAnimation: ScrollTrigger.getById('horizontal') as any,
                            start: "left center",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-luxury-black">
            <div className="absolute top-10 left-10 z-20 mix-blend-difference">
                <h2 className="text-4xl font-bold text-white luxury-text">Collections</h2>
                <p className="text-gray-300 tracking-wider uppercase text-sm mt-2">Scroll horizontally</p>
            </div>

            <div className="flex h-full" style={{ width: `${collections.length * 100}vw` }}>
                {collections.map((collection, index) => (
                    <div
                        key={collection.id}
                        className="collection-panel w-screen h-full flex items-center justify-center relative"
                        style={{
                            background: `linear-gradient(135deg, ${collection.color}15 0%, transparent 100%)`
                        }}
                    >
                        <div className="collection-content max-w-4xl mx-auto px-8 text-center">
                            {/* Collection Number */}
                            <div className="text-9xl font-bold opacity-5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 luxury-text">
                                0{index + 1}
                            </div>

                            {/* Content */}
                            <div className="relative z-10">
                                <span className="text-sm tracking-[0.3em] text-gray-500 uppercase">
                                    {collection.season}
                                </span>
                                <h3 className="text-6xl md:text-7xl font-bold mt-4 mb-6 luxury-text" style={{ color: collection.color }}>
                                    {collection.name}
                                </h3>
                                <p className="text-lg text-gray-400 max-w-xl mx-auto mb-8 body-text">
                                    {collection.description}
                                </p>

                                {/* Placeholder for collection preview */}
                                <div className="w-64 h-96 mx-auto glass-effect rounded-lg flex items-center justify-center mt-12 premium-shadow">
                                    <span className="text-gray-600 text-sm uppercase tracking-wider">Collection Preview</span>
                                </div>

                                <button className="luxury-button mt-8">
                                    View Collection
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
