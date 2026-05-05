"use client";

import React, { useEffect, useRef } from "react";
import Matter from "matter-js";

export default function PhysicsSection() {
    const sceneRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<Matter.Engine | null>(null);

    useEffect(() => {
        if (!sceneRef.current) return;

        // Module aliases
        const Engine = Matter.Engine,
            Render = Matter.Render,
            Runner = Matter.Runner,
            Bodies = Matter.Bodies,
            Composite = Matter.Composite,
            Mouse = Matter.Mouse,
            MouseConstraint = Matter.MouseConstraint;

        // Create engine
        const engine = Engine.create();
        engineRef.current = engine;

        // Create renderer
        const render = Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width: sceneRef.current.clientWidth,
                height: 600,
                wireframes: false,
                background: "transparent",
                pixelRatio: window.devicePixelRatio,
            },
        });

        // Create bodies
        const ground = Bodies.rectangle(
            sceneRef.current.clientWidth / 2,
            610,
            sceneRef.current.clientWidth,
            60,
            { isStatic: true, render: { fillStyle: "transparent" } }
        );

        const wallLeft = Bodies.rectangle(
            0, 300, 60, 600, { isStatic: true, render: { fillStyle: "transparent" } }
        );
        const wallRight = Bodies.rectangle(
            sceneRef.current.clientWidth, 300, 60, 600, { isStatic: true, render: { fillStyle: "transparent" } }
        );

        const shapes = [];
        const colors = ["#7c3aed", "#db2777", "#ffffff", "#4b5563"];

        for (let i = 0; i < 40; i++) {
            const x = Math.random() * sceneRef.current.clientWidth;
            const y = Math.random() * -500 - 100; // Start above view
            const size = Math.random() * 40 + 20;
            const color = colors[Math.floor(Math.random() * colors.length)];

            const body = Math.random() > 0.5
                ? Bodies.circle(x, y, size / 2, {
                    restitution: 0.9,
                    render: { fillStyle: color }
                })
                : Bodies.rectangle(x, y, size, size, {
                    restitution: 0.9,
                    render: { fillStyle: color, strokeStyle: "#111", lineWidth: 2 }
                });

            shapes.push(body);
        }

        Composite.add(engine.world, [ground, wallLeft, wallRight, ...shapes]);

        // Add mouse control
        const mouse = Mouse.create(render.canvas);
        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: {
                    visible: false,
                },
            },
        });

        Composite.add(engine.world, mouseConstraint);
        render.mouse = mouse; // Keep the mouse in sync with rendering

        // Run the engine
        Render.run(render);
        const runner = Runner.create();
        Runner.run(runner, engine);

        // Resize handler
        const handleResize = () => {
            if (!sceneRef.current) return;
            render.canvas.width = sceneRef.current.clientWidth;
            render.canvas.height = 600;
            Matter.Body.setPosition(ground, Matter.Vector.create(sceneRef.current.clientWidth / 2, 610));
            Matter.Body.setPosition(wallRight, Matter.Vector.create(sceneRef.current.clientWidth, 300));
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
        <section className="relative w-full h-[600px] bg-black/50 overflow-hidden flex flex-col items-center justify-center border-t border-white/10">
            <div className="absolute top-10 text-center pointer-events-none z-10 w-full px-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                    Interactive Physics
                </h2>
                <p className="text-gray-400">Play with the falling elements (Matter.js)</p>
            </div>
            <div ref={sceneRef} className="absolute inset-0 w-full h-full" />
        </section>
    );
}
