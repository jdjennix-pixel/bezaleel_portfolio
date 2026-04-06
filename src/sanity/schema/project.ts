import { defineField, defineType } from 'sanity';

export const project = defineType({
    name: 'project',
    title: 'Project',
    type: 'document',
    fields: [
        // ─── 1. CORE IDENTITY ────────────────────────────────────────────────
        defineField({
            name: 'title',
            title: 'Project Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'URL Slug',
            type: 'slug',
            options: { source: 'title' },
            validation: (Rule) => Rule.required(),
            description: 'Auto-generated from title. Click "Generate" after setting the title.',
        }),
        defineField({
            name: 'company',
            title: 'Company / Client Name',
            type: 'string',
            description: 'Shown on preview cards across the site.',
        }),
        defineField({
            name: 'year',
            title: 'Year',
            type: 'string',
            initialValue: () => new Date().getFullYear().toString(),
        }),
        defineField({
            name: 'timeline',
            title: 'Timeline (in weeks)',
            type: 'string',
            description: 'Enter just the number (e.g. "4")',
        }),
        defineField({
            name: 'services',
            title: 'Services (Tags)',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' },
        }),
        defineField({
            name: 'websiteUrl',
            title: 'Live Website URL',
            type: 'url',
            description: 'Optional. If empty, the "Live Website" button will not be shown.',
        }),

        // ─── 2. COPY ─────────────────────────────────────────────────────────
        defineField({
            name: 'headline',
            title: 'Project Headline',
            type: 'string',
            description: 'One punchy sentence shown under the hero title.',
        }),
        defineField({
            name: 'overview',
            title: 'Project Overview',
            type: 'text',
            rows: 5,
            description: 'Shown in the "Project Overview" section.',
        }),
        defineField({
            name: 'challenges',
            title: 'The Challenges',
            type: 'text',
            rows: 4,
            description: 'Shown in "The Challenges" section.',
        }),
        defineField({
            name: 'impact',
            title: 'The Impact',
            type: 'text',
            rows: 4,
            description: 'Shown in "The Impact" section.',
        }),

        // ─── 3. HERO MEDIA ───────────────────────────────────────────────────
        defineField({
            name: 'heroMedia',
            title: 'Hero Image',
            type: 'image',
            options: { hotspot: true },
            description: 'Full-width image (1920x1080px). This is the PRIMARY preview image for all cards across the site.',
        }),
        defineField({
            name: 'heroVideo',
            title: 'Hero Video / GIF / SVG',
            type: 'file',
            description: 'Upload MP4, GIF, or SVG (1920x1080px). If present, this plays instead of the hero image.',
            options: {
                accept: 'video/mp4,image/gif,image/svg+xml'
            }
        }),

        // ─── 4. DESIGN PROCESS ───────────────────────────────────────────────
        defineField({
            name: 'stage1',
            title: '01. Research — Hours & Tags',
            type: 'object',
            fields: [
                { name: 'hours', type: 'string', title: 'Time (e.g. "10 hrs")' },
                { name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
            ],
            options: { columns: 2 }
        }),
        defineField({
            name: 'stage2',
            title: '02. Strategy — Hours & Tags',
            type: 'object',
            fields: [
                { name: 'hours', type: 'string', title: 'Time (e.g. "14 hrs")' },
                { name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
            ],
            options: { columns: 2 }
        }),
        defineField({
            name: 'stage3',
            title: '03. Design & Dev — Hours & Tags',
            type: 'object',
            fields: [
                { name: 'hours', type: 'string', title: 'Time (e.g. "48 hrs")' },
                { name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
            ],
            options: { columns: 2 }
        }),

        // ─── 5. BRAND GRID IMAGES (50/50) ────────────────────────────────────
        defineField({
            name: 'gridImage1',
            title: 'Brand Grid — Left Image',
            type: 'image',
            options: { hotspot: true },
            description: 'Left image in the 50/50 grid. Recommended: 1200x1200px.',
        }),
        defineField({
            name: 'gridImage2',
            title: 'Brand Grid — Right Image',
            type: 'image',
            options: { hotspot: true },
            description: 'Right image in the 50/50 grid. Recommended: 1200x1200px.',
        }),

        // ─── 6. METRICS ──────────────────────────────────────────────────────
        defineField({
            name: 'metricsImage',
            title: 'Metrics Section — Left Image',
            type: 'image',
            options: { hotspot: true },
            description: 'Vertical image (800x1000px) shown next to results.',
        }),
        defineField({
            name: 'metricsPoint1',
            title: 'Metric 1',
            type: 'object',
            fields: [
                { name: 'value', type: 'string', title: 'Value (e.g. "3×" or "40%")' },
                { name: 'label', type: 'string', title: 'Description' },
            ],
        }),
        defineField({
            name: 'metricsPoint2',
            title: 'Metric 2',
            type: 'object',
            fields: [
                { name: 'value', type: 'string', title: 'Value' },
                { name: 'label', type: 'string', title: 'Description' },
            ],
        }),
        defineField({
            name: 'metricsPoint3',
            title: 'Metric 3',
            type: 'object',
            fields: [
                { name: 'value', type: 'string', title: 'Value' },
                { name: 'label', type: 'string', title: 'Description' },
            ],
        }),

        // ─── 7. RESPONSIVE SHOWCASE ──────────────────────────────────────────
        defineField({
            name: 'responsiveScreens',
            title: 'Responsive Showcase Images (Max 5)',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
            validation: Rule => Rule.max(5),
            description: 'Upload mobile screens (1125x2436px) for the horizontal marquee.',
        }),

        // ─── 8. PREVIEW THUMBNAIL ────────────────────────────────────────────
        defineField({
            name: 'image',
            title: 'Impact Section Image',
            type: 'image',
            options: { hotspot: true },
            description: 'Shown in "The Impact" section. Recommended: 1200x800px.',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'company',
            media: 'heroMedia',
        },
    },
});
