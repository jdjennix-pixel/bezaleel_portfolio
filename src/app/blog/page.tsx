import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import BlogCard from '@/components/blog/BlogCard';
import { BookOpen } from 'lucide-react';
import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { blogsQuery } from '@/sanity/lib/queries';

export const metadata: Metadata = {
    title: 'Insights & Updates | Bezaleel Creation',
    description: 'Read the latest thoughts on AI automation, custom agents, machine learning, and business scale strategies.',
};

export default async function BlogListPage() {
    const blogs = await client.fetch(blogsQuery, {}, { next: { tags: ['blogs'] } });

    return (
        <>
            <Navbar />

            {/* ── HERO ───────────────────────────────────────────────────── */}
            <header className="relative pt-24 md:pt-32 pb-16 md:pb-24 px-4 md:px-6 bg-[#030303]">
                <div className="max-w-7xl mx-auto border-t border-white/[0.05] pt-12 relative z-10 w-full">
                    {/* Unified Header */}
                    <AnimateOnScroll>
                        <div className="flex items-center w-full mb-8 md:mb-12">
                            <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold text-white tracking-tight shrink-0">
                                Our <span className="text-[#F2AF1B]">Insights</span>
                            </h2>
                            <div className="h-[1px] bg-gradient-to-r from-white/10 via-white/5 to-transparent flex-grow mx-4 md:mx-6" />
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                <BookOpen width={16} height={16} className="md:w-5 md:h-5" />
                            </div>
                        </div>
                    </AnimateOnScroll>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
                        <AnimateOnScroll>
                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] md:leading-none">
                                Thoughts &<br />Updates
                            </h1>
                        </AnimateOnScroll>
                        <div className="lg:pt-16">
                            <p className="text-sm sm:text-base md:text-lg text-neutral-400 max-w-lg font-normal leading-relaxed">
                                Deep dives into AI automation, machine learning strategies, and the evolving landscape of digital products.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* ── BLOG LISTING ───────────────────────────────────────────── */}
            <section className="py-16 md:py-24 bg-[#030303]">
                <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
                    {blogs && blogs.map((post: any, index: number) => (
                        <AnimateOnScroll key={post._id || index}>
                            <BlogCard post={post} index={index} />
                        </AnimateOnScroll>
                    ))}
                    {(!blogs || blogs.length === 0) && (
                        <div className="col-span-full text-center py-20 px-6 bg-white/[0.02] rounded-3xl border border-white/[0.05] mx-4">
                            <p className="text-neutral-500 font-medium tracking-tight">No blog posts found. Check back soon!</p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
            <ChatbotWidget />
        </>
    );
}
