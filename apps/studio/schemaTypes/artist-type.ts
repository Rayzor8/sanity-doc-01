import {defineField, defineType} from 'sanity'
import {validateImageSize} from '../utils/validation-image'

export const artistType = defineType({
  name: 'artist',
  title: 'Artist',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (Rule) => Rule.required().min(2).max(50),
    }),
    defineField({
      name: 'description',
      type: 'text',
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'photo',
      type: 'image',
      validation: validateImageSize(1, true),
    }),
  ],
})
