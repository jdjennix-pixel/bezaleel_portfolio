import React from 'react';
import { PortableText } from '@portabletext/react';
import { urlForImage } from '@/sanity/lib/image';
import Image from 'next/image';

const components = {
    types: {
        image: ({ value }: any) => {
            if (!value?.asset?._ref) return null;
            return (
                <div className="my-10 relative aspect-video rounded-xl overflow-hidden border border-white/10">
                    <img
                        src={urlForImage(value).url()}
                        alt={value.alt || 'Blog image'}
                        className="w-full h-full object-cover"
                    />
                </div>
            );
        },
    },
    block: {
        h2: ({ children }: any) => <h2 className="text-2xl sm:text-3xl font-bold mt-12 mb-6 text-white tracking-tight leading-tight">{children}</h2>,
        h3: ({ children }: any) => <h3 className="text-xl sm:text-2xl font-bold mt-10 mb-4 text-white tracking-tight leading-tight">{children}</h3>,
        normal: ({ children }: any) => <p className="mb-6 leading-relaxed text-neutral-400 text-sm sm:text-base md:text-lg">{children}</p>,
        blockquote: ({ children }: any) => (
            <blockquote className="border-l-2 sm:border-l-4 border-[#F2AF1B] bg-[#F2AF1B]/5 py-4 sm:py-6 px-4 sm:px-8 rounded-r-lg my-8 italic text-base sm:text-xl decoration-neutral-500 text-neutral-200">
                {children}
            </blockquote>
        ),
    },
    list: {
        bullet: ({ children }: any) => <ul className="list-disc list-inside mb-6 space-y-2 text-neutral-300">{children}</ul>,
        number: ({ children }: any) => <ol className="list-decimal list-inside mb-6 space-y-2 text-neutral-300">{children}</ol>,
    },
    marks: {
        strong: ({ children }: any) => <strong className="font-bold text-white">{children}</strong>,
        link: ({ children, value }: any) => {
            const rel = !value.href.startsWith('/') ? 'noreferrer noopener' : undefined;
            return (
                <a 
                    href={value.href} 
                    rel={rel} 
                    className="text-[#F2AF1B] underline decoration-[#F2AF1B]/30 underline-offset-4 hover:decoration-[#F2AF1B] transition-all"
                >
                    {children}
                </a>
            );
        },
    },
};

export default function SanityContent({ value }: { value: any }) {
    return (
        <div className="prose prose-invert prose-sm sm:prose-base md:prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#F2AF1B] prose-strong:text-white prose-blockquote:border-l-[#F2AF1B]">
            <PortableText value={value} components={components} />
        </div>
    );
}
