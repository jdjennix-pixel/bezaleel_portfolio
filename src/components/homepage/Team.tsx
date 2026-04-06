'use client';

import { Icon } from '@iconify/react';
import { Users } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { urlForImage } from '@/sanity/lib/image';

interface TeamMember {
    name: string;
    role: string;
    avatar: any;
    bio?: string;
    socials?: {
        linkedin?: string;
        instagram?: string;
        x?: string;
    };
}

interface TeamProps {
    members?: TeamMember[];
}

export function Team({ members = [] }: TeamProps) {
    if (members.length === 0) return null;

    return (
        <section className="bg-transparent py-20 md:py-32 px-6">
            <div className="max-w-7xl mx-auto border-t border-white/[0.05] pt-12">
                {/* Unified Header */}
                <AnimateOnScroll>
                    <div className="flex items-center w-full mb-12 md:mb-16">
                        <h2 className="text-2xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                            Our <span className="text-[#F2AF1B]">Team</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-4 md:mx-6" />
                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                            <Users width={18} height={18} />
                        </div>
                    </div>
                </AnimateOnScroll>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

                    {/* Left: Massive Title */}
                    <AnimateOnScroll className="w-full lg:w-2/5 shrink-0 lg:sticky lg:top-32">
                        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-white leading-[0.88] max-w-xl">
                            Faces behind Bezaleel
                        </h2>
                    </AnimateOnScroll>

                    {/* ── Right: Portrait Grid ── */}
                    <div className="w-full lg:w-3/5 grid grid-cols-2 gap-3 sm:gap-4 capitalize">
                        {members.map((member, i) => (
                            <AnimateOnScroll key={member.name} delay={i * 80}>
                                <div className="group relative overflow-hidden rounded-[1.5rem] bg-neutral-900 aspect-[4/5] sm:aspect-[3/4]">
                                    {/* Portrait Image */}
                                    <img
                                        src={urlForImage(member.avatar).url()}
                                        alt={member.name}
                                        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-700"
                                    />

                                    {/* Gradient overlay for text legibility */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Name + Role — bottom left */}
                                    <div className="absolute bottom-0 left-0 p-6 md:p-8 z-10 transition-transform duration-300 md:translate-y-4 md:group-hover:translate-y-0">
                                        <p className="text-white font-black uppercase tracking-tight text-lg md:text-xl leading-none mb-1">
                                            {member.name}
                                        </p>
                                        <p className="font-serif italic text-[#F2AF1B] md:text-neutral-300 md:group-hover:text-[#F2AF1B] text-sm md:text-base leading-none transition-colors">
                                            {member.role}
                                        </p>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
