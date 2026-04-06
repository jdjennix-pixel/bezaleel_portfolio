import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import Link from 'next/link';
import Image from 'next/image';
import { Layers } from 'lucide-react';
import BlogCard from '@/components/blog/BlogCard';
import BlogCategoryTag from '@/components/blog/BlogCategoryTag';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { blogBySlugQuery, blogsQuery } from '@/sanity/lib/queries';
import { urlForImage } from '@/sanity/lib/image';
import SanityContent from '@/components/blog/SanityContent';

export async function generateStaticParams() {
    const blogs = await client.fetch(groq`*[_type == "blog"] { "slug": slug.current }`, {}, { next: { tags: ['blogs'] } });
    return blogs.map((p: any) => ({ slug: p.slug }));
}

import { groq } from 'next-sanity';

// ── Per-page metadata ───────────────────────────────────────────────────────
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = await client.fetch(blogBySlugQuery, { slug });

    if (!post) return {};
    return {
        title: `${post.title} | Bezaleel Creation`,
        description: post.excerpt,
        openGraph: {
            images: [post.coverImage ? urlForImage(post.coverImage).url() : ''],
        },
    };
}

// ── Page component ──────────────────────────────────────────────────────────
export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = await client.fetch(blogBySlugQuery, { slug }, { next: { tags: ['blogs'] } });

    if (!post) notFound();

    // Fetch related blogs from Sanity
    const allBlogs = await client.fetch(blogsQuery, {}, { next: { tags: ['blogs'] } });
    const relatedPosts = allBlogs.filter((p: any) => p.slug !== slug).slice(0, 3);

    return (
        <div className="bg-[#030303] min-h-screen">
            <Navbar />

            {/* ── Article Header ─────────────────────────────────────────────── */}
            <header className="relative pt-24 sm:pt-32 lg:pt-44 pb-12 sm:pb-16 px-6 max-w-4xl mx-auto text-center">
                <div className="mb-6 sm:mb-8 flex justify-center items-center gap-4">
                    <BlogCategoryTag category={post.category} />
                    <span className="text-xs sm:text-sm font-medium text-neutral-500">
                        {post.readTime}
                    </span>
                </div>
                <h1
                    className="text-[clamp(2rem,8vw,3.5rem)] md:text-[clamp(3.5rem,7vw,5.5rem)] font-bold tracking-tight mb-8 leading-[1.1] text-white"
                >
                    {post.title}
                </h1>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 text-sm font-medium text-neutral-400 mt-6 sm:mt-8">
                    <span className="text-white uppercase tracking-widest text-[10px] sm:text-xs font-bold">{post.author}</span>
                    <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-neutral-800" />
                    <span className="text-xs sm:text-sm">{post.date}</span>
                </div>
            </header>

            {/* ── Featured Image ─────────────────────────────────────────────── */}
            {post.coverImage && (
                <div className="max-w-6xl mx-auto px-6 mb-16 md:mb-24 lg:mb-32">
                    <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-xl sm:rounded-2xl overflow-hidden border border-white/10">
                        <img
                            src={urlForImage(post.coverImage).url()}
                            alt={post.title}
                            className="w-full h-full object-cover filter brightness-90 transition-transform duration-1000 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/60 via-transparent to-transparent" />
                    </div>
                </div>
            )}

            {/* ── Article Body ───────────────────────────────────────────────── */}
            <div className="max-w-3xl mx-auto px-6 pb-24">
                <SanityContent value={post.content} />
            </div>

            {/* ── Related Posts ──────────────────────────────────────────────── */}
            {relatedPosts.length > 0 && (
                <section className="py-20 md:py-32 border-t border-white/5 bg-[#080809]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col sm:flex-row items-center justify-between w-full mb-12 gap-6 sm:gap-4">
                            <div className="flex items-center gap-6 w-full sm:w-auto">
                                <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tighter shrink-0 font-bebas">
                                    Related <span className="text-[#F2AF1B]">Posts</span>
                                </h2>
                                <div className="hidden sm:block h-[1px] bg-gradient-to-r from-white/10 to-transparent flex-grow w-32" />
                            </div>
                            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                                <Link href="/blog" className="text-[#F2AF1B] text-xs font-bold uppercase tracking-[0.2em] hover:text-white transition-colors">
                                    View all insights →
                                </Link>
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                    <Layers width={18} height={18} />
                                </div>
                            </div>
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {relatedPosts.map((relatedPost: any, index: number) => (
                                <BlogCard key={relatedPost._id || index} post={relatedPost} index={index} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <Footer />
            <ChatbotWidget />
        </div>
    );
}
