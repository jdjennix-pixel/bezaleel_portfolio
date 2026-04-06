import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Custom SaaS Development Agency | Bezaleel Creation',
    description: 'Build scalable, secure, and multi-tenant SaaS platforms designed for high user acquisition, low churn, and rapid MRR growth.',
    openGraph: {
        title: 'SaaS Architecture & Development | Bezaleel Creation',
        description: 'Elite technical infrastructure for B2B and B2C software products.',
    }
};

export default function SaaSDevelopment() {
    return (
        <main className="min-h-screen bg-[#030303] text-white selection:bg-[#F2AF1B] selection:text-black">
            <Navbar />
            
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#F2AF1B] opacity-[0.05] blur-[100px] rounded-full -z-10" />
                <div className="inline-flex items-center gap-2 mb-6 border border-white/10 rounded-full px-4 py-2 bg-white/5 backdrop-blur-sm">
                    <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
                    <span className="text-xs font-medium text-neutral-300 tracking-wide uppercase">Software as a Service</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 max-w-4xl">
                    Build Software That <span className="text-[#F2AF1B]">Compounds Revenue</span>.
                </h1>
                
                <p className="text-lg text-neutral-400 max-w-2xl mb-10 leading-relaxed">
                    A successful SaaS requires more than code. It requires secure multi-tenant architecture, seamless onboarding flows, Stripe integration, and zero-downtime deployments. We engineer platforms built for aggressive MRR growth.
                </p>
                
                <Link href="/contact" className="btn-gold h-14 px-8 font-bold text-base shadow-[0_0_40px_rgba(242,175,27,0.3)]">
                    Architect Your SaaS
                </Link>
            </section>

            <section className="py-20 bg-[#0a0a0a] border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">The SaaS Success Blueprint</h2>
                        <p className="text-neutral-400">Everything you need to go from idea to Enterprise-ready software.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { step: '01', title: 'Multi-Tenant Architecture', desc: 'Secure data isolation allowing thousands of businesses to use your platform safely simultaneously.' },
                            { step: '02', title: 'Billing & Subscriptions', desc: 'Complex Stripe/Paddle integrations supporting tiered pricing, usage-based billing, and prorations.' },
                            { step: '03', title: 'Onboarding & UX', desc: 'Frictionless signup flows designed to minimize time-to-value and obliterate early-stage churn.' },
                        ].map((feature) => (
                            <div key={feature.title} className="bg-[#111] border border-white/5 rounded-2xl p-8">
                                <div className="text-[#F2AF1B] font-bold text-xl mb-4">{feature.step}</div>
                                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                                <p className="text-neutral-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-32 max-w-4xl mx-auto text-center px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Stop Waiting to Launch.</h2>
                <Link href="/contact" className="btn-gold h-14 px-10 font-bold text-lg inline-flex items-center">
                    Talk To A Technical Founder
                </Link>
            </section>
            
            <Footer />
        </main>
    );
}
