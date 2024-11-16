import { revalidateSite } from '@/util/revalidateSite'
import { HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { GlobalConfig } from 'payload'

export const LandingPage: GlobalConfig = {
  slug: 'landingPage',
  hooks: {
    afterChange: [revalidateSite],
  },
  fields: [
    {
      name: 'buzzwords',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
        },
      ],
    },
    {
      name: 'featuredReleases',
      type: 'relationship',
      relationTo: 'releases',
      hasMany: true,
    },
    {
      name: 'freeText',
      type: 'richText',
      editor: lexicalEditor({
        features({ defaultFeatures }) {
          return [
            ...defaultFeatures,
            HeadingFeature({
              enabledHeadingSizes: ['h2', 'h3'],
            }),
          ]
        },
      }),
    },
    {
      name: 'team',
      type: 'relationship',
      relationTo: 'engineers',
      hasMany: true,
    },
    {
      name: 'sliders',
      type: 'array',
      fields: [
        {
          name: 'items',
          type: 'upload',
          relationTo: 'media',
          hasMany: true,
        },
      ],
    },
    {
      name: 'freeText2',
      type: 'richText',
      editor: lexicalEditor({
        features({ defaultFeatures }) {
          return [
            ...defaultFeatures,
            HeadingFeature({
              enabledHeadingSizes: ['h2', 'h3'],
            }),
          ]
        },
      }),
    },
  ],
}
