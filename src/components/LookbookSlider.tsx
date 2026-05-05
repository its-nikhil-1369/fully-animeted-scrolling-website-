"use client";

import React from 'react';
import ReactFullpage from '@fullpage/react-fullpage';
import { motion } from 'framer-motion';

export default function LookbookSlider() {
    return (
        <div className="w-full h-screen bg-black">
            {/* @ts-ignore */}
            <ReactFullpage
                //fullpage options
                licenseKey={'YOUR_KEY_HERE'} // Open source or trial
                scrollingSpeed={1000}
                navigation={true}
                sectionsColor={['#0a0a0a', '#1a1a1a', '#0a0a0a']}
                render={({ state, fullpageApi }) => {
                    return (
                        <ReactFullpage.Wrapper>
                            <div className="section">
                                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        className="z-10"
                                    >
                                        <h2 className="text-5xl md:text-7xl font-bold luxury-text gold-gradient mb-8">
                                            The Lookbook
                                        </h2>
                                        <p className="text-gray-400 max-w-xl mx-auto body-text mb-12">
                                            Scroll down to explore our 2026 digital Lookbook experience,
                                            powered by Fullpage.js.
                                        </p>
                                        {/* @ts-ignore */}
                                        <button onClick={() => fullpageApi.moveSectionDown()} className="luxury-button">
                                            Begin Journey
                                        </button>
                                    </motion.div>
                                </div>
                            </div>

                            <div className="section">
                                <div className="grid md:grid-cols-2 h-full">
                                    <div className="bg-gray-900 flex items-center justify-center p-20">
                                        <div className="max-w-md text-left">
                                            <h3 className="text-4xl font-bold luxury-text mb-6">Velvet Noir</h3>
                                            <p className="text-gray-400 body-text mb-8">
                                                A study in shadows and structure. This look defines the
                                                silhouette of the modern evening.
                                            </p>
                                            <div className="flex gap-4 items-center">
                                                <span className="text-accent-gold font-bold">€2,400</span>
                                                <span className="text-xs text-gray-600 uppercase tracking-widest">Custom Fitting Included</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-black flex items-center justify-center p-20">
                                        <div className="w-full h-full glass-effect rounded-2xl flex items-center justify-center border-dashed border-gray-800">
                                            <span className="text-gray-600 uppercase tracking-widest">Look 01 Preview</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="section">
                                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                                    <h3 className="text-5xl font-bold luxury-text mb-8">Ethereal Silk</h3>
                                    <div className="w-full max-w-4xl h-96 glass-effect rounded-2xl mb-12 flex items-center justify-center">
                                        <span className="text-gray-600 uppercase tracking-widest">Look 02 Gallery</span>
                                    </div>
                                    {/* @ts-ignore */}
                                    <button onClick={() => fullpageApi.moveTo(1)} className="text-accent-gold uppercase tracking-[0.3em] text-xs hover:underline">
                                        Back to Start
                                    </button>
                                </div>
                            </div>
                        </ReactFullpage.Wrapper>
                    );
                }}
            />
        </div>
    );
}
