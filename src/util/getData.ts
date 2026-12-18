import { cache } from 'react'
import { getPayload } from './getPayload'
import { notFound } from 'next/navigation'

export const getSite = cache(async () => {
  const payload = await getPayload()

  const site = await payload.findGlobal({
    slug: 'site',
    depth: 3,
  })

  return site
})

export const getPage = cache(async (slug: string) => {
  const payload = await getPayload()

  const page = (
    await payload.find({
      collection: 'pages',
      pagination: false,
      depth: 3,
      where: {
        slug: {
          equals: slug,
        },
      },
    })
  ).docs[0]

  if (!page) {
    notFound()
  }

  return page
})

export const getReleases = cache(async () => {
  const payload = await getPayload()

  const releases = await payload.find({
    collection: 'releases',
    depth: 2,
    pagination: false,
    sort: '-year',
  })

  return releases
})
