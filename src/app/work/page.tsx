import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import ChatbotWidget from '@/components/ChatbotWidget';
import Link from 'next/link';
import { CallToAction } from '@/components/homepage/CallToAction';
import { client } from '@/sanity/lib/client';
import { projectsQuery } from '@/sanity/lib/queries';
import { urlForImage } from '@/sanity/lib/image';
import { Briefcase } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Case Studies & Results | Bezaleel Creation',
    description:
        'See how Bezaleel automates engaged, scales operations, and modernizes legacy systems. Real results: 100+ hours saved per week, 300% ROI.',
};

export default async function WorkPage() {
    const projects = await client.fetch(projectsQuery, {}, { next: { tags: ['projects'] } });

    return (
        <>
            <Navbar />

            {/* ── HERO ───────────────────────────────────────────────────── */}
            <header className="relative pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto border-t border-white/[0.05] pt-12 relative z-10 w-full">
                    {/* Unified Header */}
                    <AnimateOnScroll>
                        <div className="flex items-center w-full mb-12">
                            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                Our <span className="text-[#F2AF1B]">Work</span>
                            </h2>
                            <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-6" />
                            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                <Briefcase width={20} height={20} />
                            </div>
                        </div>
                    </AnimateOnScroll>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        <AnimateOnScroll>
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-none">
                                Latest works
                            </h1>
                        </AnimateOnScroll>
                        <div className="lg:pt-2">
                            <p className="text-base md:text-lg text-neutral-400 max-w-lg font-normal leading-relaxed">
                                Real stories behind our work, showing how we solve problems, create impact,
                                and help ideas find their place in the world.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* ── CASE STUDIES ─────────────────────────────────────────────────── */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 space-y-12">
                    {projects.map((project: any, index: number) => {
                        const isImageLeft = index % 2 !== 0;
                        const metrics = project.caseStudy?.metrics || [];

                        return (
                            <AnimateOnScroll key={project._id}>
                                <article className="grid grid-cols-1 lg:grid-cols-2 bg-[#0A0A0B] rounded-3xl overflow-hidden group border border-white/[0.05]">
                                    {/* ── Content Area ── */}
                                    <div className={`p-10 lg:p-14 flex flex-col justify-between min-h-[450px] ${isImageLeft ? 'lg:order-last' : ''}`}>
                                        {/* Top Header info */}
                                        <div className="flex justify-between items-start">
                                            <div className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                                                {project.id}
                                            </div>
                                            <div className="text-xs font-medium text-neutral-500">
                                                /{project.year}
                                            </div>
                                        </div>

                                        {/* Main Title */}
                                        <div className="flex-1 flex flex-col justify-center py-12">
                                            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                                                {project.headline}
                                            </h2>
                                        </div>

                                        {/* Divider */}
                                        <div className="w-full h-px bg-white/10 mb-8" />

                                        {/* Metrics Grid */}
                                        <div className="grid grid-cols-3 gap-4">
                                            {(metrics.length > 0 ? metrics : [
                                                { label: 'DELIVERY', value: project.timeline },
                                                { label: 'SERVICES', value: String(project.services?.length || 0) },
                                                { label: 'STATUS', value: 'LIVE' }
                                            ]).slice(0, 3).map((m: any) => (
                                                <div key={m.label} className="space-y-2">
                                                    <div className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                                                        {m.value}
                                                    </div>
                                                    <div className="text-[10px] md:text-[11px] font-bold text-neutral-500 uppercase tracking-widest leading-none">
                                                        {m.label}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-12">
                                            <Link
                                                href={`/work/${project.slug}`}
                                                className="btn-primary text-[11px] tracking-[0.15em] uppercase px-8 py-4"
                                            >
                                                View Case Study
                                                <svg
                                                    width="14"
                                                    height="14"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <line x1="7" y1="17" x2="17" y2="7"></line>
                                                    <polyline points="7 7 17 7 17 17"></polyline>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* ── Image Area ── */}
                                    <div className={`relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#0A0A0B] ${isImageLeft ? 'lg:order-first' : ''}`}>
                                        <div
                                            className="absolute inset-0 bg-neutral-900/50"
                                            style={{
                                                clipPath: isImageLeft
                                                    ? 'polygon(0 0, 100% 0, 100% 100%, 15% 100%, 0 85%)'
                                                    : 'polygon(0 0, 85% 0, 100% 15%, 100% 100%, 0 100%)',
                                                backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(242, 175, 27, 0.05) 0%, transparent 70%)'
                                            }}
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center p-8 lg:p-12">
                                            <div className="relative w-full h-full transform transition-transform duration-700 group-hover:scale-105">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                {(project.heroMedia) && (
                                                    <img
                                                        src={urlForImage(project.heroMedia).url()}
                                                        alt={project.title}
                                                        className="w-full h-full object-cover filter drop-shadow-2xl brightness-90 group-hover:brightness-100 transition-all"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            </AnimateOnScroll>
                        );
                    })}
                </div>
            </section>

            {/* ── CTA ──────────────────────────────────────────────────────────── */}
            <CallToAction />

            <Footer />
            <ChatbotWidget />
        </>
    );
}
