import { defaultCollectionAccess } from '@/access/defaultCollectionAccess'
import { slugField } from '@/fields/slug'
import type { CollectionConfig } from 'payload'

export const Releases: CollectionConfig = {
  slug: 'releases',
  admin: {
    useAsTitle: 'title',
  },
  access: defaultCollectionAccess,
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'year',
          type: 'number',
          required: true,
        },
      ],
    },
    {
      name: 'link',
      type: 'text',
    },
    {
      name: 'cover',
      type: 'upload',
      relationTo: 'media',
    },
    slugField('title'),
  ],
}
