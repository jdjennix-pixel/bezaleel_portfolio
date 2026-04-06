import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Data-Driven Digital Marketing & SEO | Bezaleel Creation',
    description: 'Stop guessing with your marketing budget. We build data-driven acquisition engines, SEO strategies, and targeted performance campaigns that generate measurable ROI.',
    openGraph: {
        title: 'Performance Digital Marketing | Bezaleel Creation',
        description: 'Scale your reach and acquire high-LTV customers.',
    }
};

export default function DigitalMarketing() {
    return (
        <main className="min-h-screen bg-[#030303] text-white selection:bg-[#F2AF1B] selection:text-black">
            <Navbar />
            
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F2AF1B] opacity-[0.04] blur-[120px] rounded-full -z-10" />
                <div className="inline-flex items-center gap-2 mb-6 border border-white/10 rounded-full px-4 py-2 bg-white/5 backdrop-blur-sm">
                    <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-medium text-neutral-300 tracking-wide uppercase">Growth Marketing</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 max-w-4xl">
                    Stop Guessing. Start <span className="text-[#F2AF1B]">Scaling Your Revenue</span>.
                </h1>
                
                <p className="text-lg text-neutral-400 max-w-2xl mb-10 leading-relaxed">
                    Hope is not a marketing strategy. We build engineered acquisition funnels, technical SEO infrastructures, and data-driven ad campaigns designed for one metric: <strong>Return on Investment.</strong>
                </p>
                
                <Link href="/contact" className="btn-gold h-14 px-8 font-bold text-base shadow-[0_0_40px_rgba(242,175,27,0.3)]">
                    Scale My Traffic
                </Link>
            </section>

            <section className="py-20 bg-neutral-900/40 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Traffic Without Conversion is Worthless</h2>
                        <p className="text-neutral-400 max-w-2xl mx-auto">We don't just drive clicks. We optimize the entire journey from the first impression to the final sale using cognitive marketing psychology.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:border-[#F2AF1B]/20 transition-colors">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <span className="text-[#F2AF1B]">&lt;/&gt;</span> Technical & Programmatic SEO
                            </h3>
                            <p className="text-neutral-400 leading-relaxed">We dominate search engines by building scalable, programmatic page architectures and ensuring blazing fast Core Web Vitals.</p>
                        </div>
                        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:border-[#F2AF1B]/20 transition-colors">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <span className="text-[#F2AF1B]">$</span> Paid Acquisition (PPC)
                            </h3>
                            <p className="text-neutral-400 leading-relaxed">Surgical ad targeting on Google and Meta platforms. We find where your competitors are bleeding money and capture their audience.</p>
                        </div>
                        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:border-[#F2AF1B]/20 transition-colors">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <span className="text-[#F2AF1B]">✓</span> Conversion Rate Optimization
                            </h3>
                            <p className="text-neutral-400 leading-relaxed">A/B testing, heatmaps, and psychological copywriting to squeeze maximum revenue out of your existing traffic.</p>
                        </div>
                        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:border-[#F2AF1B]/20 transition-colors">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <span className="text-[#F2AF1B]">@</span> Brand Authority
                            </h3>
                            <p className="text-neutral-400 leading-relaxed">Establishing deep E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) to make you the undeniable leader in your space.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-32 max-w-4xl mx-auto text-center px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Dominate Your Market?</h2>
                <Link href="/contact" className="btn-gold h-14 px-10 font-bold text-lg inline-flex items-center">
                    Book A Strategy Audit
                </Link>
            </section>
            
            <Footer />
        </main>
    );
}
