'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const navRef = useRef<HTMLElement>(null);
    const logoRef = useRef<HTMLAnchorElement>(null);
    const linksRef = useRef<HTMLAnchorElement[]>([]);
    const ctaRef = useRef<HTMLDivElement>(null);

    const toggleMenu = () => {
        setIsOpen((prev) => !prev);
        document.body.style.overflow = !isOpen ? 'hidden' : 'auto';
    };

    const closeMenu = () => {
        setIsOpen(false);
        document.body.style.overflow = 'auto';
    };

    useEffect(() => {
        // Start hidden
        gsap.set(navRef.current, { opacity: 0 });
        gsap.set(logoRef.current, { opacity: 0, y: -10 });
        gsap.set(linksRef.current, { opacity: 0, y: -8 });
        gsap.set(ctaRef.current, { opacity: 0, y: -8 });

        const onDone = () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            tl.to(navRef.current, { opacity: 1, duration: 0.35 });
            tl.to(logoRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, '-=0.15');
            tl.to(linksRef.current, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 }, '-=0.25');
            tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'back.out(1.5)' }, '-=0.3');
        };

        window.addEventListener('bezaleel:loadingDone', onDone);
        return () => window.removeEventListener('bezaleel:loadingDone', onDone);
    }, []);

    const navLinks = [
        { href: '/about', label: 'About' },
        { href: '/work', label: 'Work' },
        { href: '/#process', label: 'Process' },
        { href: '/#services', label: 'Services' },
        { href: '/blog', label: 'Blog' },
        { href: '/contact', label: 'Contact' },
    ];

    return (
        <>
            <nav
                ref={navRef}
                className={`fixed top-0 left-0 right-0 z-[110] font-sans transition-all duration-300 ${
                    isOpen ? 'bg-transparent border-none' : 'bg-black/30 backdrop-blur-xl border-b border-white/5'
                }`}
            >
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        ref={logoRef}
                        href="/"
                        className={`flex items-center gap-2 group transition-opacity duration-300 ${isOpen ? 'opacity-0 pointer-events-none' : ''}`}
                    >
                        <div className="relative w-10 h-10 flex items-center justify-center">
                            <Image
                                id="nav-logo-target"
                                src="/images/logo.png"
                                alt="Bezaleel Creation Logo"
                                width={40}
                                height={40}
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white">
                            Bezaleel <span className="text-gold-primary">Creation</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link, i) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                ref={(el) => { if (el) linksRef.current[i] = el; }}
                                className="text-sm text-neutral-400 hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* CTA + Hamburger */}
                    <div className="flex items-center gap-4">
                        <div
                            ref={ctaRef}
                            className={`hidden sm:block transition-opacity duration-300 ${isOpen ? 'opacity-0 pointer-events-none' : ''}`}
                        >
                            <Link href="/contact" className="btn-primary h-11 px-6 group">
                                <span>Book Strategy Call</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                                    className="w-4 h-4 transition-transform group-hover:translate-x-1">
                                    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                        <button
                            onClick={toggleMenu}
                            className={`hamburger lg:hidden ${isOpen ? 'open' : ''}`}
                            id="mobile-toggle"
                            aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
                        >
                            <span /><span /><span />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Overlay */}
            <div className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`} id="mobile-menu">
                <Link href="/" className="mobile-nav-link" style={{ transitionDelay: '0.1s' }} onClick={closeMenu}>Home</Link>
                {navLinks.map((link, i) => (
                    <Link key={link.href} href={link.href} className="mobile-nav-link"
                        style={{ transitionDelay: `${(i + 2) * 0.1}s` }} onClick={closeMenu}>
                        {link.label}
                    </Link>
                ))}
                <Link href="/contact" className="mobile-nav-link mt-8 btn-primary px-8 py-4 group"
                    style={{ transitionDelay: '0.8s', fontSize: '1.25rem' }} onClick={closeMenu}>
                    <span>Book Strategy Call</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                        className="w-6 h-6 transition-transform group-hover:translate-x-1">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </>
    );
}
