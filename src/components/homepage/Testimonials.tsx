'use client';

import AnimateOnScroll from '@/components/AnimateOnScroll';
import { TestimonialCard } from './Shared';

const testimonials1 = [
    { quote: 'Bezaleel transformed our legacy system into an AI-powered powerhouse. The efficiency gains were immediate.', name: 'James Sullivan', role: 'CTO, TechFlow', initials: 'JS' },
    { quote: 'The attention to detail in the UI and the backend robustness is unmatched. Highly recommended.', name: 'Anita Lee', role: 'Founder, Zest', initials: 'AL' },
    { quote: 'We automated 70% of our customer support inquiries thanks to their chatbot integration.', name: 'Mark Roberts', role: 'Ops Lead, ScaleUp', initials: 'MR' },
    { quote: 'A visionary team that truly understands the intersection of design and artificial intelligence.', name: 'Elena Sanchez', role: 'Director, FutureV', initials: 'ES' },
];

const testimonials2 = [
    { quote: 'Our mobile app retention increased by 40% after the redesign and AI personalization features.', name: 'David Park', role: 'CEO, Appify', initials: 'DP' },
    { quote: 'Professional, timely, and incredibly knowledgeable about the latest AI trends.', name: 'Sarah Klein', role: 'VP, Innovate Corp', initials: 'SK' },
    { quote: 'The border beam effects and micro-interactions they added made our site feel alive.', name: 'Tom York', role: 'Lead Design, Orbit', initials: 'TY' },
    { quote: "Scalability was our biggest issue. Bezaleel's architecture solved it overnight.", name: 'Lisa Miller', role: 'CTO, DataStream', initials: 'LM' },
];

export function Testimonials() {
    return (
        <section className="overflow-hidden bg-[#030303] border-white/5 border-t pt-16 sm:pt-24 pb-16 sm:pb-24" id="testimonials">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 sm:mb-16">
                <AnimateOnScroll>
                    <div className="flex items-center w-full">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                            Client <span className="text-[#F2AF1B]">Feedback</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-3 sm:mx-6" />
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500 hover:text-white hover:border-white/30 transition-colors cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                    </div>
                </AnimateOnScroll>
            </div>
            <AnimateOnScroll delay={200}>
                <div className="relative w-full mask-fade-x mb-8">
                    <div className="flex overflow-hidden gap-6 pb-4">
                        <div className="flex shrink-0 items-center gap-6 animate-loop-scroll">
                            {testimonials1.map((t) => <TestimonialCard key={t.name} {...t} />)}
                        </div>
                        <div className="flex shrink-0 items-center gap-6 animate-loop-scroll" aria-hidden="true">
                            {testimonials1.map((t) => <TestimonialCard key={t.name + '-d'} {...t} />)}
                        </div>
                    </div>
                </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={200}>
                <div className="relative w-full mask-fade-x">
                    <div className="flex overflow-hidden gap-6 pb-4">
                        <div className="flex shrink-0 items-center gap-6 animate-loop-scroll-reverse">
                            {testimonials2.map((t) => <TestimonialCard key={t.name} {...t} />)}
                        </div>
                        <div className="flex shrink-0 items-center gap-6 animate-loop-scroll-reverse" aria-hidden="true">
                            {testimonials2.map((t) => <TestimonialCard key={t.name + '-d'} {...t} />)}
                        </div>
                    </div>
                </div>
            </AnimateOnScroll>
        </section>
    );
}
