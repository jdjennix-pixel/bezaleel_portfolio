'use client';

import FaqAccordion from '@/components/FaqAccordion';

const faqItems = [
    {
        q: 'Will AI replace my existing team?',
        a: 'No. We build "Centaur Systems"—AI that amplifies human capability. Your team moves from doing repetitive data entry to managing high-level strategy, effectively giving every employee 10x leverage.',
    },
    {
        q: 'How long does implementation take?',
        a: 'Unlike traditional dev shops that take months, our modular AI architecture allows us to deploy initial agents in as little as 2-3 weeks. Full enterprise transformation typically spans 8-12 weeks.',
    },
    {
        q: 'Is my proprietary data secure?',
        a: 'Security is our baseline. We use isolated environments, SOC-2 compliant infrastructure, and local LLM deployment options to ensure your data never leaves your control.',
    },
    {
        q: 'What is the typical ROI?',
        a: 'Our partners typically see a 3x-5x ROI within the first 6 months through reduced operational costs and increased lead throughput. We focus on metrics that impact your P&L directly.',
    },
];

export function FAQ() {
    return (
        <section className="py-20 sm:py-32 bg-[#030303] border-t border-white/5 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-24">
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-32">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 font-sans">
                                Frequently <br className="hidden lg:block" />Asked <br />
                                <span className="text-[#F2AF1B]">Questions</span>
                            </h2>
                            <p className="text-sm sm:text-base text-neutral-400">Everything you need to know about autonomous enterprise scaling.</p>
                        </div>
                    </div>
                    <div className="lg:col-span-8">
                        <div className="space-y-0">
                            <FaqAccordion items={faqItems} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
