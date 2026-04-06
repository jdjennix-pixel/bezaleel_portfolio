'use client';

import { urlForImage } from '@/sanity/lib/image';

interface Brand {
    _id: string;
    name: string;
    logo: any;
    websiteUrl?: string;
}

interface ClientMarqueeProps {
    brands?: Brand[];
}

export function ClientMarquee({ brands = [] }: ClientMarqueeProps) {
    if (!brands || brands.length === 0) return null;

    const BrandLogo = ({ brand }: { brand: Brand }) => (
        <div className="transition-all duration-300 cursor-pointer opacity-40 hover:opacity-100 grayscale hover:grayscale-0">
            {brand.websiteUrl ? (
                <a href={brand.websiteUrl} target="_blank" rel="noopener noreferrer">
                    <img
                        src={urlForImage(brand.logo).url()}
                        alt={brand.name}
                        className="h-20 sm:h-24 w-auto object-contain shrink-0"
                    />
                </a>
            ) : (
                <img
                    src={urlForImage(brand.logo).url()}
                    alt={brand.name}
                    className="h-20 sm:h-24 w-auto object-contain shrink-0"
                />
            )}
        </div>
    );

    return (
        <section className="w-full border-t border-white/10 bg-transparent py-5 sm:py-8 overflow-hidden flex flex-col justify-center">
            <div className="max-w-7xl mx-auto w-full px-6 mb-6 text-center">
                <p className="text-[10px] uppercase font-medium text-neutral-500 tracking-[0.2em]">
                    20+ Brands Trust Us
                </p>
            </div>
            <div className="relative w-full overflow-hidden mask-fade-x flex gap-12 sm:gap-20 lg:gap-32">
                <div className="flex items-center gap-12 sm:gap-20 lg:gap-32 animate-loop-scroll shrink-0 min-w-full justify-around">
                    <div className="flex items-center gap-12 sm:gap-20 lg:gap-32 transition-all duration-500">
                        {brands.map((brand) => (
                            <BrandLogo key={brand._id} brand={brand} />
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-12 sm:gap-20 lg:gap-32 animate-loop-scroll shrink-0 min-w-full justify-around" aria-hidden="true">
                    <div className="flex items-center gap-12 sm:gap-20 lg:gap-32 transition-all duration-500">
                        {brands.map((brand) => (
                            <BrandLogo key={`${brand._id}-clone`} brand={brand} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
