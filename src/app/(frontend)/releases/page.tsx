import Gutter from '@/components/Gutter'
import config from '@payload-config'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import Heading from '@/components/Heading'
import Release from '@/components/Release'
import type { Release as ReleaseType } from '@/payload-types'
import { cache } from 'react'
import FX from '@/components/FX'

const getData = cache(async () => {
  const payload = await getPayloadHMR({ config })
  return payload.find({
    collection: 'releases',
    sort: '-year',
    limit: 999,
  })
})

export default async function ReleasesPage() {
  const data = await getData()

  return (
    <>
      <Gutter>
        <Heading
          level={2}
          className="mt-24 flex items-center min-h-24 justify-center px-8 py-2 text-center"
        >
          Releases
        </Heading>
        {data.docs?.map((release, index) => (
          <FX key={index} type="appear" delay={0}>
            <Release release={release as ReleaseType} className="mt-12" />
          </FX>
        ))}
      </Gutter>
    </>
  )
}
