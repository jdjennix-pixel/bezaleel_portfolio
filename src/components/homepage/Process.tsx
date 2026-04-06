'use client';

import AnimateOnScroll from '@/components/AnimateOnScroll';

export function Process() {
    return (
        <section id="process" className="py-24 bg-[#030303] border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <AnimateOnScroll>
                    <div className="flex items-center w-full mb-12">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                Our <span className="text-[#F2AF1B]">Process</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-6" />
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500 hover:text-white hover:border-white/30 transition-colors cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="16" height="16" x="4" y="4" rx="2" />
                                <rect width="6" height="6" x="9" y="9" rx="1" />
                                <path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 15h2" /><path d="M2 9h2" />
                                <path d="M20 15h2" /><path d="M20 9h2" /><path d="M9 2v2" /><path d="M9 20v2" />
                            </svg>
                        </div>
                    </div>
                </AnimateOnScroll>
                <AnimateOnScroll className="mb-16 max-w-2xl">
                    <p className="text-neutral-500 text-sm leading-relaxed">
                        We don&apos;t just write code. We deconstruct your business model and reconstruct it with autonomous engines.
                    </p>
                </AnimateOnScroll>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { num: '01', title: 'Audit', desc: 'We identify the bottlenecks where manual processes are killing your margins and slowing growth.' },
                        { num: '02', title: 'Architecture', desc: 'Designing the self-driving engine. We select the right models and stack for your specific needs.' },
                        { num: '03', title: 'Execution', desc: 'Rapid deployment of functional AI modules. We build fast, test often, and ship continuously.' },
                        { num: '04', title: 'Optimization', desc: 'Systems that get smarter with every data point. We refine the feedback loops to maximize ROI.' },
                    ].map((step, i) => (
                        <AnimateOnScroll key={step.num} delay={(i + 1) * 100}>
                            <div className="group flex flex-col items-start gap-4 p-6 rounded-2xl border border-transparent hover:border-white/5 hover:bg-neutral-900/30 transition-all duration-300">
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-sm text-neutral-400 font-medium group-hover:border-[#F2AF1B] group-hover:text-[#F2AF1B] group-hover:scale-110 transition-all duration-300">
                                    {step.num}
                                </div>
                                <h3 className="text-lg font-semibold text-white group-hover:translate-x-1 transition-transform duration-300">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-neutral-500 leading-relaxed group-hover:text-neutral-400 transition-colors duration-300">
                                    {step.desc}
                                </p>
                            </div>
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
}
