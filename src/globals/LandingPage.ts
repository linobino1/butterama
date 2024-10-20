import { GlobalConfig } from 'payload'

export const LandingPage: GlobalConfig = {
  slug: 'landingPage',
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
  ],
}
