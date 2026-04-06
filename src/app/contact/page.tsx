'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { Icon } from '@iconify/react';
import toast, { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import ChatbotWidget from '@/components/ChatbotWidget';

// ── CONSTANTS ──────────────────────────────────────────────────

const COUNTRIES = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
    "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic",
    "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
    "Fiji", "Finland", "France",
    "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guyana",
    "Haiti", "Honduras", "Hungary",
    "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy",
    "Jamaica", "Japan", "Jordan",
    "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan",
    "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
    "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
    "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway",
    "Oman",
    "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar",
    "Romania", "Russia", "Rwanda",
    "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
    "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
    "Vanuatu", "Vatican City", "Venezuela", "Vietnam",
    "Yemen",
    "Zambia", "Zimbabwe"
];

const COMPANY_TYPES = ["SaaS", "E-commerce", "Agency", "Enterprise", "Startup", "Non-Profit", "Other"];

const SOCIAL_LINKS = [
    { icon: "ri:linkedin-fill", href: "https://linkedin.com", label: "LinkedIn" },
    { icon: "ri:instagram-line", href: "https://instagram.com", label: "Instagram" },
    { icon: "ri:twitter-x-fill", href: "https://x.com", label: "Twitter" },
    { icon: "ri:facebook-fill", href: "https://facebook.com", label: "Facebook" }
];

// ── CUSTOM SELECT COMPONENT ────────────────────────────────────

interface SelectProps {
    label: string;
    options: string[];
    value: string;
    onChange: (val: string) => void;
    placeholder: string;
    searchable?: boolean;
}

