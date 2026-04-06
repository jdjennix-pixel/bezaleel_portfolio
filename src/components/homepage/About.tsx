'use client';

import Link from 'next/link';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { WordReveal } from './Shared';

const wordAnimPhrase = [
    { word: "Let's", color: 'text-white' },
    { word: 'make', color: 'text-white' },
    { word: 'something', color: 'text-[#F2AF1B]' },
    { word: 'great', color: 'text-[#F2AF1B]' },
    { word: '?', color: 'text-[#F2AF1B]' },
];

export function About() {
    return (
        <section id="about" className="py-16 sm:py-24 text-white relative border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <AnimateOnScroll>
                    <div className="flex items-center w-full mb-10 sm:mb-16">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                            About <span className="text-[#F2AF1B] not-italic">Us</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-3 sm:mx-6" />
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500 hover:text-white hover:border-white/30 transition-colors cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M7 17L17 7" /><path d="M7 7h10v10" />
                            </svg>
                        </div>
                    </div>
                </AnimateOnScroll>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-24">
                    <AnimateOnScroll className="lg:col-span-4 flex flex-col justify-start" delay={100}>
                        <p className="text-neutral-400 text-sm leading-relaxed">
                            We are not just a dev shop. We are your <strong>technical co-founder on demand</strong>.
                            We bridge the gap between abstract business strategy and rigorous technical execution,
                            ensuring every line of code adds to your bottom line.
                        </p>
                    </AnimateOnScroll>
                    <div className="lg:col-span-8 flex flex-col justify-center">
                        <AnimateOnScroll>
                            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-[1.3] font-normal tracking-wide group">
                                {wordAnimPhrase.map((item, i) => (
                                    <WordReveal key={i} word={item.word} color={item.color} delay={i * 75} />
                                ))}
                            </h3>
                        </AnimateOnScroll>
                        <AnimateOnScroll className="mt-8 sm:mt-12 flex flex-wrap items-center gap-3 sm:gap-6" delay={300}>
                            <Link href="/about" className="btn-gold">
                                <span>Our Approach</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                </svg>
                            </Link>
                            <Link href="/about" className="btn-primary group">
                                <span>Meet the Team</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </Link>
                        </AnimateOnScroll>
                    </div>
                </div>
            </div>
        </section>
    );
}
