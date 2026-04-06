import { defineField, defineType } from 'sanity';

export const brand = defineType({
    name: 'brand',
    title: 'Brands',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Brand Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'logo',
            title: 'Brand Logo',
            type: 'image',
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
            description: 'Upload an SVG or PNG with a transparent background.',
        }),
        defineField({
            name: 'websiteUrl',
            title: 'Website URL',
            type: 'url',
            description: 'Optional. Link to the brand\'s website.',
        }),
    ],
    preview: {
        select: {
            title: 'name',
            media: 'logo',
        },
    },
});
