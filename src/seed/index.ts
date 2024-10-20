import type { CollectionSlug, Payload, PayloadRequest } from 'payload'

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { Artwork, Media } from '@/payload-types'
import { landingPage } from './landingPage'
import { engineers } from './engineers'
import { releases } from './releases'
import { globSync } from 'glob'
import { site } from './site'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const collections: CollectionSlug[] = ['media', 'artworks', 'releases', 'engineers']

// Next.js revalidation errors are normal when seeding the database without a server running
// i.e. running `yarn seed` locally instead of using the admin UI within an active app
// The app is not running to revalidate the pages and so the API routes are not available
// These error messages can be ignored: `Error hitting revalidate route for...`
export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req?: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Seeding database...')

  payload.logger.info(`— Clearing media...`)

  const mediaDir = path.resolve(dirname, '../../public/media')
  if (fs.existsSync(mediaDir)) {
    fs.rmdirSync(mediaDir, { recursive: true })
  }

  payload.logger.info(`— Clearing collections and globals...`)

  // clear the database
  for (const collection of collections) {
    await payload.delete({
      collection: collection,
      where: {
        id: {
          exists: true,
        },
      },
      req,
    })
  }

  payload.logger.info(`— Seeding media...`)
  // we will add all images in /img to the media collection and store their IDs by the filename (without extension)
  const media = new Map<string, Media>()
  await Promise.all(
    globSync(path.resolve(dirname, 'media/*')).map(async (filePath) => {
      const image = await payload.create({
        collection: 'media',
        filePath: path.resolve(dirname, filePath),
        data: {
          alt: '',
        },
        req,
      })
      return media.set(path.basename(filePath).split('.')[0], image)
    }),
  )

  payload.logger.info(`— Seeding artworks...`)
  // we will add all images in /img to the media collection and store their IDs by the filename (without extension)
  const artworks = new Map<string, Artwork>()
  await Promise.all(
    globSync(path.resolve(dirname, 'artworks/*')).map(async (filePath) => {
      const artwork = await payload.create({
        collection: 'artworks',
        filePath: path.resolve(dirname, filePath),
        data: {},
        req,
      })
      return artworks.set(path.basename(filePath).split('.')[0], artwork)
    }),
  )

  payload.logger.info(`— Seeding engineers...`)
  const [daniel, laszlo, freddy] = await Promise.all(
    engineers({ media }).map(async (engineer) =>
      payload.create({ collection: 'engineers', data: engineer, req }),
    ),
  )

  payload.logger.info(`— Seeding releases...`)
  const featuredReleases = await Promise.all(
    releases({ artworks, daniel, laszlo, freddy }).map(async (release) =>
      payload.create({ collection: 'releases', data: release, req }),
    ),
  )

  payload.logger.info(`— Seeding landing page...`)

  await payload.updateGlobal({
    slug: 'landingPage',
    // @ts-ignore - not sure why this is throwing an error
    data: landingPage({
      media,
      featuredReleases,
      engineers: [daniel, laszlo, freddy],
    }),
    req,
  })

  payload.logger.info(`— Seeding site global...`)

  await payload.updateGlobal({
    slug: 'site',
    data: site({
      media,
    }),
    req,
  })

  payload.logger.info('Seeded database successfully!')
}
