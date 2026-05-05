"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function ScrollShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Horizontal scroll section
        const ctx = gsap.context(() => {
            const panels = gsap.utils.toArray(".panel");
            gsap.to(panels, {
                xPercent: -100 * (panels.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    end: () => `+=${containerRef.current!.offsetWidth * 2}`,
                    anticipatePin: 1,
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="w-full min-h-screen overflow-hidden relative flex bg-gradient-to-br from-gray-900 via-purple-900/20 to-black border-y border-purple-900/30">
            {/* Header - Fixed overlay */}
            <div className="absolute top-8 left-8 z-20 pointer-events-none">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    <span className="gradient-text">GSAP</span> ScrollTrigger
                </h2>
                <p className="text-gray-400 text-sm md:text-base flex items-center gap-2">
                    <span>Horizontal Scrolling Section</span>
                    <span className="hidden md:inline text-purple-400">→ Scroll to explore</span>
                </p>
            </div>

            {/* Scrolling Panels Container */}
            <div className="flex w-[300%] h-full min-h-screen">
                {/* Panel 1 */}
                <div className="panel w-screen min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-purple-900/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.1),transparent_50%)]"></div>
                    <div className="glass-panel md:w-[600px] text-center transform hover:scale-105 transition-transform duration-300">
                        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center text-4xl font-bold">
                            01
                        </div>
                        <h3 className="text-5xl md:text-6xl font-bold text-purple-300 mb-6">Discover</h3>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            Initiate the sequence and watch as elements smoothly transition across your viewport.
                        </p>
                        <div className="mt-6 h-1 w-32 mx-auto bg-gradient-to-r from-purple-500 to-transparent rounded-full"></div>
                    </div>
                </div>

                {/* Panel 2 */}
                <div className="panel w-screen min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900/30 to-pink-900/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(219,39,119,0.1),transparent_50%)]"></div>
                    <div className="glass-panel md:w-[600px] text-center transform hover:scale-105 transition-transform duration-300">
                        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-pink-500 to-pink-700 rounded-2xl flex items-center justify-center text-4xl font-bold">
                            02
                        </div>
                        <h3 className="text-5xl md:text-6xl font-bold text-pink-300 mb-6">Accelerate</h3>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            Experience fluid motion as you navigate through the immersive digital landscape.
                        </p>
                        <div className="mt-6 h-1 w-32 mx-auto bg-gradient-to-r from-pink-500 to-transparent rounded-full"></div>
                    </div>
                </div>

                {/* Panel 3 */}
                <div className="panel w-screen min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-900/30 to-black relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
                    <div className="glass-panel md:w-[600px] text-center transform hover:scale-105 transition-transform duration-300">
                        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center text-4xl font-bold">
                            03
                        </div>
                        <h3 className="text-5xl md:text-6xl font-bold text-blue-300 mb-6">Transform</h3>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            Reach new dimensions where design meets cutting-edge web technology.
                        </p>
                        <div className="mt-6 h-1 w-32 mx-auto bg-gradient-to-r from-blue-500 to-transparent rounded-full"></div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 right-8 z-20 pointer-events-none hidden md:block">
                <div className="text-gray-500 text-sm flex items-center gap-2">
                    <span>Keep scrolling</span>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse delay-75"></div>
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse delay-150"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
