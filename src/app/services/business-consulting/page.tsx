import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Elite Business & Technical Consulting | Bezaleel Creation',
    description: 'Strategic technical advisory to bridge the gap between ambitious business goals and elite technical execution. Protect your investments and scale safely.',
    openGraph: {
        title: 'Business & Technical Consulting | Bezaleel Creation',
        description: 'Elite guidance for founders scaling digital products.',
    }
};

export default function BusinessConsulting() {
    return (
        <main className="min-h-screen bg-[#030303] text-white selection:bg-[#F2AF1B] selection:text-black">
            <Navbar />
            
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F2AF1B] opacity-[0.03] blur-[100px] rounded-full -z-10" />
                
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 max-w-4xl">
                    Bridge the Gap Between <span className="text-[#F2AF1B]">Vision and Execution</span>.
                </h1>
                
                <p className="text-lg text-neutral-400 max-w-2xl mb-10 leading-relaxed">
                    Most technical projects fail not because of bad code, but because of bad strategy. We act as your fractional CTO and technical advisory board to ensure your investments yield massive returns.
                </p>
                
                <Link href="/contact" className="btn-gold h-14 px-8 font-bold text-base shadow-[0_0_40px_rgba(242,175,27,0.3)]">
                    Book Advisory Session
                </Link>
            </section>

            <section className="py-20 bg-neutral-900/40 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Avoid the Million Dollar Mistake.</h2>
                            <p className="text-neutral-400 mb-6 leading-relaxed">
                                Choosing the wrong technology stack, hiring the wrong agency, or building features your users don't want can bankrupt a project. 
                            </p>
                            <ul className="space-y-4 text-neutral-400">
                                <li className="flex items-center gap-3"><span className="text-[#F2AF1B]">✓</span> System Architecture Audits</li>
                                <li className="flex items-center gap-3"><span className="text-[#F2AF1B]">✓</span> Codebase Reviews & Rescue</li>
                                <li className="flex items-center gap-3"><span className="text-[#F2AF1B]">✓</span> Vendor Vetting & Management</li>
                                <li className="flex items-center gap-3"><span className="text-[#F2AF1B]">✓</span> Go-to-Market Technical Strategy</li>
                            </ul>
                        </div>
                        <div className="bg-[#0a0a0a] border border-[#F2AF1B]/20 rounded-2xl p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F2AF1B] opacity-10 blur-3xl" />
                            <h3 className="text-xl font-bold text-white mb-4">Fractional CTO Services</h3>
                            <p className="text-neutral-400 mb-6 text-sm">Get C-level technical leadership without the $250k+ salary. We align your business objectives with scalable technical realities.</p>
                            <Link href="/contact" className="text-[#F2AF1B] font-bold text-sm tracking-wide lowercase hover:underline">Apply for Partnership -></Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
