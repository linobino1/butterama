import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { seoPlugin } from '@payloadcms/plugin-seo'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Releases } from './collections/Releases'
import { Engineers } from './collections/Engineers'
import { LandingPage } from './globals/LandingPage'
import { Artworks } from './collections/Artworks'
import { handler } from './seed/handler'
import { LinkFeature } from './lexical/LinkFeature'
import { Site } from './globals/Site'
import { Imprint } from './globals/Imprint'
import { Privacy } from './globals/Privacy'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeDashboard: ['@/components/BeforeDashboard'],
    },
  },
  endpoints: [
    // The seed endpoint is used to populate the database with some example data
    // You should delete this endpoint before deploying your site to production
    {
      handler,
      method: 'get',
      path: '/seed',
    },
  ],
  collections: [Releases, Engineers, Users, Media, Artworks],
  globals: [LandingPage, Imprint, Privacy, Site],
  editor: lexicalEditor({
    features({ defaultFeatures }) {
      return [...defaultFeatures, LinkFeature]
    },
  }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  plugins: [
    s3Storage({
      enabled: !!process.env.S3_ENABLED,
      collections: {
        media: {
          prefix: 'media/',
        },
        artworks: {
          prefix: 'artworks/',
        },
      },
      bucket: process.env.S3_BUCKET ?? '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY ?? '',
          secretAccessKey: process.env.S3_SECRET_KEY ?? '',
        },
        region: process.env.S3_REGION,
      },
    }),
    seoPlugin({
      globals: [Site.slug],
      uploadsCollection: Media.slug,
    }),
  ],
})
