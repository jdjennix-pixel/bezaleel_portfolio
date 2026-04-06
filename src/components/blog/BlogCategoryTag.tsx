import React from 'react';

interface BlogCategoryTagProps {
    category: string;
}

export default function BlogCategoryTag({ category }: BlogCategoryTagProps) {
    return (
        <span className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-[#F2AF1B]/30 bg-[#F2AF1B]/10 text-[#F2AF1B] text-[8px] sm:text-[10px] md:text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
            {category}
        </span>
    );
}
