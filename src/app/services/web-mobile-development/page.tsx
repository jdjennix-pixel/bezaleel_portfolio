import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Custom Web & Mobile App Development Services | Bezaleel Creation',
    description: 'We build high-performance, scalable web and mobile applications engineered for seamless user experience and tangible business growth. Stop losing customers to slow, outdated apps.',
    openGraph: {
        title: 'Custom Web & Mobile App Development | Bezaleel Creation',
        description: 'Elite web and mobile app development for ambitious businesses.',
    }
};

export default function WebMobileDevelopment() {
    return (
        <main className="min-h-screen bg-[#030303] text-white selection:bg-[#F2AF1B] selection:text-black">
            <Navbar />
            
            {/* HERO SECTION - Attention */}
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F2AF1B] opacity-[0.05] blur-[120px] rounded-full -z-10" />
                <div className="inline-flex items-center gap-2 mb-6 border border-white/10 rounded-full px-4 py-2 bg-white/5 backdrop-blur-sm">
                    <span className="flex h-2 w-2 rounded-full bg-[#F2AF1B] animate-pulse" />
                    <span className="text-xs font-medium text-neutral-300 tracking-wide uppercase">Award-Winning Engineering Team</span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 max-w-4xl">
                    Apps That <span className="text-[#F2AF1B]">Convert</span>. Not Just Code That Compiles.
                </h1>
                
                <p className="text-lg text-neutral-400 max-w-2xl mb-10 leading-relaxed">
                    If your digital presence is slow, confusing, or outdated, you're bleeding revenue to competitors. We build custom web and mobile applications designed specifically to acquire, engage, and retain your ideal customers.
                </p>
                
                <div className="flex flex-wrap gap-4">
                    <Link href="/contact" className="btn-gold h-14 px-8 font-bold text-base shadow-[0_0_40px_rgba(242,175,27,0.3)]">
                        Start Your Project Today
                    </Link>
                    <Link href="/work" className="btn-primary h-14 px-8 text-base group">
                        <span>View Our Work</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1"><path d="m6 9 6 6 6-6"/></svg>
                    </Link>
                </div>
                
                {/* Social Proof */}
                <div className="mt-12 flex items-center gap-6 text-sm text-neutral-500">
                    <span className="flex items-center gap-2"><svg className="w-4 h-4 text-[#F2AF1B]" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg> iOS & Android</span>
                    <span className="flex items-center gap-2"><svg className="w-4 h-4 text-[#F2AF1B]" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg> React Native & Swift</span>
                    <span className="flex items-center gap-2"><svg className="w-4 h-4 text-[#F2AF1B]" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg> Next.js & Node</span>
                </div>
            </section>

            {/* PROBLEM/AGITATE/SOLVE - Interest & Desire */}
            <section className="py-20 bg-neutral-900/50 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Stop Treating Your Software as an Expense.</h2>
                            <p className="text-neutral-400 mb-6 leading-relaxed">
                                Most agencies build apps to hit a deadline. We build digital products to solve your most expensive business problems. Whether it's a clunky internal tool that kills productivity, or a customer-facing app that suffers from high churn, bad software costs you daily.
                            </p>
                            <p className="text-neutral-400 leading-relaxed">
                                Our development philosophy relies on <strong>modern tech stacks</strong> to ensure your application is lightning-fast, infinitely scalable, and relentlessly stable. 
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { title: 'Lightning Fast', desc: 'Sub-second load times that keep engagement high.' },
                                { title: 'Scalable Architecture', desc: 'Built to handle 10 or 10,000,000 users seamlessly.' },
                                { title: 'Pixel-Perfect UI', desc: 'Design systems that wow users instantly.' },
                                { title: 'Bank-Grade Security', desc: 'Protecting your data and your users.' },
                            ].map((feature) => (
                                <div key={feature.title} className="bg-black border border-white/5 rounded-2xl p-6 hover:border-[#F2AF1B]/30 transition-colors">
                                    <h3 className="text-white font-bold mb-2">{feature.title}</h3>
                                    <p className="text-sm text-neutral-500">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA SECTION - Action */}
            <section className="py-32 max-w-4xl mx-auto text-center px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Build the Impossible?</h2>
                <p className="text-neutral-400 mb-10 max-w-2xl mx-auto">Stop letting bad technology hold your business back. Speak with our lead architect today about your project.</p>
                <Link href="/contact" className="btn-gold h-14 px-10 font-bold text-lg inline-flex items-center">
                    Book Your Strategy Call
                </Link>
            </section>
            
            <Footer />
        </main>
    );
}
