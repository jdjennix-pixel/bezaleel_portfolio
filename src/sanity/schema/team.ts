import { defineField, defineType } from 'sanity';

export const teamMember = defineType({
    name: 'teamMember',
    title: 'Team Members',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'role',
            title: 'Role',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'avatar',
            title: 'Avatar',
            type: 'image',
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'bio',
            title: 'Bio',
            type: 'text',
            description: 'Short biography of the team member.',
        }),
        defineField({
            name: 'socials',
            title: 'Social Links',
            type: 'object',
            fields: [
                defineField({ name: 'linkedin', title: 'LinkedIn', type: 'url' }),
                defineField({ name: 'instagram', title: 'Instagram', type: 'url' }),
                defineField({ name: 'x', title: 'X', type: 'url' }),
            ],
        }),
        defineField({
            name: 'order',
            title: 'Order',
            type: 'number',
            description: 'Order in which the team member appears (lower numbers first).',
            initialValue: 0,
        }),
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'role',
            media: 'avatar',
        },
    },
});
