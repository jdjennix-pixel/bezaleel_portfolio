'use client';

import { useState, useRef, useMemo } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowUpRight, Briefcase } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { urlForImage } from '@/sanity/lib/image';

interface WorkPreviewProps {
    projects: any[];
}

function ProjectCard({ project, index, total }: { project: any; index: number; total: number }) {
    const cardRef = useRef<HTMLDivElement>(null);

    // Cursor tracking
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const [isHovered, setIsHovered] = useState(false);

    // Smooth spring for the cursor-follow button
    const springConfig = { damping: 20, stiffness: 150, mass: 0.1 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    // Card stacking logic: Vertical offset increases per index
    // Sticky top position: base (6rem) + index-based offset (20px)
    const stickyTop = `calc(6rem + ${index * 24}px)`;

    return (
        <div
            className="w-full flex justify-center sticky mb-24"
            style={{ top: stickyTop }}
        >
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="w-full lg:max-h-[600px] aspect-[16/9] xl:aspect-[16/8] bg-[#0A0A0A] border border-white/10 rounded-[2.5rem] overflow-hidden flex flex-row shadow-2xl relative group"
            >
                {/* Left Content (50%) */}
                <div className="w-1/2 h-full flex flex-col p-8 xl:p-12 justify-between relative z-20 border-r border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent">
                    {/* Top Row: Title & Year */}
                    <div className="flex justify-between items-center w-full">
                        <span className="text-xl font-bold tracking-[0.2em] text-white/90 uppercase font-bebas">
                            {project.title}
                        </span>
                        <div className="flex items-center gap-2 text-neutral-500 font-medium tracking-widest text-[10px]">
                            <span className="font-bebas text-sm">/{project.year}</span>
                        </div>
                    </div>

                    {/* Middle Section: Headline */}
                    <div className="flex-1 flex flex-col justify-center">
                        <h2 className="text-2xl xl:text-4xl font-bold text-white leading-[1.1] tracking-tight">
                            {project.headline}
                        </h2>
                    </div>

                    {/* Bottom Row: Metrics Grid */}
                    <div className="grid grid-cols-3 gap-4 xl:gap-6 pt-10 border-t border-white/10">
                        {[project.metricsPoint1, project.metricsPoint2, project.metricsPoint3].map((metric, i) => (
                            <div key={i} className="flex flex-col gap-1.5">
                                <span className="text-2xl xl:text-4xl font-bold text-[#F2AF1B] tracking-tighter leading-none">
                                    {metric?.value || '-'}
                                </span>
                                <span className="text-[7px] xl:text-[9px] font-bold text-neutral-600 uppercase tracking-[0.1em] leading-tight">
                                    {metric?.label || ''}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Mockup (50%) */}
                <div className="w-1/2 h-full bg-[#080808] relative overflow-hidden">
                    <div className="absolute inset-0 w-full h-full bg-[#030303]">
                        <div className="p-8 w-full h-full flex items-center justify-center">
                            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl relative border border-white/5">
                                {project.heroMedia && (
                                    <img
                                        src={urlForImage(project.heroMedia).width(1200).quality(80).auto('format').url()}
                                        alt={project.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cursor-following Button (Reveal on Entry) */}
                <motion.div
                    style={{
                        left: x,
                        top: y,
                        x: '-50%',
                        y: '-50%'
                    }}
                    className="fixed lg:absolute z-[100] pointer-events-none"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                        opacity: isHovered ? 1 : 0,
                        scale: isHovered ? 1 : 0.5
                    }}
                >
                    <Link href={`/work/${project.slug}`} className="pointer-events-auto">
                        <div className="bg-[#F2AF1B] text-black px-6 py-2.5 rounded-full font-bold uppercase tracking-wider text-[10px] flex items-center gap-2 shadow-2xl border border-black/10">
                            Learn More <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                        </div>
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
}

export function WorkPreview({ projects }: WorkPreviewProps) {
    const latestProjects = useMemo(() => projects?.slice(0, 3) || [], [projects]);

    if (!latestProjects.length) return null;

    return (
        <section id="work" className="relative bg-transparent py-20 lg:py-32">
            {/* Common Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
                <AnimateOnScroll>
                    <div className="flex items-center w-full">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                            Featured <span className="text-[#F2AF1B]">Works</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-3 sm:mx-6" />
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                            <Briefcase width={20} height={20} />
                        </div>
                    </div>
                </AnimateOnScroll>
            </div>

            {/* DESKTOP VIEW (Stacking Cards) */}
            <div className="hidden lg:block">
                <div className="max-w-7xl mx-auto px-6 flex flex-col gap-[30vh]">
                    {latestProjects.map((project, index) => (
                        <ProjectCard
                            key={project._id || project.id}
                            project={project}
                            index={index}
                            total={latestProjects.length}
                        />
                    ))}

                    {/* Buffer to allow space at bottom */}
                    <div className="h-[5vh]" />
                </div>

                <div className="max-w-7xl mx-auto px-6 pt-12 flex justify-center">
                    <Link href="/work" className="btn-primary min-h-[64px] px-14 text-base sm:text-lg font-bold group shadow-[0_0_50px_-12px_rgba(242,175,27,0.3)]">
                        <span>Browse Full Portfolio</span>
                        <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                </div>
            </div>

            {/* MOBILE & TABLET VIEW (Scroll Reveal List) */}
            <div className="lg:hidden block px-4 sm:px-6 space-y-8 pb-24">
                {latestProjects.map((project) => (
                    <AnimateOnScroll key={project._id || project.id}>
                        <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-xl relative group">
                            {/* Project Image */}
                            <div className="aspect-[16/10] bg-[#080808] overflow-hidden relative">
                                {project.heroMedia && (
                                    <img
                                        src={urlForImage(project.heroMedia).width(1000).quality(80).auto('format').url()}
                                        alt={project.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                )}
                                <div className="absolute top-4 right-4 bg-[#F2AF1B] text-black px-3 py-1 rounded-full text-[10px] font-bold">
                                    /{project.year}
                                </div>
                            </div>

                            {/* Project Info */}
                            <div className="p-8 flex flex-col gap-6">
                                <div>
                                    <span className="text-[10px] font-bold text-[#F2AF1B] uppercase tracking-widest mb-1 block">
                                        {project.title}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white tracking-tight">{project.headline}</h3>
                                </div>

                                <div className="grid grid-cols-3 gap-2 py-6 border-y border-white/5">
                                    {[project.metricsPoint1, project.metricsPoint2, project.metricsPoint3].map((metric, i) => (
                                        <div key={i} className="flex flex-col gap-1">
                                            <span className="block text-lg font-bold text-[#F2AF1B] tracking-tighter leading-none">{metric?.value || '-'}</span>
                                            <span className="text-[7px] font-bold text-neutral-600 uppercase tracking-widest leading-tight">{metric?.label || ''}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link href={`/work/${project.slug}`} className="btn-gold w-full justify-between text-xs px-5 py-4 rounded-xl">
                                    <span className="font-bold">Read Case Study</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </AnimateOnScroll>
                ))}

                <AnimateOnScroll>
                    <div className="flex justify-center pt-8">
                        <Link href="/work" className="btn-primary min-h-[56px] px-10 text-sm font-bold group">
                            <span>Browse All Projects</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Link>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
}
