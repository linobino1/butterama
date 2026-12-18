import { defaultCollectionAccess } from '@/access/defaultCollectionAccess'
import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: defaultCollectionAccess,
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
  ],
  upload: true,
  admin: {
    group: 'Uploads',
  },
}
