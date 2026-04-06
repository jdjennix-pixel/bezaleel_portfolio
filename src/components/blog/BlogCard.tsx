import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlForImage } from '@/sanity/lib/image';
import BlogCategoryTag from './BlogCategoryTag';

interface BlogCardProps {
    post: any; // Using any for Sanity object, or define a more specific type
    index?: number;
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
    return (
        <article className="bg-[#0A0A0B] rounded-3xl overflow-hidden group border border-white/[0.05] transition-all hover:border-[#F2AF1B]/30 flex flex-col h-full">
            {/* ── Image Area ── */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0B] shrink-0">
                {/* Subtle gradient overlay */}
                <div
                    className="absolute inset-0 bg-neutral-900/40 z-10"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.08) 0%, transparent 70%)'
                    }}
                />
                
                <Link href={`/blog/${post.slug}`} className="absolute inset-0 block z-20" aria-label={`Read ${post.title}`}></Link>

                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-full h-full transform transition-transform duration-700 group-hover:scale-105">
                        {post.coverImage && (
                            <img
                                src={urlForImage(post.coverImage).url()}
                                alt={post.title}
                                className="w-full h-full object-cover filter brightness-75 group-hover:brightness-100 transition-all opacity-90"
                                loading="lazy"
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* ── Content Area ── */}
            <div className="p-5 sm:p-6 lg:p-8 flex flex-col flex-1">
                {/* Meta info */}
                <div className="flex justify-between items-center mb-4 sm:mb-6">
                    <BlogCategoryTag category={post.category} />
                    <span className="text-[10px] sm:text-xs font-medium text-neutral-500">
                        {post.readTime}
                    </span>
                </div>

                {/* Main Title */}
                <Link href={`/blog/${post.slug}`} className="group-hover:text-[#F2AF1B] transition-colors mb-3 sm:mb-4 block">
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight line-clamp-2">
                        {post.title}
                    </h3>
                </Link>

                {/* Excerpt */}
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-6 sm:mb-8 flex-1">
                    {post.excerpt}
                </p>

                {/* Footer Meta */}
                <div className="mt-auto pt-4 sm:pt-6 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-widest">
                        {post.author}
                    </span>
                    <span className="text-[10px] sm:text-xs font-medium text-neutral-500">
                        /{post.date}
                    </span>
                </div>
            </div>
        </article>
    );
}
