'use client';

import { Icon } from '@iconify/react';
import Link from 'next/link';
import AnimateOnScroll from '@/components/AnimateOnScroll';

export function TestimonialCard({
    quote,
    name,
    role,
    initials,
}: {
    quote: string;
    name: string;
    role: string;
    initials: string;
}) {
    return (
        <div className="hover:border-[#F2AF1B]/20 transition-colors bg-neutral-900/30 w-[280px] sm:w-[350px] border-white/5 border rounded-xl p-5 sm:p-6 shrink-0">
            <div className="flex items-center gap-1 text-[#F2AF1B] mb-4">
                {[...Array(5)].map((_, i) => (
                    <Icon key={i} icon="solar:star-bold" width={16} />
                ))}
            </div>
            <p className="text-neutral-300 text-sm leading-relaxed mb-6">&ldquo;{quote}&rdquo;</p>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white">
                    {initials}
                </div>
                <div>
                    <div className="text-sm font-medium text-white">{name}</div>
                    <div className="text-xs text-neutral-500">{role}</div>
                </div>
            </div>
        </div>
    );
}

export function ServiceCard({
    icon,
    image,
    title,
    desc,
    delay,
    className = '',
    imagePosition = 'left',
    href,
}: {
    icon?: string;
    image?: string;
    title: string;
    desc: string;
    delay?: number;
    className?: string;
    imagePosition?: 'left' | 'right';
    href?: string;
}) {
    if (href) {
        return (
            <AnimateOnScroll delay={delay} className={`h-full ${className}`}>
                <Link href={href} className="block h-full cursor-pointer group">
                    <div className="h-full min-h-[420px] sm:min-h-[500px] md:min-h-[520px] rounded-2xl sm:rounded-3xl bg-[#0a0a0a] border border-white/5 p-6 sm:p-8 md:p-10 flex flex-col relative overflow-hidden transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:bg-[#111111] group-hover:border-white/10 group-hover:shadow-[0_8px_30px_rgba(242,175,27,0.05)]">
                        {image ? (
                            imagePosition === 'right' ? (
                                <div className="absolute top-0 right-0 w-[80%] md:w-[60%] h-[60%] pt-0 pr-4 md:pt-0 md:pr-3 pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-2 group-hover:-translate-x-2">
                                    <img src={image} alt={title} className="w-full h-full object-contain object-right-top" />
                                </div>
                            ) : (
                                <div className="absolute top-0 left-0 w-[85%] md:w-[75%] h-[60%] pt-8 pl-8 md:pt-0 md:pl-10 pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-2 group-hover:translate-x-2">
                                    <img src={image} alt={title} className="w-full h-full object-contain object-left-top" />
                                </div>
                            )
                        ) : icon && (
                            <div className={`w-full h-56 md:h-64 flex shrink-0 mb-6 ${imagePosition === 'right' ? 'justify-end items-start mt-4' : 'justify-start items-start mt-4'}`}>
                                <Icon icon={icon} className="text-white/20 transition-all duration-500 group-hover:text-gold-primary" width={120} />
                            </div>
                        )}

                        <div className="h-44 sm:h-56 md:h-64 shrink-0 w-full pointer-events-none"></div>

                        <div className={`mt-auto relative z-10 ${imagePosition === 'right' ? 'w-full md:w-[60%]' : 'w-full'}`}>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-5 sm:mb-6 leading-tight tracking-tight group-hover:text-gold-primary transition-colors duration-300">
                                {title}
                            </h3>
                            <p className="text-sm text-neutral-400 leading-relaxed md:leading-loose">
                                {desc}
                            </p>
                        </div>
                    </div>
                </Link>
            </AnimateOnScroll>
        );
    }

    return (
        <AnimateOnScroll delay={delay} className={`h-full ${className}`}>
            <div className="h-full min-h-[420px] sm:min-h-[500px] md:min-h-[520px] rounded-2xl sm:rounded-3xl bg-[#0a0a0a] border border-white/5 p-6 sm:p-8 md:p-10 flex flex-col relative overflow-hidden">
                {image ? (
                    imagePosition === 'right' ? (
                        <div className="absolute top-0 right-0 w-[80%] md:w-[60%] h-[60%] pt-0 pr-4 md:pt-0 md:pr-3 pointer-events-none">
                            <img src={image} alt={title} className="w-full h-full object-contain object-right-top" />
                        </div>
                    ) : (
                        <div className="absolute top-0 left-0 w-[85%] md:w-[75%] h-[60%] pt-8 pl-8 md:pt-0 md:pl-10 pointer-events-none">
                            <img src={image} alt={title} className="w-full h-full object-contain object-left-top" />
                        </div>
                    )
                ) : icon && (
                    <div className={`w-full h-56 md:h-64 flex shrink-0 mb-6 ${imagePosition === 'right' ? 'justify-end items-start mt-4' : 'justify-start items-start mt-4'}`}>
                        <Icon icon={icon} className="text-white/20" width={120} />
                    </div>
                )}

                <div className="h-44 sm:h-56 md:h-64 shrink-0 w-full pointer-events-none"></div>

                <div className={`mt-auto relative z-10 ${imagePosition === 'right' ? 'w-full md:w-[60%]' : 'w-full'}`}>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-5 sm:mb-6 leading-tight tracking-tight">
                        {title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed md:leading-loose">
                        {desc}
                    </p>
                </div>
            </div>
        </AnimateOnScroll>
    );
}

export function WordReveal({ word, color, delay }: { word: string; color: string; delay: number }) {
    return (
        <span
            className={`word-reveal inline-block ${color} mr-[0.3em]`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {word}
        </span>
    );
}
