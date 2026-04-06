import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@iconify/react';

export default function Footer() {
    return (
        <footer
            className="bg-transparent text-white relative z-20 overflow-hidden"
        >
            {/* ── Main footer content ── */}
            <div className="border-t border-white/5 pt-10 sm:pt-16 pb-8 sm:pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">

                    {/* Three-column grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 mb-10 sm:mb-14 pb-10 sm:pb-14 border-b border-white/8">

                        {/* Left: Tagline */}
                        <div>
                            <h2
                                className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight"
                            >
                                Let&apos;s make something<br />
                                great{' '}
                                <span className="border-b-2 border-[#F2AF1B]/30 pb-0.5 text-[#F2AF1B]">work together?</span>
                            </h2>
                        </div>



                        {/* Right: Singapore + Contact */}
                        <div className="flex flex-col gap-6">
                            <div className="flex items-start justify-between gap-4">
                                <div className="group">
                                    <h4 className="text-xs font-bold text-[#F2AF1B] mb-4 tracking-widest uppercase">
                                        Bezaleel — India
                                    </h4>
                                    <p className="text-neutral-500 leading-relaxed text-sm group-hover:text-neutral-400 transition-colors duration-300">
                                        Sai Balaji Nagar - Part 2, Pallikaranai,<br />
                                        Chennai, TamilNadu, India
                                    </p>
                                </div>
                                <div className="flex gap-3 items-center flex-shrink-0 mt-1">
                                    {[
                                        { icon: 'ri:linkedin-fill', label: 'LinkedIn' },
                                        { icon: 'ri:instagram-line', label: 'Instagram' },
                                        { icon: 'ri:twitter-x-fill', label: 'X (Twitter)' },
                                        { icon: 'ri:facebook-fill', label: 'Facebook' }
                                    ].map((social) => (
                                        <a
                                            key={social.label}
                                            href="#"
                                            className="w-10 h-10 border border-white/10 rounded-md flex items-center justify-center text-neutral-500 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all duration-300"
                                            aria-label={social.label}
                                        >
                                            <Icon icon={social.icon} width={18} height={18} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <a
                                    href="tel:+917339692855"
                                    className="text-lg font-semibold text-white hover:text-[#F2AF1B] transition-colors duration-200"
                                >
                                    +91 733 969 2855
                                </a>
                                <a
                                    href="mailto:bezaleelaicreation@gmail.com"
                                    className="text-sm text-[#F2AF1B] hover:text-white hover:underline transition-all duration-200"
                                >
                                    bezaleelaicreation@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Bottom nav + copyright */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-0">
                        <nav className="flex flex-wrap gap-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-600">
                            {['Home', 'About', 'Work', 'Services', 'Blog', 'Contact'].map(item => {
                                const mapping: Record<string, string> = {
                                    Home: '/',
                                    About: '/about',
                                    Work: '/work',
                                    Services: '/#services',
                                    Blog: '/blog',
                                    Contact: '/contact'
                                };
                                return (
                                    <Link
                                        key={item}
                                        href={mapping[item]}
                                        className="hover:text-white transition-colors duration-200 relative group"
                                    >
                                        {item}
                                        <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#F2AF1B] transition-all duration-300 group-hover:w-full" />
                                    </Link>
                                );
                            })}
                        </nav>
                        <div className="text-[11px] text-neutral-700">
                            © 2025 Bezaleel is Proudly Powered by{' '}
                            <span className="text-neutral-500 font-medium underline decoration-dotted underline-offset-2">Intelligence</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── LARGE BRAND LOGO BANNER ── */}
            {/* Logo image on left + full-width stretched brand name SVG */}
            {/* <div
                className="relative w-full flex items-center overflow-hidden select-none"
                style={{ height: 'clamp(160px, 25vw, 380px)' }}
                aria-hidden="true"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    viewBox="0 0 900 240"
                    style={{
                        flex: 1,
                        height: '100%',
                        display: 'block',
                        overflow: 'visible',
                    }}
                >
                    <text
                        x="0"
                        y="210"
                        fontFamily="var(--font-space-grotesk), sans-serif"
                        fontWeight="800"
                        fontSize="230"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        letterSpacing="-4"
                        textLength="900"
                        lengthAdjust="spacingAndGlyphs"
                        style={{
                            opacity: 0.6,
                        }}
                    >
                        Bezaleel
                    </text>
                </svg>
            </div> */}
        </footer>
    );
}
