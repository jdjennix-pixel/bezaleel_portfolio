import { notFound } from 'next/navigation';
import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { projectBySlugQuery, projectsQuery } from '@/sanity/lib/queries';
import { urlForImage } from '@/sanity/lib/image';
import { ArrowLeft, ArrowUpRight, Search, FileText, Award, Grid, Eye, CheckCircle, Info, Target, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Contact } from '@/components/homepage';
import { ImageReveal, FadeIn } from '@/components/ScrollReveal';
import { StartAProjectBanner } from '@/components/shared';
import { ShowcaseMarquee } from '@/components/work/ShowcaseMarquee';

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = await client.fetch(projectBySlugQuery, { slug }, { next: { tags: ['projects'] } });

    if (!project) {
        notFound();
    }

    // Prepare More Projects
    const allProjects = await client.fetch(projectsQuery, {}, { next: { tags: ['projects'] } });
    const moreProjects = allProjects.filter((p: any) => p.slug !== slug).slice(0, 2);

    const processStages = [
        { title: "01. Research", icon: Search, data: project.stage1 },
        { title: "02. Strategy", icon: Target, data: project.stage2 },
        { title: "03. Design", icon: Zap, data: project.stage3 },
    ];

    const metricsPoints = [
        project.metricsPoint1,
        project.metricsPoint2,
        project.metricsPoint3,
    ].filter(Boolean);

    return (
        <main className="min-h-screen bg-[#030303] text-white selection:bg-[#F2AF1B]/30 font-sans">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6">
                {/* 1. Hero Header Section */}
                <header className="pt-32 pb-12 flex flex-col lg:flex-row justify-between items-start gap-12">
                    <FadeIn className="flex-1" delay={0}>
                        <div className="flex items-center w-full mb-12">
                            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                Case <span className="text-[#F2AF1B]">Study</span>
                            </h2>
                            <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-6" />
                            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                <Search width={20} height={20} />
                            </div>
                        </div>

                        <div className="flex flex-col mb-6 text-left">
                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-[clamp(5rem,10vw,9rem)] font-black uppercase tracking-tighter leading-[0.9] text-white">
                                {project.title}
                            </h1>
                        </div>
                        <p className="text-lg md:text-xl text-neutral-400 font-medium max-w-2xl leading-relaxed">
                            {project.headline}
                        </p>
                    </FadeIn>

                    <FadeIn className="w-full lg:w-[400px] flex flex-col gap-6 lg:pt-8" delay={0.15}>
                        <div className="flex flex-col border-t border-white/10">
                            <div className="py-4 border-b border-white/10 flex justify-between items-baseline group/meta transition-colors hover:bg-white/[0.02] px-2 gap-8">
                                <span className="text-lg md:text-xl font-serif italic text-neutral-400 leading-none">Year</span>
                                <span className="text-lg md:text-xl font-bold tracking-tight text-white leading-none whitespace-nowrap">{project.year}</span>
                            </div>
                            <div className="py-4 border-b border-white/10 flex justify-between items-baseline group/meta transition-colors hover:bg-white/[0.02] px-2 gap-8">
                                <span className="text-lg md:text-xl font-serif italic text-neutral-400 leading-none">Timeline</span>
                                <span className="text-lg md:text-xl font-bold tracking-tight text-white leading-none whitespace-nowrap">{project.timeline} Weeks</span>
                            </div>
                            <div className="py-6 border-b border-white/10 flex justify-between items-baseline group/meta transition-colors hover:bg-white/[0.02] px-2 gap-8">
                                <span className="text-lg md:text-xl font-serif italic text-neutral-400 leading-none">Services</span>
                                <div className="flex flex-wrap gap-2 justify-end max-w-[280px]">
                                    {project.services?.map((service: string) => (
                                        <span key={service} className="px-4 py-1.5 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/5 text-neutral-200">
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            {project.websiteUrl && (
                                <Link
                                    href={project.websiteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-6 flex justify-between items-center group text-[#F2AF1B] hover:text-white transition-all duration-300 px-2"
                                >
                                    <span className="text-lg font-bold uppercase tracking-[0.1em]">Live Website</span>
                                    <ArrowUpRight className="w-6 h-6 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </Link>
                            )}
                        </div>
                    </FadeIn>
                </header>
            </div>

            {/* 2. Full-Width Hero Media */}
            <section className="w-full relative h-[50vh] sm:h-[60vh] lg:h-[90vh] bg-[#030303] overflow-hidden mb-20 md:mb-32 lg:mb-40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.15)_0%,_transparent_70%)] opacity-80 z-0" />
                <div className="relative w-full h-full z-10">
                    <ImageReveal className="w-full h-full flex items-center justify-center group">
                        {project.heroVideoUrl ? (
                            // GIF and SVG files must use <img>, not <video>
                            project.heroVideoMimeType === 'video/mp4' ? (
                                <video
                                    src={project.heroVideoUrl}
                                    className="absolute inset-0 w-full h-full object-cover"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                />
                            ) : (
                                // GIF / SVG
                                <img
                                    src={project.heroVideoUrl}
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            )
                        ) : project.heroMedia ? (
                            <img
                                src={urlForImage(project.heroMedia).width(1600).url()}
                                alt={project.title}
                                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-[1.02] transition-transform duration-1000 ease-out"
                            />
                        ) : null}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-blue-500/20 blur-[100px] rounded-full z-0" />
                    </ImageReveal>
                </div>
            </section>

            <div className="">
                {/* 3. Overview Section */}
                <section className="max-w-7xl mx-auto px-6 mb-20 md:mb-32 lg:mb-40 text-left text-neutral-400 leading-relaxed font-normal">
                    <FadeIn delay={0}>
                        <div className="flex items-center w-full mb-12">
                            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                Project <span className="text-[#F2AF1B]">Overview</span>
                            </h2>
                            <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-6" />
                            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                <FileText width={20} height={20} />
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <p className="text-sm md:text-base text-neutral-400 leading-relaxed font-normal max-w-4xl">
                            {project.overview}
                        </p>
                    </FadeIn>
                </section>

                {/* Design Process Section */}
                <section className="max-w-7xl mx-auto px-6 mb-20 md:mb-32 lg:mb-40 overflow-hidden">
                    <FadeIn delay={0}>
                        <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white/5 text-center mb-12 select-none pointer-events-none font-bebas">
                            Design <span className="text-[#F2AF1B]">Process</span>
                        </h2>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                        {processStages.map((stage, idx) => {
                            const Icon = stage.icon;

                            return (
                                <FadeIn key={idx} delay={idx * 0.15}>
                                    <div className="group relative bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 sm:p-8 h-full transition-all duration-500 hover:border-white/20 hover:-translate-y-1">
                                        <div className="flex justify-between items-start mb-12 relative z-10">
                                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:text-[#F2AF1B] group-hover:border-[#F2AF1B]/40 transition-colors duration-500">
                                                <Icon size={20} />
                                            </div>
                                            <span className="text-xs font-bold tracking-widest text-neutral-500 uppercase group-hover:text-neutral-300 transition-colors">
                                                {stage.data?.hours}
                                            </span>
                                        </div>

                                        <h3 className="text-3xl font-bold text-white mb-6 tracking-tight relative z-10">
                                            {stage.title}
                                        </h3>

                                        <div className="flex flex-wrap gap-2 relative z-10 mt-auto">
                                            {stage.data?.tags?.map((tag: string, tIdx: number) => (
                                                <span
                                                    key={tIdx}
                                                    className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-widest text-neutral-400 group-hover:text-neutral-200 group-hover:border-white/20 transition-all"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </FadeIn>
                            );
                        })}
                    </div>
                </section>

                {/* 4. 50/50 Brand Image Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mb-20 md:mb-32 lg:mb-40 w-full overflow-hidden px-4 md:px-6">
                    <ImageReveal className="aspect-[3/2] md:aspect-[3/2] lg:aspect-[3/2] bg-[#0d0d0d] rounded-2xl border border-white/5 group relative overflow-hidden">
                        {project.gridImage1 ? (
                            <img
                                src={urlForImage(project.gridImage1).width(900).url()}
                                alt="Brand Visualization 1"
                                className="absolute inset-0 w-full h-full object-contain group-hover:scale-110 transition-transform duration-1000"
                            />
                        ) : null}
                    </ImageReveal>
                    <ImageReveal className="aspect-[3/2] md:aspect-[3/2] lg:aspect-[3/2] bg-[#0d0d0d] rounded-2xl border border-white/5 group relative overflow-hidden" delay={0.15}>
                        {project.gridImage2 ? (
                            <img
                                src={urlForImage(project.gridImage2).width(900).url()}
                                alt="Brand Visualization 2"
                                className="absolute inset-0 w-full h-full object-contain group-hover:scale-110 transition-transform duration-1000"
                            />
                        ) : null}
                    </ImageReveal>
                </section>

                <div className="max-w-7xl mx-auto px-6">
                    {/* 5. Challenges Section */}
                    <section className="mb-20 md:mb-32 lg:mb-40 pt-16 md:pt-20 border-t border-white/10">
                        <FadeIn delay={0}>
                            <div className="flex items-center w-full mb-12">
                                <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                    The <span className="text-[#F2AF1B]">Challenges</span>
                                </h2>
                                <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-6" />
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                    <Info width={20} height={20} />
                                </div>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.15}>
                            <p className="text-sm md:text-base text-neutral-400 leading-relaxed font-normal max-w-4xl">
                                {project.challenges}
                            </p>
                        </FadeIn>
                    </section>

                    {/* 6. Results Section */}
                    <section className="mb-20 md:mb-32 lg:mb-40 overflow-visible">
                        <div className="flex flex-col md:flex-row items-stretch gap-0 min-h-[420px]">
                            {/* Left Content */}
                            <FadeIn className="w-full md:w-1/2 flex flex-col justify-center md:pr-12 pb-8 md:pb-4" delay={0}>
                                <div className="flex items-center w-full mb-8">
                                    <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight shrink-0">
                                        The <span className="text-[#F2AF1B]">Impact</span>
                                    </h2>
                                    <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-6" />
                                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                        <Award width={20} height={20} />
                                    </div>
                                </div>
                                <p className="text-base md:text-lg text-neutral-400 leading-relaxed font-normal max-w-xl">
                                    {project.impact}
                                </p>
                            </FadeIn>

                            {/* Right Image */}
                            <div className="w-full md:w-1/2 flex items-center justify-center py-16">
                                <ImageReveal className="w-full max-w-lg rounded-[1.5rem] shadow-2xl" delay={0.2}>
                                    {project.image && (
                                        <img
                                            src={urlForImage(project.image).url()}
                                            alt="Result Highlight"
                                            className="w-full h-auto object-contain rounded-2xl"
                                        />
                                    )}
                                </ImageReveal>
                            </div>
                        </div>
                    </section>

                    {/* 7. Metrics Section */}
                    <section className="mb-20 md:mb-32 lg:mb-40">
                        <div className="flex flex-col md:flex-row items-stretch gap-8 md:gap-16">
                            {/* Left Image */}
                            <ImageReveal className="w-full md:w-1/2 rounded-[2rem] bg-[#0d0d0d] border border-white/5 min-h-[360px]" delay={0}>
                                {project.metricsImage ? (
                                    <img
                                        src={urlForImage(project.metricsImage).url()}
                                        alt="Metrics Visual"
                                        className="w-full h-full object-cover object-center rounded-[2rem]"
                                    />
                                ) : project.image ? (
                                    <img
                                        src={urlForImage(project.image).url()}
                                        alt="Main visual"
                                        className="w-full h-full object-cover object-center rounded-[2rem]"
                                    />
                                ) : null}
                            </ImageReveal>

                            {/* Right List */}
                            <div className="w-full md:w-1/2 flex flex-col justify-center">
                                {metricsPoints.map((metric: any, i: number) => (
                                    <FadeIn key={i} delay={i * 0.12} className="w-full">
                                        <div
                                            className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 py-8 md:py-10 ${i < metricsPoints.length - 1 ? 'border-b border-white/10' : ''} ${i === 0 ? 'border-t border-white/10' : ''}`}
                                        >
                                            <span className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter text-white leading-none whitespace-nowrap shrink-0 uppercase">
                                                {metric?.value}
                                            </span>
                                            <span className="text-sm md:text-base text-neutral-400 leading-snug">
                                                {metric?.label}.
                                            </span>
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                {/* 8. Showcase Section (Marquee) */}
                {project.responsiveScreens && project.responsiveScreens.length > 0 && (
                    <ShowcaseMarquee screens={project.responsiveScreens} title="Digital Experience" />
                )}

                <div className="max-w-7xl mx-auto px-6">
                    {/* More Projects */}
                    <div className="pt-24 pb-12">
                        <FadeIn delay={0}>
                            <div className="flex items-center w-full mb-12">
                                <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                                    More <span className="text-[#F2AF1B]">Projects</span>
                                </h2>
                                <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-6" />
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                    <Grid width={20} height={20} />
                                </div>
                            </div>
                        </FadeIn>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {moreProjects.map((nextP: any, i: number) => (
                                <FadeIn key={nextP._id} delay={i * 0.1}>
                                    <Link href={`/work/${nextP.slug}`} className="group block">
                                        <div className="relative flex flex-col overflow-hidden bg-[#0d0d0d] border border-white/10 rounded-[1.5rem] min-h-[320px] md:min-h-[420px]">
                                            <div className="absolute inset-0 bg-neutral-600/20 -translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out z-10 pointer-events-none rounded-[1.5rem]" />
                                            <div className="p-6 md:p-8 pb-6">
                                                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-[0.2em] mb-3">
                                                    {nextP.company}
                                                </p>
                                                <h3 className="text-xl md:text-2xl font-bold text-white leading-snug tracking-tight max-w-xs uppercase">
                                                    {nextP.title}
                                                </h3>
                                            </div>
                                            <div className="relative flex-1 overflow-hidden">
                                                {(nextP.heroMedia) && (
                                                    <img
                                                        src={urlForImage(nextP.heroMedia).url()}
                                                        alt={nextP.title}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 relative z-[1]"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    </Link>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                    <StartAProjectBanner />
                </div>
            </div>
            <Contact />
            <Footer />
        </main>
    );
}
