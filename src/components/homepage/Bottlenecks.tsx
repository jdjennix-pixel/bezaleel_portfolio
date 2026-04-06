'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*_+-=[]{}|;:,.<>?';

function scrambleText(el: HTMLElement, finalText: string, duration = 650) {
    const totalFrames = Math.round(duration / 16);
    let frame = 0;
    const interval = setInterval(() => {
        const progress = frame / totalFrames;
        const revealedChars = Math.floor(progress * finalText.length);
        let display = '';
        for (let i = 0; i < finalText.length; i++) {
            if (finalText[i] === ' ') {
                display += ' ';
            } else if (i < revealedChars) {
                display += finalText[i];
            } else {
                display += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            }
        }
        el.textContent = display;
        frame++;
        if (frame > totalFrames) {
            el.textContent = finalText;
            clearInterval(interval);
        }
    }, 16);
    return () => clearInterval(interval);
}

const problems = [
    { text: 'Teams spend too much time on repetitive tasks.', position: { top: '20%', left: '4%' } },
    { text: 'Leads slip away without consistent follow-up.', position: { top: '20%', right: '4%' } },
    { text: 'Outdated workflows hurt customer experience.', position: { top: '52%', left: '4%' } },
    { text: 'Scaling requires more people and higher costs.', position: { top: '52%', right: '4%' } },
    { text: 'Manual processes are slowing your growth.', position: { bottom: '25%', left: '50%', transform: 'translateX(-50%)' } },
];

/**
 * A dedicated Pill component that handles its own scramble animation.
 * This fixes the "empty pills" issue by ensuring each instance (mobile/desktop)
 * manages its own text state via React lifecycle.
 */
