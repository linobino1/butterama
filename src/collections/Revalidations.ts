import type { CollectionConfig } from 'payload'

export const Revalidations: CollectionConfig = {
  slug: 'revalidations',
  admin: {
    hidden: true,
  },
  timestamps: false,
  fields: [
    {
      name: 'path',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'date',
      type: 'date',
      required: true,
    },
  ],
}
