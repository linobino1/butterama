import { revalidateSite } from '@/util/revalidateSite'
import { GlobalConfig } from 'payload'

export const Site: GlobalConfig = {
  slug: 'site',
  hooks: {
    afterChange: [revalidateSite],
  },
  fields: [
    {
      type: 'group',
      name: 'links',
      fields: [
        {
          name: 'instagram',
          type: 'text',
        },
        {
          name: 'tidal',
          type: 'text',
        },
        {
          name: 'youtube',
          type: 'text',
        },
        {
          name: 'facebook',
          type: 'text',
        },
        {
          name: 'tidalPlaylist',
          type: 'text',
        },
        {
          name: 'googleMaps',
          type: 'text',
        },
        {
          name: 'mailchimp',
          type: 'text',
        },
        {
          name: 'email',
          type: 'text',
        },
      ],
    },
  ],
}
