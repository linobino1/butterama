import config from '@payload-config'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import { cache } from 'react'

export const getData = cache(async () => {
  const payload = await getPayloadHMR({ config })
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
