"use client";

import React, { useEffect, useRef } from 'react';
import TypeIt from "typeit-react";
import Vivus from 'vivus';

export default function TextSection() {
    const svgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (svgRef.current) {
            // We need to inject the SVG first or have it present.
            // Beacuse Vivus works on an ID or element, we will wait for render.
            // Using a timeout to ensure DOM is ready for the SVG ID found inside the component
            setTimeout(() => {
                new Vivus('my-svg-animation', {
                    duration: 200,
                    type: 'delayed',
                    start: 'inViewport', // Animate when in viewport
                    animTimingFunction: Vivus.EASE
                });
            }, 100);
        }
    }, []);

    return (
        <section className="w-full min-h-[80vh] flex flex-col md:flex-row items-center justify-around p-10 bg-gradient-to-br from-gray-900 to-black relative">
            <div className="md:w-1/2 p-6 z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
                    <span className="text-purple-500">Story</span> Telling
                </h2>
                <div className="text-xl md:text-2xl text-gray-300 font-light font-mono h-[150px]">
                    <TypeIt
                        options={{
                            speed: 50,
                            waitUntilVisible: true,
                            loop: true,
                        }}
                        getBeforeInit={(instance) => {
                            instance
                                .type("We weave digital fabrics.")
                                .pause(1000)
                                .delete(16)
                                .type("create immersive experiences.")
                                .pause(1000)
                                .delete(24)
                                .type("bring designs to life with code.");
                            return instance;
                        }}
                    />
                </div>

                <button className="mt-8 px-8 py-3 border border-purple-500 text-purple-400 rounded-full hover:bg-purple-900/20 transition-all uppercase tracking-widest text-sm">
                    Learn More
                </button>
            </div>

            <div className="md:w-1/2 p-6 flex justify-center" ref={svgRef}>
                {/* Simple Abstract SVG for Animation */}
                <svg id="my-svg-animation" viewBox="0 0 200 200" width="300" height="300"
                    style={{ stroke: '#db2777', strokeWidth: 2, fill: 'none' }}>
                    <circle cx="100" cy="100" r="80" />
                    <path d="M100,20 L100,180 Z" />
                    <path d="M20,100 L180,100 Z" />
                    <rect x="60" y="60" width="80" height="80" transform="rotate(45 100 100)" />
                    <circle cx="100" cy="100" r="40" stroke="#7c3aed" />
                </svg>
            </div>
        </section>
    );
}
