'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import AnimateOnScroll from '@/components/AnimateOnScroll';

export function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!heroRef.current) return;
        const children = [...Array.from(heroRef.current.children)];
        if (rightRef.current) children.push(rightRef.current);
        gsap.set(children, { opacity: 0, y: 36, filter: 'blur(6px)' });

        const onDone = () => {
            gsap.to(children, {
                opacity: 1, y: 0, filter: 'blur(0px)',
                duration: 0.75, stagger: 0.1, ease: 'power3.out', delay: 0.3,
            });
        };

        window.addEventListener('bezaleel:loadingDone', onDone);
        return () => window.removeEventListener('bezaleel:loadingDone', onDone);
    }, []);

    return (
        <section className="min-h-screen flex overflow-hidden pt-20 sm:pt-24 pb-8 sm:pb-12 relative items-center">
            {/* Background */}
            <div className="absolute inset-0 perspective-grid -z-20" />
            <div className="absolute top-0 right-0 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-[#D4AF37] opacity-[0.03] blur-[140px] rounded-full -z-10 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-7xl mx-auto px-4 sm:px-6 items-center relative z-10">

                {/* LEFT: High-Conversion Copy */}
                <div ref={heroRef} className="lg:col-span-6 flex flex-col justify-center z-10">

                    {/* Pattern Interrupt — Social Proof Anchor */}
                    <div className="inline-flex items-center gap-2 mb-5 self-start">
                        <span className="flex h-2 w-2 rounded-full bg-[#F2AF1B] animate-pulse" />
                        <span className="text-xs font-medium text-neutral-400 tracking-wide uppercase">
                            Trusted by 40+ founders & growing teams
                        </span>
                    </div>

                    {/*
                        HEADLINE: Uses "Gain + Pain Removal" framing (Loss Aversion).
                        Specificity builds trust. "While You Sleep" triggers FOMO.
                    */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-white leading-[1.08] mb-5">
                        Your Business Should<br />
                        <span className="text-[#F2AF1B]">Make Money</span>{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">
                            While You Sleep
                        </span>
                    </h1>

                    {/*
                        SUBHEADLINE: Problem → Agitation → Solution (PAS framework).
                        Specific outcome language ("replace manual hours") > vague claims.
                    */}
                    <p className="text-base text-neutral-400 font-light leading-relaxed max-w-md mb-3">
                        Every hour you spend on repetitive tasks is profit you're leaving on the table.
                        We build <strong className="text-white font-medium">AI-powered business systems</strong> that
                        replace manual hours, close leads automatically, and scale without hiring.
                    </p>

                    {/* Micro social proof — specificity = credibility */}
                    <p className="text-sm text-neutral-500 mb-8">
                        Average client saves <span className="text-[#F2AF1B] font-semibold">32 hours/week</span> in the first 60 days.
                    </p>

                    {/*
                        CTAs: Primary = high-intent, action-oriented ("Get My Free Audit").
                        Secondary = low-commitment, curiosity-driven ("See How It Works").
                        Loss aversion on primary: "Free" removes purchase anxiety.
                    */}
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                        <Link href="/contact" className="btn-gold h-[52px] sm:h-[56px] px-6 sm:px-8 text-sm sm:text-base font-bold">
                            <span>Get My Free Audit</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                            </svg>
                        </Link>

                        <Link href="/work" className="btn-primary h-[52px] sm:h-[56px] group text-sm sm:text-base">
                            <span>See How It Works</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </Link>
                    </div>

                    {/* Trust signals — reduces friction / buyer hesitancy */}
                    <div className="flex items-center gap-6 mt-6 flex-wrap">
                        {[
                            { icon: '✓', text: 'No lock-in contracts' },
                            { icon: '✓', text: 'Results in 30 days' },
                            { icon: '✓', text: 'ROI-focused delivery' },
                        ].map((item) => (
                            <span key={item.text} className="flex items-center gap-1.5 text-xs text-neutral-500">
                                <span className="text-[#F2AF1B] font-bold">{item.icon}</span>
                                {item.text}
                            </span>
                        ))}
                    </div>
                </div>

                {/* RIGHT: 3D Robot — original layout */}
                <div ref={rightRef} className="hidden lg:flex lg:col-span-6 relative h-[550px] items-center justify-center z-0 w-full">
                    <div className="absolute inset-0 border border-white/5 rounded-3xl bg-black/20 backdrop-blur-sm overflow-hidden group">
                        <div className="overflow-hidden w-full h-full relative">
                            <iframe
                                loading="lazy"
                                src="https://my.spline.design/nexbotrobotcharacterconcept-f9fb70f64f78f621dac9e33520a8dd0c/"
                                frameBorder="0"
                                style={{ width: '100%', height: '100%' }}
                                className="absolute top-0 left-0 pointer-events-auto scale-110 sm:scale-125 translate-x-4 sm:translate-x-12 translate-y-4 sm:translate-y-12"
                                title="Hero 3D Model"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent z-20 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
