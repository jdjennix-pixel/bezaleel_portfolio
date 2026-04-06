'use client';

import AnimateOnScroll from '@/components/AnimateOnScroll';
import { ServiceCard } from './Shared';

const services = [
    {
        title: 'Web & Mobile App Design & Development',
        image: '/images/services/1.png',
        desc: 'Custom, high-performance web and mobile applications engineered for seamless user experience and business growth.',
        href: '/services/web-mobile-development'
    },
    {
        title: 'AI Automations',
        image: '/images/services/2.png',
        desc: 'Deploy intelligent agents and custom AI workflows to eliminate manual tasks and optimize your operations.',
        href: '/services/ai-automation'
    },
    {
        title: 'Digital Marketing',
        image: '/images/services/3.png',
        desc: 'Scale your reach and ROI with data-driven marketing strategies, SEO, and targeted performance campaigns.',
        href: '/services/digital-marketing'
    },
    {
        title: 'SaaS Development',
        image: '/images/services/4.png',
        desc: 'Build scalable, secure, and multi-tenant software platforms designed for high user acquisition and retention.',
        href: '/services/saas-development'
    },
    {
        title: 'Business Consultant',
        image: '/images/services/5.png',
        desc: 'Strategic technical advisory to help bridge the gap between business goals and elite technical execution.',
        href: '/services/business-consulting'
    },
];

export function Services() {
    return (
        <section id="services" className="py-16 sm:py-24 bg-[#030303] relative z-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <AnimateOnScroll>
                    <div className="flex items-center w-full mb-10 sm:mb-16">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                            Our <span className="text-[#F2AF1B]">Services</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-3 sm:mx-6" />
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500 hover:text-white hover:border-white/30 transition-colors cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                                <polyline points="2 17 12 22 22 17" />
                                <polyline points="2 12 12 17 22 12" />
                            </svg>
                        </div>
                    </div>
                </AnimateOnScroll>
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-6">
                    {services.map((s, i) => {
                        let spanClass = 'md:col-span-2';
                        if (i === 0 || (i === i % 6 && i < 2)) spanClass = 'md:col-span-3';
                        if (i === 5) spanClass = 'md:col-span-6';
                        return (
                            <ServiceCard
                                key={s.title}
                                image={s.image}
                                imagePosition={i < 2 ? 'right' : 'left'}
                                title={s.title}
                                desc={s.desc}
                                delay={(i + 1) * 50}
                                className={spanClass}
                                href={s.href}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
