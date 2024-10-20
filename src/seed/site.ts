import { Media, Site } from '@/payload-types'
import { RequiredDataFromCollection } from 'payload'

export const site = ({
  media,
}: {
  media: Map<string, Media>
}): RequiredDataFromCollection<Site> => ({
  links: {
    instagram: 'https://www.instagram/butterama',
    email: 'studio@butterama.com',
    googleMaps: 'https://goo.gl/maps/123456',
    facebook: 'https://www.facebook.com/butterama',
    mailchimp: 'https://butterama.us1.list-manage.com/subscribe/post?u=123456&id=123456',
    tidal: 'https://tidal.com/butterama',
    tidalPlaylist: 'https://tidal.com/playlist/123456',
  },
  meta: {
    title: 'Butterama Recording Center',
    description: 'Butterama Recording Center is a recording studio in Berlin, Germany',
    image: media.get('studio')?.id,
  },
})
