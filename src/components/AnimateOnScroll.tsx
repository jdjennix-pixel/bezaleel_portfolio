'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface AnimateOnScrollProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    animation?: 'fade-up' | 'fade-in' | 'scale-up' | 'reveal-left';
    duration?: number;
}

export default function AnimateOnScroll({ 
    children, 
    className = '', 
    delay = 0,
    animation = 'fade-up',
    duration = 0.8
}: AnimateOnScrollProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        
        const el = contentRef.current;
        if (!el) return;

        // Set initial states based on animation type
        switch (animation) {
            case 'fade-up':
                gsap.set(el, { y: 40, opacity: 0, filter: 'blur(8px)' });
                break;
            case 'fade-in':
                gsap.set(el, { opacity: 0 });
                break;
            case 'scale-up':
                gsap.set(el, { scale: 0.9, opacity: 0, y: 20 });
                break;
            case 'reveal-left':
                gsap.set(el, { x: -40, opacity: 0, filter: 'blur(8px)' });
                break;
        }

        // Create ScrollTrigger animation
        const st = ScrollTrigger.create({
            trigger: wrapperRef.current,
            start: 'top 85%', // Trigger when top of element hits 85% down viewport
            onEnter: () => {
                gsap.to(el, {
                    y: 0,
                    x: 0,
                    scale: 1,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: duration,
                    delay: delay / 1000, // Convert ms to seconds
                    ease: 'power3.out',
                    overwrite: 'auto'
                });
            },
            once: true // Only animate once
        });

        return () => {
            st.kill(); // Cleanup
        };
    }, [animation, delay, duration]);

    return (
        <div ref={wrapperRef} className={className} style={{ overflow: animation === 'reveal-left' ? 'hidden' : 'visible' }}>
            <div ref={contentRef}>
                {children}
            </div>
        </div>
    );
}
