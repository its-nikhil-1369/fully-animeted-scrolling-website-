"use client";

import React, { useEffect, useRef } from 'react';
// @ts-ignore
import * as BABYLON from 'babylonjs';
// @ts-ignore
import * as PIXI from 'pixi.js';

export default function LibraryShowcase() {
    const babylonCanvasRef = useRef<HTMLCanvasElement>(null);
    const pixiContainerRef = useRef<HTMLDivElement>(null);

    // Babylon.js Init
    useEffect(() => {
        if (!babylonCanvasRef.current) return;
        const engine = new BABYLON.Engine(babylonCanvasRef.current, true);
        const scene = new BABYLON.Scene(engine);
        scene.clearColor = new BABYLON.Color4(0, 0, 0, 0); // Transparent

        const camera = new BABYLON.ArcRotateCamera("camera", 0, 0, 10, BABYLON.Vector3.Zero(), scene);
        camera.attachControl(babylonCanvasRef.current, true);
        camera.wheelPrecision = 100;

        const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
        light.intensity = 0.7;

        const sphere = BABYLON.MeshBuilder.CreateSphere("sphere", { diameter: 3 }, scene);
        const material = new BABYLON.StandardMaterial("mat", scene);
        material.diffuseColor = new BABYLON.Color3(1, 0, 0.5);
        material.wireframe = true;
        sphere.material = material;

        engine.runRenderLoop(() => {
            sphere.rotation.y += 0.01;
            sphere.rotation.x += 0.01;
            scene.render();
        });

        const resize = () => engine.resize();
        window.addEventListener("resize", resize);

        return () => {
            window.removeEventListener("resize", resize);
            engine.dispose();
        };
    }, []);

    // Pixi.js Init
    useEffect(() => {
        if (!pixiContainerRef.current) return;

        // Pixi requires import
        // Check if PIXI is loaded or imported
        // We imported everything as PIXI

        const app = new PIXI.Application();

        (async () => {
            await app.init({
                width: 400,
                height: 400,
                backgroundAlpha: 0,
                antialias: true,
            });

            if (pixiContainerRef.current) {
                pixiContainerRef.current.appendChild(app.canvas);
            }

            const graphics = new PIXI.Graphics();

            // Rectangle
            graphics.rect(0, 0, 100, 100);
            graphics.fill({ color: 0xde3249 });
            graphics.pivot.set(50, 50);
            graphics.position.set(200, 200);

            app.stage.addChild(graphics);

            app.ticker.add((time: any) => {
                graphics.rotation += 0.05 * time.deltaTime;
            });
        })();

        return () => {
            app.destroy(true, { children: true });
        };
    }, []);

    return (
        <section className="w-full min-h-[500px] bg-black border-t border-purple-900 py-20">
            <div className="text-center mb-10">
                <h2 className="text-4xl font-bold text-white">Extra Engines</h2>
                <p className="text-gray-400">Babylon.js & Pixi.js Integration</p>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center gap-10">
                {/* Babylon */}
                <div className="flex flex-col items-center">
                    <div className="w-[400px] h-[400px] border border-gray-700 rounded-xl overflow-hidden bg-gray-900/50">
                        <canvas ref={babylonCanvasRef} className="w-full h-full touch-action-none" />
                    </div>
                    <p className="mt-4 text-purple-400 font-mono">Babylon.js</p>
                </div>

                {/* Pixi */}
                <div className="flex flex-col items-center">
                    <div className="w-[400px] h-[400px] border border-gray-700 rounded-xl overflow-hidden bg-gray-900/50 flex items-center justify-center" ref={pixiContainerRef}>
                        {/* Canvas injected here */}
                    </div>
                    <p className="mt-4 text-pink-400 font-mono">Pixi.js</p>
                </div>
            </div>
        </section>
    );
}
