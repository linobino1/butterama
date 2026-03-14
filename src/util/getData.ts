import { cache } from 'react'
import { getPayload } from './getPayload'
import { notFound } from 'next/navigation'

export const getData = cache(async () => {
  const payload = await getPayload()

  const [page, site] = await Promise.all([
    payload.findGlobal({
      slug: 'landingPage',
      depth: 3,
    }),
    payload.findGlobal({
      slug: 'site',
      depth: 3,
    }),
  ])

  return {
    page,
    site,
  }
})

export const getSite = cache(async () => {
  const payload = await getPayload()

  const site = await payload.findGlobal({
    slug: 'site',
    depth: 3,
  })

  return site
})

export const getLandingPage = cache(async () => {
  const payload = await getPayload()

  const page = await payload.findGlobal({
    slug: 'landingPage',
    depth: 3,
  })

  return page
})

export const getPage = cache(async (slug: string) => {
  if (!['imprint', 'privacy'].includes(slug)) {
    return notFound()
  }

  const payload = await getPayload()

  return payload.findGlobal({
    slug: slug as 'imprint' | 'privacy',
  })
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
