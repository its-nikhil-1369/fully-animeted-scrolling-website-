"use client";

import React from "react";
import { motion } from "framer-motion";

export default function LottieSection() {
    // Using framer-motion as a beautiful alternative since Lottie URL is inaccessible
    const circleVariants = {
        animate: {
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            borderRadius: ["50%", "30%", "50%"],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    const dotVariants = {
        animate: (i: number) => ({
            y: [0, -30, 0],
            transition: {
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
            }
        })
    };

    return (
        <section className="w-full py-20 bg-gradient-to-b from-gray-900 to-black flex flex-col items-center justify-center relative overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 z-10">Smooth Animations</h2>
            <p className="text-gray-400 mb-10 z-10">Powered by Framer Motion</p>

            <div className="w-64 h-64 md:w-96 md:h-96 relative flex items-center justify-center">
                {/* Animated gradient background */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full blur-xl"
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Main animated shape */}
                <motion.div
                    className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-purple-500 to-pink-500 relative z-10"
                    variants={circleVariants}
                    animate="animate"
                />

                {/* Orbiting dots */}
                {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                        key={i}
                        custom={i}
                        className="absolute w-3 h-3 bg-white rounded-full"
                        style={{
                            left: `${50 + 40 * Math.cos((i * 2 * Math.PI) / 5)}%`,
                            top: `${50 + 40 * Math.sin((i * 2 * Math.PI) / 5)}%`,
                        }}
                        variants={dotVariants}
                        animate="animate"
                    />
                ))}
            </div>

            <p className="mt-8 text-gray-400 z-10 text-center max-w-md">
                Lightweight, performant animations that bring your designs to life.
            </p>
        </section>
    );
}
