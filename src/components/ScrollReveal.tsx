'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

// ─── Image Reveal: curtain slides DOWN, revealing image top-to-bottom ───────
interface ImageRevealProps {
    className?: string;
    children: ReactNode;
    delay?: number;
}

export function ImageReveal({ children, className = '', delay = 0 }: ImageRevealProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-8% 0px' });

    return (
        <div ref={ref} className={`relative overflow-hidden ${className}`}>
            {children}
            {/* Curtain: starts covering the image, slides down out of view when in viewport */}
            <motion.div
                className="absolute inset-0 bg-[#030303] origin-top z-10 pointer-events-none"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: isInView ? 0 : 1 }}
                transition={{ duration: 0.9, delay, ease: [0.76, 0, 0.24, 1] }}
                style={{ transformOrigin: 'top' }}
            />
        </div>
    );
}

// ─── FadeIn: simple opacity + slight upward translate on scroll ──────────────
interface FadeInProps {
    children: ReactNode;
    delay?: number;
    className?: string;
    direction?: 'up' | 'left' | 'none';
}

export function FadeIn({ children, delay = 0, className = '', direction = 'up' }: FadeInProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-5% 0px' });

    const variants = {
        hidden: {
            opacity: 0,
            y: direction === 'up' ? 28 : 0,
            x: direction === 'left' ? -20 : 0,
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
        },
    };

    return (
        <motion.div
            ref={ref}
            className={className}
            variants={variants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ duration: 0.6, delay, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    );
}
