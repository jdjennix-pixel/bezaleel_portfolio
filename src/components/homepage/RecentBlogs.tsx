import React from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { urlForImage } from '@/sanity/lib/image';

interface RecentBlogsProps {
    blogs: any[];
}

export function RecentBlogs({ blogs }: RecentBlogsProps) {
    // Get the 3 most recent blogs
    const recentBlogs = blogs?.slice(0, 3) || [];

    return (
        <section className="py-16 sm:py-24 bg-transparent border-t border-white/5 relative overflow-hidden">
            {/* Subtle glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F2AF1B] opacity-[0.02] blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                {/* Header Section */}
                <AnimateOnScroll>
                    <div className="flex items-center w-full mb-8 sm:mb-12">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                            Our <span className="text-[#F2AF1B]">Insights</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-3 sm:mx-6" />
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                            <BookOpen width={20} height={20} />
                        </div>
                    </div>
                </AnimateOnScroll>

                {/* Grid Layout: 1 Featured (Left) + 2 Secondary (Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24">
                    
                    {/* Featured Post (Left) */}
                    {recentBlogs[0] && (
                        <AnimateOnScroll className="space-y-8 group">
                            <Link href={`/blog/${recentBlogs[0].slug}`} className="block relative aspect-[16/10] rounded-3xl overflow-hidden bg-neutral-900">
                                {recentBlogs[0].coverImage && (
                                    <img
                                        src={urlForImage(recentBlogs[0].coverImage).width(1000).quality(80).auto('format').url()}
                                        alt={recentBlogs[0].title}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                                    />
                                )}
                            </Link>
                            
                            <div className="space-y-6">
                                <div className="flex justify-between items-center text-[10px] font-bold tracking-[0.2em] uppercase">
                                    <div className="flex items-center gap-2 text-neutral-500">
                                        <div className="w-1.5 h-1.5 bg-[#F2AF1B] rounded-sm" />
                                        <span>{recentBlogs[0].category}</span>
                                    </div>
                                    <span className="text-neutral-500">/{recentBlogs[0].date}</span>
                                </div>
                                
                                <Link href={`/blog/${recentBlogs[0].slug}`} className="block group-hover:text-[#F2AF1B] transition-colors">
                                    <h3 className="text-xl md:text-2xl font-bold text-white leading-tight tracking-tight">
                                        {recentBlogs[0].title}
                                    </h3>
                                </Link>
                                
                                <p className="text-neutral-500 text-sm leading-relaxed font-normal line-clamp-2">
                                    {recentBlogs[0].excerpt}
                                </p>
                            </div>
                        </AnimateOnScroll>
                    )}

                    {/* Secondary Posts (Right Column, Stacked on Mobile, Side-by-Side on Desktop) */}
                    <div className="flex flex-col gap-8 sm:gap-12 lg:gap-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
                            {recentBlogs.slice(1, 3).map((blog: any) => (
                                <AnimateOnScroll key={blog._id || blog.id} className="space-y-6 group">
                                    <Link href={`/blog/${blog.slug}`} className="block relative aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-900">
                                        {blog.coverImage && (
                                            <img
                                                src={urlForImage(blog.coverImage).width(800).quality(80).auto('format').url()}
                                                alt={blog.title}
                                                loading="lazy"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                                            />
                                        )}
                                    </Link>
                                    
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-[10px] font-bold tracking-[0.2em] uppercase">
                                            <div className="flex items-center gap-1.5 text-neutral-500">
                                                <div className="w-1.5 h-1.5 bg-[#F2AF1B] rounded-sm" />
                                                <span>{blog.category}</span>
                                            </div>
                                            <span className="text-neutral-500">/{blog.date}</span>
                                        </div>
                                        
                                        <Link href={`/blog/${blog.slug}`} className="block group-hover:text-[#F2AF1B] transition-colors">
                                            <h4 className="text-xl md:text-2xl font-bold text-white leading-tight tracking-tight">
                                                {blog.title}
                                            </h4>
                                        </Link>
                                        
                                        <p className="text-neutral-500 text-sm leading-relaxed font-normal line-clamp-2">
                                            {blog.excerpt}
                                        </p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>

                        {/* More Insights Link */}
                        <AnimateOnScroll className="mt-4 flex justify-end">
                            <Link 
                                href="/blog" 
                                className="btn-primary"
                            >
                                More insights
                            </Link>
                        </AnimateOnScroll>
                    </div>
                </div>
            </div>
        </section>
    );
}
