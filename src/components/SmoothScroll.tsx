'use client';

import { useEffect, ReactNode } from 'react';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';

export default function SmoothScroll({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    useEffect(() => {
        // Disable Lenis for Sanity Studio to avoid scroll conflicts
        if (pathname?.startsWith('/studio')) return;

        // Only enable on desktop (1024px and above)
        const isDesktop = window.innerWidth >= 1024;

        if (!isDesktop) return;

        // Initialize Lenis
        const lenis = new Lenis({
            duration: 0.8, // Reduced from 1.5 for a snappier feel
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false
        });

        // Request Animation Frame loop
        let rafId: number;
        function raf(time: number) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);

        // Handle window resize
        const handleResize = () => {
            const newIsDesktop = window.innerWidth >= 1024;
            if (newIsDesktop !== isDesktop) {
                window.location.reload(); // Reload to reinitialize correctly
            }
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            lenis.destroy();
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return <>{children}</>;
}
