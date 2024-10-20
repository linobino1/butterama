import Gutter from '@/components/Gutter'
import config from '@payload-config'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import RichText from '@/components/RichText'
import Heading from '@/components/Heading'

const getData = cache(async (slug: string) => {
  if (!['imprint', 'privacy'].includes(slug)) {
    return notFound()
  }
  const payload = await getPayloadHMR({ config })
  return payload.findGlobal({
    slug: slug as 'imprint' | 'privacy',
  })
})

// @ts-expect-error NextJS has no types for params yet
export default async function Page({ params }) {
  const { slug } = await params
  console.log(slug)
  const data = await getData(slug)

  return (
    <>
      <Gutter>
        <Heading
          level={1}
          size="xl"
          className="mt-24 flex items-center min-h-24 justify-center px-8 py-2 text-center"
        >
          {slug === 'imprint' ? 'Imprint' : 'Privacy Policy'}
        </Heading>
        <RichText json={data.content} className="mt-24 px-4 mx-auto" />
      </Gutter>
    </>
  )
}
