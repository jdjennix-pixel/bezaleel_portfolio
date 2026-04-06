import React from 'react';
import { StartAProjectBanner } from '../shared';

export function CallToAction() {
    return (
        <section className="bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <StartAProjectBanner className="my-16 md:my-24 lg:my-32" />
            </div>
        </section>
    );
}
