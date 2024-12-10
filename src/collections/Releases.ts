import { defaultCollectionAccess } from '@/access/defaultCollectionAccess'
import { slugField } from '@/fields/slug'
import { revalidateSite } from '@/util/revalidateSite'
import type { CollectionConfig } from 'payload'

export const Releases: CollectionConfig = {
  slug: 'releases',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'artist', 'year'],
  },
  defaultSort: '-year',
  // defaultSort Jahr, Title
  access: defaultCollectionAccess,
  hooks: {
    afterChange: [revalidateSite],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'artist',
          type: 'text',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'format',
          type: 'select',
          options: [
            { label: 'Single', value: 'single' },
            { label: 'LP', value: 'lp' },
            { label: 'EP', value: 'ep' },
            { label: 'Video', value: 'video' },
          ],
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
      name: 'artwork',
      type: 'upload',
      relationTo: 'artworks',
      required: true,
    },
    {
      name: 'info',
      type: 'group',
      fields: [
        {
          name: 'writtenBy',
          type: 'relationship',
          relationTo: 'engineers',
          hasMany: true,
        },
        {
          name: 'performedBy',
          type: 'relationship',
          relationTo: 'engineers',
          hasMany: true,
        },
        {
          name: 'producedBy',
          type: 'relationship',
          relationTo: 'engineers',
          hasMany: true,
        },
        {
          name: 'recordedBy',
          type: 'relationship',
          relationTo: 'engineers',
          hasMany: true,
        },
        {
          name: 'mixedBy',
          type: 'relationship',
          relationTo: 'engineers',
          hasMany: true,
        },
        {
          name: 'masteredBy',
          type: 'relationship',
          relationTo: 'engineers',
          hasMany: true,
        },
        {
          name: 'additionalRecordingsBy',
          type: 'relationship',
          relationTo: 'engineers',
          hasMany: true,
        },
        {
          name: 'additionalMixingBy',
          type: 'relationship',
          relationTo: 'engineers',
          hasMany: true,
        },
      ],
    },
    slugField('title'),
  ],
}
