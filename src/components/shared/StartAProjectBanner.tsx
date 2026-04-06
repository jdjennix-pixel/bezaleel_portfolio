import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function StartAProjectBanner({ className = "my-16" }: { className?: string }) {
    return (
        <Link
            href="/contact"
            className={`group block ${className}`}
        >
            <div className="py-10 flex items-center justify-between">
                <span className="[font-family:var(--font-bebas)] text-[clamp(4rem,14vw,13rem)] uppercase tracking-normal leading-none whitespace-nowrap text-white group-hover:text-[#F2AF1B] transition-colors duration-500">
                    START A PROJECT
                </span>
                {/* Arrow — slide-through animation (no box) */}
                <div className="shrink-0 relative overflow-hidden w-[clamp(3.5rem,13vw,12rem)] h-[clamp(3.5rem,13vw,12rem)] flex items-center justify-center">
                    {/* Arrow 1 — white, slides out top-right on hover */}
                    <ArrowUpRight
                        className="absolute w-full h-full text-white
                               translate-x-0 translate-y-0
                               group-hover:translate-x-full group-hover:-translate-y-full
                               transition-transform duration-500 ease-in-out"
                    />
                    {/* Arrow 2 — gold, slides in from bottom-left on hover */}
                    <ArrowUpRight
                        className="absolute w-full h-full text-[#F2AF1B]
                               -translate-x-full translate-y-full
                               group-hover:translate-x-0 group-hover:translate-y-0
                               transition-transform duration-500 ease-in-out"
                    />
                </div>
            </div>
        </Link>
    );
}
