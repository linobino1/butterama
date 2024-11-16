import { Media, Site } from '@/payload-types'
import { RequiredDataFromCollection } from 'payload'

export const site = ({
  media,
}: {
  media: Map<string, Media>
}): RequiredDataFromCollection<Site> => ({
  links: {
    instagram: 'https://www.instagram.com/butterama_music',
    email: 'studio@butterama.com',
    googleMaps: 'https://maps.app.goo.gl/1s7HJWpHDCgBdDKH7',
    facebook: 'https://www.facebook.com/butterama',
    mailchimp: 'https://butterama.us1.list-manage.com/subscribe/post?u=123456&id=123456',
    tidal: 'https://embed.tidal.com/playlists/8c4b00eb-99a6-4983-8687-4ffbfc212dfa',
    youtube: 'https://www.youtube.com/playlist?list=PLbfJw30hZRNTSqsv9Hm6gRi6pseeyooxb',
  },
  meta: {
    title: 'Butterama Recording Center',
    description: 'Butterama Recording Center is a recording studio in Berlin, Germany',
    image: media.get('studio')?.id,
  },
})
