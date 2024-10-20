import { LandingPage, Media, Release } from '@/payload-types'
import { RequiredDataFromCollection } from 'payload'

export const landingPage = ({
  media,
  featuredReleases,
}: {
  media: Map<string, Media>
  featuredReleases: Release[]
}): RequiredDataFromCollection<LandingPage> => ({
  buzzwords: [
    {
      text: 'No Click - No Headphones',
    },
    {
      text: 'Crumar Museum Neukölln',
    },
    {
      text: 'We care about Music',
    },
    {
      text: '1st Take Lovers',
    },
    {
      text: 'band recording, mixing, mastering, drum tracking, vocal recording, production, co writing, remixing, sound design',
    },
  ],
  featuredReleases: featuredReleases.map((release) => release.id),
})
