import { defaultCollectionAccess } from '@/access/defaultCollectionAccess'
import type { CollectionConfig } from 'payload'

export const Artworks: CollectionConfig = {
  slug: 'artworks',
  access: defaultCollectionAccess,
  upload: true,
  fields: [],
  admin: {
    group: 'Uploads',
  },
}
