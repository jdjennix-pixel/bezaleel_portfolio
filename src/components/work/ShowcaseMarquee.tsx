'use client';

import { motion } from 'framer-motion';
import { urlForImage } from '@/sanity/lib/image';

interface ShowcaseMarqueeProps {
  screens: any[];
  title: string;
}

export function ShowcaseMarquee({ screens, title }: ShowcaseMarqueeProps) {
  return (
    <section className="mb-20 md:mb-32 lg:mb-40 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 md:mb-12">
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white font-bebas text-center md:text-left">
          {title}
        </h2>
      </div>

      <div className="relative flex overflow-hidden group py-12">
        <motion.div
           className="flex gap-12 md:gap-20 lg:gap-32 w-max px-12"
           animate={{
             x: [0, '-50%'],
           }}
           transition={{
             duration: 30,
             ease: "linear",
             repeat: Infinity,
           }}
           whileHover={{ animationPlayState: 'paused' }}
        >
          {/* Double the items for seamless loop */}
          {[...screens, ...screens].map((screen, sIdx) => (
            <div key={sIdx} className="shrink-0">
              <div className="w-[150px] md:w-[220px] lg:w-[260px] group/item">
                <div className="relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-white/10 bg-[#0d0d0d] transition-all duration-700 group-hover/item:border-white/30 group-hover/item:scale-[1.02]">
                  {screen && (
                    <img
                      src={urlForImage(screen).url()}
                      alt={`Screen ${sIdx}`}
                      className="w-full h-auto block"
                    />
                  )}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 md:w-24 h-4 md:h-6 bg-black rounded-b-xl md:rounded-b-2xl z-20 border-x border-b border-white/5 opacity-80" />
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Gradient Fades */}
        <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}
