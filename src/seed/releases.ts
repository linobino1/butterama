import { Artwork, Engineer, Release } from '@/payload-types'
import { RequiredDataFromCollection } from 'payload'

export const releases = ({
  artworks,
  daniel,
  laszlo,
  freddy,
}: {
  artworks: Map<string, Artwork>
  daniel: Engineer
  laszlo: Engineer
  freddy: Engineer
}): RequiredDataFromCollection<Release>[] => [
  {
    artist: 'The Whitest Boy Alive',
    title: 'Rules',
    year: 2009,
    artwork: artworks.get('whitest')?.id as string,
    format: 'lp',
    info: {
      writtenBy: [daniel.id, laszlo.id],
      performedBy: [daniel.id, laszlo.id],
      recordedBy: [daniel.id],
      mixedBy: [daniel.id],
      masteredBy: [daniel.id],
    },
  },
  {
    artist: 'Walls & Birds',
    title: 'Less than a kilometer away',
    year: 2023,
    artwork: artworks.get('walls')?.id as string,
    format: 'ep',
    info: {
      recordedBy: [daniel.id],
    },
  },
  {
    artist: 'Group Hug',
    title: 'Pouring Light from a Jar',
    year: 2023,
    artwork: artworks.get('group')?.id as string,
    format: 'ep',
    info: {
      recordedBy: [freddy.id],
    },
  },
]
