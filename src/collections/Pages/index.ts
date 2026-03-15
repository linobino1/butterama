import type { CollectionConfig } from 'payload'
import { slugify } from '@/util/slugify'
import { slugField } from 'payload'
import { lockMagicSlugs } from './hooks/lockMagicSlugs'
import { revalidatePage } from './hooks/revalidatePage'
import { ReleasesSection } from '@/blocks/ReleasesSection/config'
import { DefaultSection } from '@/blocks/DefaultSection/config'
import { IntroSection } from '@/blocks/IntroSection/config'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    read: () => true,
    // create: () => false,
    update: ({ req: { user } }) => Boolean(user),
    // delete: () => false,
  },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    listSearchableFields: ['title', 'titleNavigation', 'slug'],
  },
  defaultSort: ['-updatedAt'],
  versions: {
    drafts: {
      autosave: {
        interval: 1000,
      },
    },
  },
  hooks: {
    beforeValidate: [lockMagicSlugs],
    afterChange: [revalidatePage],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField({
      useAsSlug: 'title',
      position: 'sidebar',
      slugify,
    }),
    {
      name: 'sections',
      type: 'blocks',
      blocks: [DefaultSection, IntroSection, ReleasesSection],
      admin: {
        disableListColumn: true,
        disableListFilter: true,
      },
    },
  ],
}