function ScramblePill({ text, visible, isMobile = false, position = {} }: { 
    text: string; 
    visible: boolean; 
    isMobile?: boolean;
    position?: any;
}) {
    const textRef = useRef<HTMLSpanElement>(null);
    const [hasScrambled, setHasScrambled] = useState(false);

    useEffect(() => {
        if (visible && !hasScrambled) {
            if (textRef.current) {
                setHasScrambled(true);
                scrambleText(textRef.current, text, 700);
            }
        } else if (!visible) {
            setHasScrambled(false);
            if (textRef.current) textRef.current.textContent = text;
        }
    }, [visible, text]);

    if (isMobile) {
        return (
            <div
                className="transition-all duration-700 ease-out"
                style={{
                    opacity: visible ? 1 : 0,
                    transform: `translateY(${visible ? '0px' : '20px'}) scale(${visible ? 1 : 0.95})`,
                    filter: visible ? 'blur(0px)' : 'blur(4px)',
                    pointerEvents: visible ? 'auto' : 'none',
                }}
            >
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-neutral-900/40 border border-white/10 backdrop-blur-md shadow-lg">
                    <div className="w-8 h-8 rounded-lg bg-[#F2AF1B]/10 flex items-center justify-center shrink-0 border border-[#F2AF1B]/20">
                        <Icon icon="solar:danger-triangle-bold" className="text-[#F2AF1B]" width={18} />
                    </div>
                    <span ref={textRef} className="text-sm text-neutral-200 font-medium tracking-tight">
                        {text}
                    </span>
                </div>
            </div>
        );
    }

    return (
        <div
            className="absolute z-20 transition-all duration-500 ease-out"
            style={{
                ...position,
                opacity: visible ? 1 : 0,
                transform: `${position.transform ?? ''} scale(${visible ? 1 : 0.90})`,
                filter: visible ? 'blur(0px)' : 'blur(6px)',
                pointerEvents: visible ? 'auto' : 'none',
            }}
        >
            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-neutral-900/70 border border-white/10 backdrop-blur-md shadow-xl w-max hover:border-[#F2AF1B]/30 transition-colors group">
                <Icon icon="solar:danger-triangle-linear" className="text-[#F2AF1B] shrink-0" width={18} />
                <span ref={textRef} className="text-sm text-neutral-200 font-medium whitespace-nowrap">
                    {text}
                </span>
            </div>
        </div>
    );
}

export function Bottlenecks() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [visiblePills, setVisiblePills] = useState<Set<number>>(new Set());

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const handleScroll = () => {
            const rect = section.getBoundingClientRect();
            const sectionHeight = rect.height;
            const viewportHeight = window.innerHeight;
            const scrolled = Math.max(0, -rect.top);
            const scrollable = Math.max(1, sectionHeight - viewportHeight);
            const progress = Math.min(1, scrolled / scrollable);

            setVisiblePills(prev => {
                const next = new Set(prev);
                let changed = false;
                problems.forEach((_, i) => {
                    const threshold = (i + 1) / (problems.length + 1);
                    const shouldBeVisible = progress >= threshold;
                    const isVisible = next.has(i);

                    if (shouldBeVisible && !isVisible) {
                        next.add(i);
                        changed = true;
                    } else if (!shouldBeVisible && isVisible) {
                        next.delete(i);
                        changed = true;
                    }
                });
                return changed ? next : prev;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative bg-[#030303] border-t border-white/5"
            style={{ height: '300vh' }}
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Background glow */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-[600px] h-[300px] bg-[#F2AF1B] opacity-[0.02] blur-[120px] rounded-full" />
                </div>

                {/* ── TABLET / DESKTOP LAYOUT (Original) ── */}
                <div className="hidden md:block absolute inset-0 w-full h-full">
                    {/* Centered Headline */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-6 select-none z-10">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] tracking-tight max-w-4xl mx-auto">
                            Eliminate the <span className="text-neutral-300">bottlenecks</span><br />
                            that hold you back.
                        </h2>
                    </div>

                    {/* Absolute Problem Pills */}
                    {problems.map((problem, i) => (
                        <ScramblePill 
                            key={`desktop-${i}`}
                            text={problem.text}
                            visible={visiblePills.has(i)}
                            position={problem.position}
                        />
                    ))}

                    {/* Original Scroll Indicator (Tablet/Desktop) */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none transition-all duration-500"
                        style={{ opacity: visiblePills.has(problems.length - 1) ? 0 : 1 }}
                    >
                        <div
                            className="relative w-24 h-24 md:w-28 md:h-28 rounded-full bg-[#111111] border border-white/10 flex items-center justify-center"
                            style={{ boxShadow: '0 0 40px rgba(0,0,0,1)' }}
                        >
                            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin-slow">
                                <defs>
                                    <path id="scrollPath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                                </defs>
                                <text className="fill-neutral-400 font-bold" fontSize="10" letterSpacing="2">
                                    <textPath href="#scrollPath" startOffset="0%"> SCROLL • DOWN • SCROLL • DOWN • </textPath>
                                </text>
                            </svg>
                            <div className="text-[#F2AF1B] z-10">
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── MOBILE LAYOUT (Sequential List) ── */}
                <div className="md:hidden flex flex-col h-full w-full items-center justify-start pt-24 px-6 relative z-30">
                    <div className="text-center mb-12 select-none">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-[1.1] tracking-tighter">
                            Eliminate the <span className="text-neutral-400">bottlenecks</span><br />
                            that hold you back.
                        </h2>
                    </div>

                    <div className="flex flex-col gap-4 w-full max-w-sm mx-auto">
                        {problems.map((problem, i) => (
                            <ScramblePill 
                                key={`mobile-${i}`}
                                text={problem.text}
                                visible={visiblePills.has(i)}
                                isMobile={true}
                            />
                        ))}
                    </div>

                    {/* Simple Scroll Indicator (Mobile) */}
                    <div 
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none transition-all duration-1000"
                        style={{ 
                            opacity: visiblePills.has(problems.length - 1) ? 0 : 0.5,
                        }}
                    >
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center animate-bounce">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-500">
                                <path d="m7 13 5 5 5-5M7 6l5 5 5-5" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
