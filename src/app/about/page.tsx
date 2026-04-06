import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import ChatbotWidget from '@/components/ChatbotWidget';
import Image from 'next/image';
import { CallToAction, Team } from '@/components/homepage';
import { Eye, CheckCircle, Info } from 'lucide-react';
import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { teamMembersQuery } from '@/sanity/lib/queries';

export const metadata: Metadata = {
    title: 'About Bezaleel Creation | Your Technical Co-Founders & AI Partners',
    description:
        'Bezaleel is more than an agency. We serve as your on-demand technical co-founders, merging human creativity with autonomous AI systems to scale enterprise operations.',
};

export default async function AboutPage() {
    const teamMembers = await client.fetch(teamMembersQuery, {}, { next: { tags: ['team'] } });

    return (
        <div className="min-h-screen bg-transparent">
            <Navbar />

            {/* ── HERO: The humans behind Bezaleel ───────────────────────────── */}
            <section className="pt-32 lg:pt-48 pb-16 md:pb-24 px-6 relative">
                <div className="max-w-7xl mx-auto border-t border-white/[0.05] pt-12 relative z-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                        {/* Left Column: Heading, Sub-block, and Paragraph */}
                        <div className="space-y-8 md:space-y-12">
                            <div className="flex flex-col gap-8 md:gap-12">
                                {/* Unified Header */}
                                <AnimateOnScroll>
                                    <div className="flex items-center w-full">
                                        <h2 className="text-2xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                            About <span className="text-[#F2AF1B]">Us</span>
                                        </h2>
                                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-4 md:mx-6" />
                                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                            <Info width={18} height={18} />
                                        </div>
                                    </div>
                                </AnimateOnScroll>

                                <AnimateOnScroll>
                                    <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[5.5rem] font-bold tracking-tighter text-white leading-[0.95]">
                                        The humans<br />
                                        behind Bezaleel
                                    </h1>
                                </AnimateOnScroll>
                            </div>

                            <AnimateOnScroll delay={200}>
                                <div className="pt-6 border-t border-white/5">
                                    <p className="text-base md:text-xl text-neutral-400 font-light leading-relaxed max-w-xl">
                                        With years of experience building scalable systems for enterprise companies, we see what others don&apos;t.
                                        We replace manual chaos with intelligent systems, allowing your team to do the work that truly matters.
                                    </p>
                                </div>
                            </AnimateOnScroll>
                        </div>

                        {/* Right Column: Large Image */}
                        <AnimateOnScroll className="h-full" delay={300}>
                            <div className="relative w-full aspect-square lg:aspect-[4/5] bg-neutral-900 rounded-3xl overflow-hidden transition-all duration-700">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
                                    alt="Bezaleel Team Collaborative Work"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-transparent" />
                            </div>
                        </AnimateOnScroll>
                    </div>
                </div>
            </section>

            {/* ── ROOTED IN WISDOM (Mission & Full-width image) ──────────────── */}
            <section className="pt-24 md:pt-32 pb-0 bg-transparent">
                <div className="max-w-7xl mx-auto border-t border-white/[0.05] pt-12 px-6 mb-12 md:mb-16 relative z-10 w-full">
                    {/* Unified Header */}
                    <AnimateOnScroll>
                        <div className="flex items-center w-full mb-8 md:mb-12">
                            <h2 className="text-2xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                Our <span className="text-[#F2AF1B]">Vision</span>
                            </h2>
                            <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-4 md:mx-6" />
                            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                <Eye width={18} height={18} />
                            </div>
                        </div>
                    </AnimateOnScroll>

                    {/* Split text content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-start">
                        <AnimateOnScroll>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                                Rooted in wisdom,<br className="hidden sm:block" />
                                driven by innovation
                            </h2>
                        </AnimateOnScroll>

                        <AnimateOnScroll delay={100} className="lg:pt-2">
                            <p className="text-sm md:text-lg text-neutral-400 font-normal leading-relaxed max-w-xl">
                                Bezaleel delivers business-centric AI solutions. We don&apos;t just chase the newest frameworks;
                                we rely on bulletproof architectures—creating highly reliable autonomous agents and enterprise software
                                that scale as seamlessly as your ambition.
                            </p>
                        </AnimateOnScroll>
                    </div>
                </div>

                {/* Massive Showcase Image — Optimized height for mobile */}
                <AnimateOnScroll delay={200} className="w-full relative h-[40vh] md:h-[50vh] min-h-[300px] lg:h-[70vh] bg-neutral-900 overflow-hidden">
                    {/* Striped glitch/split aesthetic via CSS or overlapping divs could go here, but a clean cinematic image works best */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000"
                        alt="Innovative workspace"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-transparent" />
                </AnimateOnScroll>
            </section>

            {/* ── WHY US ──────────────────────────────────────────────────────── */}
            <section className="py-20 md:py-32 px-6">
                <div className="max-w-7xl mx-auto border-t border-white/[0.05] pt-12">
                    {/* Unified Header */}
                    <AnimateOnScroll>
                        <div className="flex items-center w-full mb-12 md:mb-16">
                            <h2 className="text-2xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                Why <span className="text-[#F2AF1B]">Us?</span>
                            </h2>
                            <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-4 md:mx-6" />
                            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                <CheckCircle width={18} height={18} />
                            </div>
                        </div>
                    </AnimateOnScroll>

                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
                        {/* Left — Big Title */}
                        <AnimateOnScroll className="w-full lg:w-2/5 shrink-0">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-[0.9] max-w-2xl">
                                We know what it takes to stand apart
                            </h2>
                        </AnimateOnScroll>

                        {/* Right — 3 Reason Rows */}
                        <div className="w-full lg:w-3/5 flex flex-col">
                            {[
                                { icon: '⚡', number: '01', title: 'Impressive results, without the drag.' },
                                { icon: '🔑', number: '02', title: 'Design driven by strategy, not just good looks.' },
                                { icon: '📷', number: '03', title: 'Lead with bold ideas, never settling for average.' },
                            ].map((item, i) => (
                                <AnimateOnScroll key={item.number} delay={i * 100}>
                                    <div className={`flex items-center gap-5 md:gap-8 py-8 md:py-10 ${i < 2 ? 'border-b border-white/10' : ''} ${i === 0 ? 'border-t lg:border-t-0 border-white/10' : ''}`}>
                                        {/* Icon */}
                                        <span className="text-4xl md:text-6xl w-16 md:w-24 shrink-0 text-center" role="img" aria-label={item.title}>
                                            {item.icon}
                                        </span>
                                        {/* Content Wrapper */}
                                        <div className="flex flex-col gap-1">
                                            {/* Number */}
                                            <span className="text-[10px] md:text-xs font-bold text-neutral-500 tracking-widest">
                                                ({item.number})
                                            </span>
                                            {/* Title */}
                                            <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-black uppercase tracking-tight text-white leading-tight">
                                                {item.title}
                                            </h3>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Meet Our Team */}
            <Team members={teamMembers} />

            {/* ── CALL TO ACTION ──────────────────────────────────────────────── */}
            {/* The reference image shows "Join our team", but User requested to replace it with Powerful CTA */}
            {/* Hidden on mobile, visible from tablet up */}
            <div className="hidden md:block">
                <CallToAction />
            </div>

            <Footer />
            <ChatbotWidget />
        </div>
    );
}
