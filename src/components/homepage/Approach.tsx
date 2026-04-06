'use client';

import { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Search, Compass, Cpu, Rocket } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';

const STEPS = [
    {
        id: '01',
        title: 'Discover',
        description: 'We start by digging deep, understanding your goals, audience, and challenges. This is where insights surface and opportunities take shape.',
        icon: Search
    },
    {
        id: '02',
        title: 'Strategy',
        description: 'Defining the roadmap and visual identity. We craft intuitive user journeys and stunning interfaces that resonate with your brand.',
        icon: Compass
    },
    {
        id: '03',
        title: 'Develop',
        description: 'Turning designs into high-performance reality. Our engineers build scalable, robust systems powered by the latest AI technologies.',
        icon: Cpu
    },
    {
        id: '04',
        title: 'Launch',
        description: 'The final push and beyond. We ensure a seamless deployment followed by continuous iteration to maximize your impact.',
        icon: Rocket
    }
];

export function Approach() {
    const [activeStep, setActiveStep] = useState(0);
    const sectionRef = useRef<HTMLElement>(null);

    // Track scroll progress of the entire section
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    // Dynamically update active step based on scroll percentage (Bidirectional)
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        // We have 4 steps, divide progress into 4 ranges
        const stepIndex = Math.min(
            Math.floor(latest * (STEPS.length)),
            STEPS.length - 1
        );
        // Using a small buffer to avoid flickering at the very start/end
        const safeIndex = latest <= 0.01 ? 0 :
            latest >= 0.99 ? STEPS.length - 1 :
                stepIndex;

        if (safeIndex !== activeStep) {
            setActiveStep(safeIndex);
        }
    });

    return (
        <section
            id="approach"
            ref={sectionRef}
            className="relative bg-transparent text-white border-t border-white/5"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
                <AnimateOnScroll>
                    <div className="flex items-center w-full">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                            Our <span className="text-[#F2AF1B]">Approach</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-3 sm:mx-6" />
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                            <Compass width={20} height={20} />
                        </div>
                    </div>
                </AnimateOnScroll>

                {/* ─── RESPONSIVE: Unified Sticky Scroll Layout ─── */}
                <div className="flex flex-col lg:flex-row gap-0 items-start relative mt-8 lg:mt-0">

                    {/* Top/Left Side: Pinned Visuals — sticky on all screens */}
                    {/* On mobile: top 40% of screen. On desktop: left 50% */}
                    <div className="w-full lg:w-1/2 sticky top-16 md:top-20 lg:top-0 h-[40vh] lg:h-screen flex flex-col justify-center items-center z-20 pointer-events-none bg-gradient-to-b from-[#030303] via-[#030303] to-transparent lg:bg-none">

                        <div className="relative w-full h-full lg:aspect-square flex items-center justify-center">

                            {/* Animated Count Indicator */}
                            <AnimatePresence mode="popLayout">
                                <motion.div
                                    key={`num-${activeStep}`}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    className="absolute left-4 lg:left-0 top-1/4 lg:top-1/2 -translate-y-1/2 flex items-center select-none z-0"
                                >
                                    <span className="text-5xl md:text-6xl font-bold text-[#F2AF1B]/20 lg:text-[#F2AF1B]/15 tracking-tighter">
                                        /{STEPS[activeStep].id}
                                    </span>
                                </motion.div>
                            </AnimatePresence>

                            {/* Animated Icon Container */}
                            <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 flex items-center justify-center pt-8 lg:pt-0">
                                {/* Ambient Glow */}
                                <div className="absolute inset-0 bg-[#F2AF1B] rounded-full blur-[100px] lg:blur-[140px] opacity-15 lg:opacity-10 -z-10" />

                                <AnimatePresence mode="popLayout">
                                    <motion.div
                                        key={`icon-${activeStep}`}
                                        initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)', rotate: -10 }}
                                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', rotate: 0 }}
                                        exit={{ opacity: 0, scale: 1.4, filter: 'blur(20px)', rotate: 10 }}
                                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                        className="relative scale-75 md:scale-90 lg:scale-100"
                                    >
                                        {(() => {
                                            const Icon = STEPS[activeStep].icon;
                                            return (
                                                <div className="relative group">
                                                    <div className="absolute inset-0 bg-[#F2AF1B]/20 rounded-2xl blur-xl lg:blur-2xl group-hover:bg-[#F2AF1B]/30 transition-all duration-500" />
                                                    <Icon className="w-32 h-32 lg:w-40 lg:h-40 text-white stroke-[1.2] relative z-10 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]" />
                                                </div>
                                            );
                                        })()}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Bottom/Right Side: Scrollable Content */}
                    <div className="w-full lg:w-1/2 relative z-10 flex flex-col pt-[10vh] lg:pt-0 px-2 sm:px-4 lg:px-0">
                        {STEPS.map((step, index) => (
                            <StepContent
                                key={step.id}
                                index={index}
                                activeIndex={activeStep}
                                title={step.title}
                                description={step.description}
                            />
                        ))}
                        {/* Buffer space at the end */}
                        <div className="h-[20vh]" />
                    </div>

                </div>
            </div>
        </section>
    );
}

function StepContent({ index, activeIndex, title, description }: { index: number, activeIndex: number, title: string, description: string }) {
    const isActive = index === activeIndex;

    return (
        <div className="min-h-[50vh] lg:min-h-[70vh] flex flex-col justify-center py-12 md:py-24 lg:py-0 bg-transparent">
            <div className="max-w-lg">
                <div className="flex items-center gap-4 mb-8">
                    <motion.span
                        animate={{
                            color: isActive ? '#F2AF1B' : '#262626',
                            opacity: isActive ? 1 : 0.8
                        }}
                        transition={{ duration: 0.4 }}
                        className="text-xs font-bold tracking-[0.3em] uppercase"
                    >
                        STEP {STEPS[index].id}
                    </motion.span>
                    <motion.div
                        animate={{
                            width: isActive ? 40 : 12,
                            backgroundColor: isActive ? '#F2AF1B' : '#171717'
                        }}
                        transition={{ duration: 0.4 }}
                        className="h-[1px]"
                    />
                </div>

                <motion.h3
                    animate={{
                        color: isActive ? '#FFFFFF' : '#171717',
                        x: isActive ? 0 : 20
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 sm:mb-8 tracking-tighter leading-none"
                >
                    {title}
                </motion.h3>

                <motion.p
                    animate={{
                        color: isActive ? '#A3A3A3' : '#111111',
                    }}
                    transition={{ duration: 0.5 }}
                    className="text-lg sm:text-xl md:text-2xl leading-relaxed font-light"
                >
                    {description}
                </motion.p>
            </div>
        </div>
    );
}
