import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'AI Automation Agency & Consulting | Bezaleel Creation',
    description: 'Deploy intelligent agents and custom AI workflows to eliminate manual tasks and optimize your operations. Turn chaos into scalable efficiency.',
    openGraph: {
        title: 'AI Automation Solutions | Bezaleel Creation',
        description: 'Scale your business 24/7 without adding headcount using custom AI systems.',
    }
};

export default function AIAutomation() {
    return (
        <main className="min-h-screen bg-[#030303] text-white selection:bg-[#F2AF1B] selection:text-black">
            <Navbar />
            
            {/* HERO SECTION */}
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-[#F2AF1B] opacity-[0.06] blur-[140px] rounded-full -z-10" />
                <div className="inline-flex items-center gap-2 mb-6 border border-white/10 rounded-full px-4 py-2 bg-white/5 backdrop-blur-sm">
                    <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-xs font-medium text-neutral-300 tracking-wide uppercase">AI Integration Experts</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 max-w-4xl">
                    Scale to Millions Without <span className="text-[#F2AF1B]">Adding Headcount</span>.
                </h1>
                
                <p className="text-lg text-neutral-400 max-w-2xl mb-10 leading-relaxed">
                    Humans shouldn't do robot work. We deploy custom Artificial Intelligence systems and workflow automations that work 24/7/365—closing leads, managing data, and operating your business while you sleep.
                </p>
                
                <div className="flex flex-wrap gap-4">
                    <Link href="/contact" className="btn-gold h-14 px-8 font-bold text-base shadow-[0_0_40px_rgba(242,175,27,0.3)]">
                        Automate My Business
                    </Link>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section className="py-20 bg-neutral-900/30 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Reclaim 1,000+ Hours a Year</h2>
                        <p className="text-neutral-400">Our AI systems seamlessly integrate with your existing tools to eradicate bottlenecks.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { title: 'Intelligent Lead Generation', desc: 'AI agents that scrape, qualify, and outreach to your ideal prospects automatically.' },
                            { title: 'Customer Support Bots', desc: 'LLM-powered assistants trained on your docs to resolve 80% of tickets instantly.' },
                            { title: 'Data Processing pipelines', desc: 'Eliminate manual data entry with vision and logic models that extract insights.' },
                        ].map((feature) => (
                            <div key={feature.title} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300">
                                <div className="w-12 h-12 bg-[#F2AF1B]/10 rounded-xl flex items-center justify-center mb-6">
                                    <div className="w-4 h-4 bg-[#F2AF1B] rounded-full animate-pulse" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-neutral-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-32 max-w-4xl mx-auto text-center px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Your Competitors Are Already Automating.</h2>
                <p className="text-neutral-400 mb-10 max-w-2xl mx-auto">Find out exactly how much money and time you can save with a custom AI audit.</p>
                <Link href="/contact" className="btn-gold h-14 px-10 font-bold text-lg inline-flex items-center">
                    Get Free AI Audit
                </Link>
            </section>
            
            <Footer />
        </main>
    );
}
