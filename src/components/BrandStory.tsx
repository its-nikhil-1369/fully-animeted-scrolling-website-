"use client";

import TypeIt from "typeit-react";
import { motion } from "framer-motion";

export default function BrandStory() {
    return (
        <section className="relative w-full min-h-screen bg-gradient-to-b from-black via-luxury-black to-black py-20 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-6xl md:text-7xl font-bold luxury-text gold-gradient mb-6">
                        Our Story
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gold to-transparent mx-auto" />
                </motion.div>

                {/* Animated Text Content */}
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    {/* Left: Animated Typography */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="text-2xl md:text-3xl font-light text-gray-300 min-h-[200px]">
                            <TypeIt
                                options={{
                                    speed: 30,
                                    waitUntilVisible: true,
                                    startDelay: 500,
                                }}
                                getBeforeInit={(instance) => {
                                    instance
                                        .type("Since 1958, ")
                                        .pause(300)
                                        .type("<span style='color: #d4af37; font-family: Playfair Display;'>Velour</span> ")
                                        .pause(200)
                                        .type("has been crafting ")
                                        .pause(300)
                                        .type("<strong>timeless elegance</strong>")
                                        .pause(500)
                                        .type(" for the world's most discerning clientele.");
                                    return instance;
                                }}
                            />
                        </div>

                        <div className="space-y-4 text-gray-400 body-text">
                            <p>
                                From our atelier in Paris to the runways of Milan, each piece tells a story
                                of heritage, innovation, and uncompromising quality.
                            </p>
                            <p>
                                We believe luxury is not just about what you wear, but how it makes you feel—confident,
                                powerful, and authentically yourself.
                            </p>
                        </div>

                        <button className="luxury-button">
                            Discover Our Heritage
                        </button>
                    </motion.div>

                    {/* Right: Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 gap-8"
                    >
                        {[
                            { number: "68", label: "Years of Excellence", suffix: "+" },
                            { number: "150", label: "Master Artisans", suffix: "+" },
                            { number: "45", label: "Countries Worldwide", suffix: "" },
                            { number: "100", label: "Sustainable Materials", suffix: "%" }
                        ].map((stat, index) => (
                            <div key={index} className="glass-effect p-8 rounded-lg text-center premium-shadow">
                                <div className="text-5xl font-bold gold-gradient luxury-text mb-2">
                                    {stat.number}{stat.suffix}
                                </div>
                                <div className="text-sm text-gray-500 uppercase tracking-wider">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Timeline Section */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="mt-32"
                >
                    <h3 className="text-4xl font-bold luxury-text text-center mb-16">Legacy Timeline</h3>

                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent-gold via-accent-rose to-accent-gold opacity-30" />

                        {/* Timeline Events */}
                        <div className="space-y-20">
                            {[
                                { year: "1958", event: "Founded in Paris by Marie Dubois" },
                                { year: "1975", event: "First international boutique in New York" },
                                { year: "1992", event: "Introduced sustainable luxury line" },
                                { year: "2010", event: "Digital innovation meets haute couture" },
                                { year: "2026", event: "Leading global luxury fashion house" }
                            ].map((milestone, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                                >
                                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
                                        <div className="glass-effect p-6 rounded-lg inline-block">
                                            <div className="text-3xl font-bold gold-gradient luxury-text mb-2">
                                                {milestone.year}
                                            </div>
                                            <div className="text-gray-400 body-text">
                                                {milestone.event}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
