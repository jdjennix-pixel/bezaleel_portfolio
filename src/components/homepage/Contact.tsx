'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';
import { Icon } from '@iconify/react';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { toast } from 'react-hot-toast';

const SERVICES = ['AI Integration', 'Web Development', 'Mobile App', 'Consulting'];

export function Contact() {
    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        email: '',
        message: ''
    });

    const toggleService = (service: string) => {
        setSelectedServices((prev: string[]) =>
            prev.includes(service) ? prev.filter((s: string) => s !== service) : [...prev, service]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const toastId = toast.loading('Sending your message...');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    services: selectedServices
                }),
            });

            if (response.ok) {
                toast.success('Message sent successfully! We\'ll get back to you soon.', { id: toastId });
                setFormData({ firstName: '', email: '', message: '' });
                setSelectedServices([]);
            } else {
                toast.error('Failed to send message. Please try again.', { id: toastId });
            }
        } catch (error) {
            toast.error('An error occurred. Please try again later.', { id: toastId });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="bg-[#030303] overflow-hidden relative z-10">

            {/* ── 2-Column Contact Area ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32">
                <AnimateOnScroll>
                    <div className="flex items-center w-full mb-12 sm:mb-20">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight shrink-0">
                            Let's <span className="text-[#F2AF1B]">Work Together</span>
                        </h2>
                        <div className="h-[1px] bg-gradient-to-r from-white/10 to-white/5 flex-grow mx-3 sm:mx-6" />
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                            <Mail width={20} height={20} />
                        </div>
                    </div>
                </AnimateOnScroll>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24">

                    {/* Left: Info */}
                    <AnimateOnScroll delay={100}>
                        <p className="text-neutral-400 text-base sm:text-lg leading-relaxed mb-8 sm:mb-12 max-w-sm">
                            Tell us about your project. We typically respond within 24 hours to schedule a discovery session.
                        </p>
                        <div className="flex flex-col gap-8">
                            <div className="flex flex-col gap-4">
                                <a
                                    href="mailto:bezaleelaicreation@gmail.com"
                                    className="flex items-center gap-4 text-white/70 hover:text-[#F2AF1B] transition-colors group"
                                >
                                    <div className="w-10 h-10 border border-white/10 rounded-md flex items-center justify-center group-hover:border-[#F2AF1B]/30 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                                    </div>
                                    <span className="text-base font-medium">bezaleelaicreation@gmail.com</span>
                                </a>
                                <a
                                    href="tel:+917339692855"
                                    className="flex items-center gap-4 text-white/70 hover:text-[#F2AF1B] transition-colors group"
                                >
                                    <div className="w-10 h-10 border border-white/10 rounded-md flex items-center justify-center group-hover:border-[#F2AF1B]/30 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" /></svg>
                                    </div>
                                    <span className="text-base font-medium">+91 733 969 2855</span>
                                </a>
                                <div className="flex items-center gap-4 text-white/70 group">
                                    <div className="w-10 h-10 border border-white/10 rounded-md flex items-center justify-center shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                                    </div>
                                    <span className="text-base font-medium">Sai Balaji Nagar - Part 2, Pallikaranai, Chennai</span>
                                </div>
                            </div>

                            {/* Social Media Row */}
                            <div className="pt-4 border-t border-white/5 space-y-4">
                                <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold ml-1">Follow our journey</span>
                                <div className="flex gap-3 items-center">
                                    {[
                                        { icon: 'ri:linkedin-fill', label: 'LinkedIn' },
                                        { icon: 'ri:instagram-line', label: 'Instagram' },
                                        { icon: 'ri:twitter-x-fill', label: 'X (Twitter)' },
                                        { icon: 'ri:facebook-fill', label: 'Facebook' }
                                    ].map((social) => (
                                        <a
                                            key={social.label}
                                            href="#"
                                            className="w-12 h-12 border border-white/10 rounded-xl flex items-center justify-center text-neutral-500 hover:text-[#F2AF1B] hover:border-[#F2AF1B]/30 hover:bg-[#F2AF1B]/5 transition-all duration-300"
                                            aria-label={social.label}
                                        >
                                            <Icon icon={social.icon} width={20} height={20} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </AnimateOnScroll>

                    {/* Right: Form in Card */}
                    <AnimateOnScroll delay={200}>
                        <div className="relative group">
                            {/* Decorative background glow */}
                            <div className="absolute -inset-4 bg-[#F2AF1B]/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none rounded-[3rem]" />

                            <div className="relative bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 p-8 sm:p-12 rounded-[2.5rem] shadow-2xl overflow-hidden">
                                {/* Subtle inner glow */}
                                <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#F2AF1B]/5 blur-[50px] rounded-full pointer-events-none" />

                                <form onSubmit={handleSubmit} className="flex flex-col gap-8 relative z-10">
                                    {/* Name + Email row */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                                        <div className="flex flex-col gap-2.5">
                                            <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold ml-1">First Name*</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="John"
                                                value={formData.firstName}
                                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F2AF1B]/50 transition-all text-base appearance-none"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2.5">
                                            <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold ml-1">Email Address*</label>
                                            <input
                                                required
                                                type="email"
                                                placeholder="john@company.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F2AF1B]/50 transition-all text-base appearance-none"
                                            />
                                        </div>
                                    </div>

                                    {/* Service Interest */}
                                    <div className="flex flex-col gap-3.5">
                                        <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold ml-1">Service Interest</label>
                                        <div className="flex flex-wrap gap-2.5">
                                            {SERVICES.map(service => (
                                                <button
                                                    key={service}
                                                    type="button"
                                                    onClick={() => toggleService(service)}
                                                    className={`px-5 py-2.5 rounded-full border text-sm transition-all duration-300 ${selectedServices.includes(service)
                                                        ? 'border-[#F2AF1B] text-[#F2AF1B] bg-[#F2AF1B]/10'
                                                        : 'border-white/10 text-neutral-400 hover:border-white/30 hover:text-white bg-white/5'
                                                        }`}
                                                >
                                                    {service}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Project Details */}
                                    <div className="flex flex-col gap-2.5">
                                        <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold ml-1">Project Details*</label>
                                        <textarea
                                            required
                                            rows={4}
                                            placeholder="Tell us about your goals..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 text-white placeholder-neutral-600 focus:outline-none focus:border-[#F2AF1B]/50 transition-all text-base resize-none appearance-none"
                                        />
                                    </div>

                                    <div className="pt-2">
                                        <button
                                            disabled={isSubmitting}
                                            type="submit"
                                            className="btn-gold w-full sm:w-auto h-14 px-10 flex items-center justify-center gap-3 group/btn transition-all disabled:opacity-50"
                                        >
                                            <span>
                                                {isSubmitting ? 'Sending...' : 'Send Message'}
                                            </span>
                                            <Icon
                                                icon="solar:arrow-right-linear"
                                                className="transition-transform group-hover/btn:translate-x-1"
                                                width={20}
                                            />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>

            {/* ── Large "work together" Banner ── */}
            <div className="relative w-full overflow-hidden py-10 sm:py-16 md:py-24 select-none border-y border-white/5 bg-[#0a0a0a]">
                <div className="relative w-full flex justify-center items-center">
                    {/* Circular Badge - Positioned relative to the "k" junction */}
                    <div
                        className="absolute left-[36%] md:left-[36.5%] top-1/2 -translate-y-1/2 z-20 w-[7vw] h-[7vw] max-w-40 max-h-40 rounded-full bg-[#111111] border border-white/10 hidden md:flex items-center justify-center translate-x-[-50%]"
                        style={{ boxShadow: '0 0 60px rgba(0,0,0,1)' }}
                    >
                        {/* Circular text */}
                        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin-slow">
                            <defs>
                                <path id="circlePath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                            </defs>
                            <text className="fill-neutral-400 font-bold" fontSize="13" letterSpacing="3">
                                {/* @ts-ignore - 'side' is a valid SVG2 attribute but missing in React SVG types */}
                                <textPath href="#circlePath" side="right" startOffset="0%">AI * POWERED * AGENCY *</textPath>
                            </text>
                        </svg>
                        {/* Centre number */}
                        <span className="text-white font-bold text-[2.5vw] md:text-3xl z-10">1</span>
                    </div>

                    <h2
                        className="font-bold leading-none tracking-[-0.05em] whitespace-nowrap text-[15vw] !text-[15vw] font-sans flex items-center w-full justify-center"
                    >
                        <span className="text-white">work</span>
                        <span className="text-[#F2AF1B] ml-[0.1em]">together</span>
                    </h2>
                </div>
            </div>
        </section>
    );
}
