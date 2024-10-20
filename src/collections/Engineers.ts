import { defaultCollectionAccess } from '@/access/defaultCollectionAccess'
import { slugField } from '@/fields/slug'
import type { CollectionConfig } from 'payload'

export const Engineers: CollectionConfig = {
  slug: 'engineers',
  admin: {
    useAsTitle: 'name',
  },
  access: defaultCollectionAccess,
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'portrait',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'info',
      type: 'richText',
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        {
          name: 'email',
          type: 'text',
        },
        {
          name: 'linkedIn',
          type: 'text',
        },
        {
          name: 'instagram',
          type: 'text',
        },
      ],
    },
    slugField('name'),
  ],
}