const CustomSelect = ({ label, options, value, onChange, placeholder, searchable = false }: SelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);

    const filteredOptions = searchable 
        ? options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()))
        : options;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="space-y-3 relative" ref={dropdownRef}>
            <label className="text-[10px] uppercase tracking-widest text-[#F2AF1B] font-bold">{label}</label>
            <div 
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full bg-transparent border-b border-white/10 py-3 text-white flex justify-between items-center cursor-pointer transition-colors ${isOpen ? 'border-[#F2AF1B]' : ''}`}
            >
                <span className={value ? 'text-white' : 'text-neutral-400'}>
                    {value || placeholder}
                </span>
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="14" height="14" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className={`text-neutral-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                >
                    <path d="m6 9 6 6 6-6"/>
                </svg>
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full mt-2 bg-[#0A0A0B] border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
                    {searchable && (
                        <div className="p-3 border-b border-white/5 bg-white/[0.02]">
                            <input 
                                autoFocus
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search here..."
                                className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[#F2AF1B]/50"
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                    )}
                    <div className="max-h-64 overflow-y-auto custom-scrollbar">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map(option => (
                                <div 
                                    key={option}
                                    onClick={() => {
                                        onChange(option);
                                        setIsOpen(false);
                                        setSearch("");
                                    }}
                                    className={`px-5 py-3 text-sm cursor-pointer transition-colors hover:bg-[#F2AF1B]/10 hover:text-[#F2AF1B] ${option === value ? 'bg-[#F2AF1B]/20 text-[#F2AF1B] font-bold' : 'text-neutral-300'}`}
                                >
                                    {option}
                                </div>
                            ))
                        ) : (
                            <div className="px-5 py-4 text-sm text-neutral-500 italic">No results found</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

// ── PAGE COMPONENT ─────────────────────────────────────────────

export default function ContactPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        country: "",
        companyType: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.firstName || !formData.email || !formData.message) {
            toast.error("Please fill in all required fields.");
            return;
        }

        setIsSubmitting(true);
        const loadingToast = toast.loading("Sending your message...");

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                toast.success("Message sent successfully! We'll get back to you soon.", { id: loadingToast });
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    country: "",
                    companyType: "",
                    message: ""
                });
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again later.", { id: loadingToast });
            console.error("Submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#030303]">
            <Toaster position="bottom-right" toastOptions={{
                style: {
                    background: '#111',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.1)',
                },
                success: {
                    iconTheme: {
                        primary: '#F2AF1B',
                        secondary: '#000',
                    },
                },
            }} />
            <Navbar />

            {/* ── HERO ───────────────────────────────────────────────────── */}
            <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 md:px-6 relative overflow-hidden">
                <div className="max-w-7xl mx-auto border-t border-white/[0.05] pt-12 relative z-10 w-full">
                    <AnimateOnScroll>
                        <div className="flex items-center w-full mb-8 md:mb-12">
                            <h2 className="text-sm md:text-base font-bold text-white uppercase tracking-[0.3em] shrink-0">
                                Contact Us
                            </h2>
                            <div className="h-[1px] bg-gradient-to-r from-white/20 via-white/5 to-transparent flex-grow mx-6" />
                            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-neutral-500">
                                <MessageSquare width={18} height={18} />
                            </div>
                        </div>
                    </AnimateOnScroll>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
                        <AnimateOnScroll>
                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1] md:leading-none uppercase">
                                Let&apos;s build<br />something<br /><span className="text-[#F2AF1B]">extraordinary</span>
                            </h1>
                        </AnimateOnScroll>
                        <div className="lg:pt-16">
                            <AnimateOnScroll delay={100}>
                                <p className="text-sm sm:text-base md:text-lg text-neutral-400 max-w-lg font-normal leading-relaxed">
                                    Whether you have a specific project in mind or just want to explore how AI can transform your business, we&apos;re here to help you scale.
                                </p>
                            </AnimateOnScroll>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CONTACT FORM SECTION ───────────────────────────────────── */}
            <section className="pb-32 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                        
                        {/* Left: Contact Info */}
                        <div className="lg:col-span-4 space-y-12">
                            <AnimateOnScroll delay={100}>
                                <div className="space-y-12">
                                    <div className="group">
                                        <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#F2AF1B] font-bold mb-4 opacity-70">Email us</h3>
                                        <a href="mailto:bezaleelaicreation@gmail.com" className="text-xl md:text-2xl text-white hover:text-[#F2AF1B] transition-colors font-medium">
                                            bezaleelaicreation@gmail.com
                                        </a>
                                    </div>
                                    <div className="group">
                                        <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#F2AF1B] font-bold mb-4 opacity-70">Call us</h3>
                                        <a href="tel:+917339692855" className="text-xl md:text-2xl text-white hover:text-[#F2AF1B] transition-colors font-medium">
                                            +91 733 969 2855
                                        </a>
                                    </div>
                                    <div className="group">
                                        <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#F2AF1B] font-bold mb-4 opacity-70">Our Headquarters</h3>
                                        <p className="text-xl md:text-2xl text-white/80 font-medium leading-tight">
                                            Sai Balaji Nagar - Part 2, Pallikaranai,<br />
                                            Chennai, TamilNadu, India
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#F2AF1B] font-bold mb-6 opacity-70">Follow us</h3>
                                        <div className="flex gap-4">
                                            {SOCIAL_LINKS.map((social, index) => (
                                                <a 
                                                    key={index}
                                                    href={social.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-[#F2AF1B] hover:border-[#F2AF1B]/40 hover:bg-[#F2AF1B]/5 transition-all duration-300"
                                                    aria-label={social.label}
                                                >
                                                    <Icon icon={social.icon} className="w-5 h-5" />
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        </div>

                        {/* Right: Form */}
                        <div className="lg:col-span-8">
                            <AnimateOnScroll delay={200}>
                                <div className="bg-[#0A0A0B] border border-white/[0.05] rounded-[2rem] p-6 md:p-12 relative overflow-hidden backdrop-blur-sm">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#F2AF1B] opacity-[0.03] blur-[80px] rounded-full pointer-events-none -mr-32 -mt-32" />
                                    
                                    <form className="space-y-12 relative z-10" onSubmit={handleSubmit}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                                            <div className="space-y-2 group">
                                                <label className="text-[10px] uppercase tracking-widest text-[#F2AF1B] font-bold">First Name*</label>
                                                <input 
                                                    type="text" 
                                                    placeholder="Jane"
                                                    required
                                                    value={formData.firstName}
                                                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                                                    className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-[#F2AF1B] transition-colors appearance-none text-lg"
                                                />
                                            </div>
                                            <div className="space-y-2 group">
                                                <label className="text-[10px] uppercase tracking-widest text-[#F2AF1B] font-bold">Last Name</label>
                                                <input 
                                                    type="text" 
                                                    placeholder="Smith"
                                                    value={formData.lastName}
                                                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                                                    className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-[#F2AF1B] transition-colors appearance-none text-lg"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2 group">
                                            <label className="text-[10px] uppercase tracking-widest text-[#F2AF1B] font-bold">How can we reach you?*</label>
                                            <input 
                                                type="email" 
                                                placeholder="jane@company.com"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-[#F2AF1B] transition-colors appearance-none text-lg"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                                            <CustomSelect 
                                                label="Where are you from?"
                                                options={COUNTRIES}
                                                value={formData.country}
                                                onChange={(val) => setFormData({...formData, country: val})}
                                                placeholder="Select your country..."
                                                searchable={true}
                                            />
                                            <CustomSelect 
                                                label="Type of company?"
                                                options={COMPANY_TYPES}
                                                value={formData.companyType}
                                                onChange={(val) => setFormData({...formData, companyType: val})}
                                                placeholder="Select Category"
                                            />
                                        </div>

                                        <div className="space-y-2 group">
                                            <label className="text-[10px] uppercase tracking-widest text-[#F2AF1B] font-bold">Message*</label>
                                            <textarea 
                                                rows={4}
                                                required
                                                placeholder="Tell us about your project or goals..."
                                                value={formData.message}
                                                onChange={(e) => setFormData({...formData, message: e.target.value})}
                                                className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-[#F2AF1B] transition-colors resize-none appearance-none text-lg leading-relaxed"
                                            />
                                        </div>

                                        <div className="pt-6">
                                            <button 
                                                type="submit"
                                                disabled={isSubmitting}
                                                className={`btn-gold w-full md:w-auto h-16 px-14 text-sm uppercase tracking-[0.2em] font-bold group flex items-center justify-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                            >
                                                {isSubmitting ? 'Sending...' : 'Submit Now'}
                                                {!isSubmitting && <Send width={16} height={16} className="ml-2 group-hover:translate-x-1 transition-transform" />}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </AnimateOnScroll>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <ChatbotWidget />
        </div>
    );
}
