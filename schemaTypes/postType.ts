// schemas/post.ts
import {defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons'

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    // --- Basic Information ---
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().error('A title is required.'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required().error('A slug is required.'),
    }),

    // --- Content ---
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'Important for SEO and accessibility.',
          validation: (rule) => rule.required(),
        },
      ],
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Heading 2', value: 'h2'},
            {title: 'Heading 3', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
              {title: 'Underline', value: 'underline'},
              {title: 'Strike', value: 'strike-through'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [{name: 'href', type: 'url', title: 'URL'}],
              },
              {
                name: 'color',
                type: 'object',
                title: 'Color',
                fields: [{name: 'hex', type: 'string', title: 'Color HEX Code'}],
              },
            ],
          },
        },
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {name: 'alt', type: 'string', title: 'Alternative text', validation: rule => rule.required()},
            {name: 'caption', type: 'string', title: 'Caption'},
          ],
        },
      ],
    }),

    // --- Metadata (Simplified) ---
    defineField({
      name: 'author',
      title: 'Author Name',
      type: 'string', // Changed from 'reference' to a simple text field
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags', // Renamed from 'categories'
      title: 'Tags / Categories',
      type: 'array',
      of: [{type: 'string'}], // Changed from 'reference' to an array of strings
      options: {
        layout: 'tags', // This provides a nice UI for entering tags
      },
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at (Date of Create)',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at (Date of Update)',
      type: 'datetime',
      description: 'Update this field manually when you make changes.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author', // Changed from 'author.name' to just 'author'
      media: 'mainImage',
    },
    prepare(selection) {
      const {author} = selection
      return {...selection, subtitle: author && `by ${author}`}
    },
  },
})