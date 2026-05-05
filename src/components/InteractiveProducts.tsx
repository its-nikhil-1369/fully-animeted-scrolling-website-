"use client";

import React, { useEffect, useRef } from "react";
import Matter from "matter-js";

const productColors = ["#d4af37", "#c9a0a0", "#fafafa", "#8b7355"];
const productNames = ["Silk Scarf", "Cashmere Coat", "Leather Handbag", "Wool Blazer", "Evening Gown"];

export default function InteractiveProducts() {
    const sceneRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sceneRef.current) return;

        const Engine = Matter.Engine,
            Render = Matter.Render,
            Runner = Matter.Runner,
            Bodies = Matter.Bodies,
            Composite = Matter.Composite,
            Mouse = Matter.Mouse,
            MouseConstraint = Matter.MouseConstraint;

        const engine = Engine.create();
        engine.gravity.y = 0.5;

        const render = Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width: sceneRef.current.clientWidth,
                height: 700,
                wireframes: false,
                background: "transparent",
                pixelRatio: window.devicePixelRatio,
            },
        });

        // Boundaries
        const ground = Bodies.rectangle(
            sceneRef.current.clientWidth / 2,
            720,
            sceneRef.current.clientWidth,
            60,
            { isStatic: true, render: { fillStyle: "transparent" } }
        );

        const wallLeft = Bodies.rectangle(
            -20, 350, 60, 700,
            { isStatic: true, render: { fillStyle: "transparent" } }
        );

        const wallRight = Bodies.rectangle(
            sceneRef.current.clientWidth + 20, 350, 60, 700,
            { isStatic: true, render: { fillStyle: "transparent" } }
        );

        // Create product boxes
        const products = [];
        for (let i = 0; i < 30; i++) {
            const x = Math.random() * (sceneRef.current.clientWidth - 200) + 100;
            const y = Math.random() * -800 - 200;
            const size = Math.random() * 50 + 40;
            const color = productColors[Math.floor(Math.random() * productColors.length)];

            const product = Bodies.rectangle(x, y, size, size, {
                restitution: 0.7,
                friction: 0.1,
                render: {
                    fillStyle: color,
                    strokeStyle: '#d4af37',
                    lineWidth: 2
                }
            });

            products.push(product);
        }

        Composite.add(engine.world, [ground, wallLeft, wallRight, ...products]);

        // Mouse interaction
        const mouse = Mouse.create(render.canvas);
        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: { visible: false }
            }
        });

        Composite.add(engine.world, mouseConstraint);
        render.mouse = mouse;

        Render.run(render);
        const runner = Runner.create();
        Runner.run(runner, engine);

        const handleResize = () => {
            if (!sceneRef.current) return;
            render.canvas.width = sceneRef.current.clientWidth;
            render.canvas.height = 700;
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            Render.stop(render);
            Runner.stop(runner);
            Composite.clear(engine.world, false);
            Engine.clear(engine);
            render.canvas.remove();
        };
    }, []);

    return (
        <section className="relative w-full min-h-[700px] bg-black border-t border-gray-900 py-20">
            <div className="text-center mb-12 px-4">
                <h2 className="text-5xl md:text-6xl font-bold luxury-text gold-gradient mb-4">
                    Featured Products
                </h2>
                <p className="text-gray-400 body-text max-w-2xl mx-auto">
                    Drag and play with our signature pieces. Each item represents
                    years of craftsmanship and attention to detail.
                </p>
                <p className="text-xs text-gray-600 mt-4 uppercase tracking-wider">
                    Powered by Matter.js Physics Engine
                </p>
            </div>

            <div
                ref={sceneRef}
                className="w-full h-[700px] relative"
                style={{ maxWidth: '1400px', margin: '0 auto' }}
            />
        </section>
    );
}
