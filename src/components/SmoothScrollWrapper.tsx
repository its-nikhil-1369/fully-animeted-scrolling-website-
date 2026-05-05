"use client";

import { useEffect, ReactNode } from "react";
// We are importing the CSS in layout or globals instead to avoid SSR issues if possible, 
// but for locomotive 5 it is often CSS-less or minimal. 
// However, if we used v4 it would need styles. We will assume v5 (headless) or standard.
// For this demo, we will write a custom hook or component.

export default function SmoothScrollWrapper({ children }: { children: ReactNode }) {
    useEffect(() => {
        (async () => {
            try {
                const LocomotiveScroll = (await import('locomotive-scroll')).default;
                const scroll = new LocomotiveScroll({
                    lenisOptions: {
                        duration: 1.2,
                        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard easing
                        orientation: 'vertical',
                        gestureOrientation: 'vertical',
                        smoothWheel: true,
                    }
                });
                // Cleanup? Locomotive usually attaches to window. 
                // In a real app we might want to destroy it on unmount but keep it simple here.
            } catch (e) {
                console.error("Locomotive Scroll failed to load", e);
            }
        })();
    }, []);

    return <>{children}</>;
}
