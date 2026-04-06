'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';

interface FaqItem {
    q: string;
    a: string;
}

// Backwards compatible defaults
const defaultFaqs: FaqItem[] = [
    { q: 'Will AI replace my existing team?', a: 'No. We build "Centaur Systems"—AI that amplifies human capability. Your team moves from doing repetitive data entry to managing high-level strategy, effectively giving every employee 10x leverage.' },
    { q: 'How long does implementation take?', a: 'Unlike traditional dev shops that take months, our modular AI architecture allows us to deploy initial agents in as little as 2-3 weeks. Full enterprise transformation typically spans 8-12 weeks.' },
    { q: 'Is my proprietary data secure?', a: 'Security is our baseline. We use isolated environments, SOC-2 compliant infrastructure, and local LLM deployment options to ensure your data never leaves your control.' },
    { q: 'What is the typical ROI?', a: 'Our partners typically see a 3x-5x ROI within the first 6 months through reduced operational costs and increased lead throughput. We focus on metrics that impact your P&L directly.' },
];

export default function FaqAccordion({ items }: { items?: FaqItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const faqs = items ?? defaultFaqs;

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="space-y-0">
            {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                    <button
                        className="faq-trigger"
                        onClick={() => toggle(index)}
                        style={{ color: openIndex === index ? '#F2AF1B' : 'white' }}
                        aria-expanded={openIndex === index}
                    >
                        <span>{faq.q}</span>
                        <Icon
                            icon="lucide:plus"
                            className="text-2xl transition-transform duration-300 shrink-0"
                            style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)' }}
                        />
                    </button>
                    <div
                        className="faq-content"
                        style={{ maxHeight: openIndex === index ? '200px' : undefined }}
                    >
                        <p>{faq.a}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
