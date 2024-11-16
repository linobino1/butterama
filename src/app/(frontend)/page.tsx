import Gutter from '@/components/Gutter'
import config from '@payload-config'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import Buzzwords from '@/components/Buzzwords'
import Heading from '@/components/Heading'
import Release from '@/components/Release'
import type {
  Artwork,
  Engineer as EngineerType,
  Media,
  Release as ReleaseType,
} from '@/payload-types'
import Link from 'next/link'
import RichText from '@/components/RichText'
import Engineer from '@/components/Engineer'
import Slider from '@/components/Slider'
import { cache } from 'react'
import FX from '@/components/FX'

const getData = cache(async () => {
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

export default async function LandingPage() {
  const { page, site } = await getData()

  return (
    <>
      <Gutter>
        <Buzzwords buzzwords={page.buzzwords} className="mt-18" />

        <div className="border-1 border-yellow-500/40 rounded-lg mx-1 mt-16 pt-8">
          <Heading
            level={2}
            className="flex items-center min-h-24 justify-center px-8 py-2 text-center"
            colorScheme="none"
          >
            Selected Works
          </Heading>
          {page.featuredReleases?.map((release, index) => (
            <FX key={index} type="appear" delay={0}>
              <Release release={release as ReleaseType} className="mt-12" />
            </FX>
          ))}
          <Link href={`/releases`}>
            <button className="bg-yellow-500 my-8 text-black font-bold hover:bg-red-500 hover:text-yellow-500 p-2 mt-8 mx-auto flex items-center justify-center rounded-sm px-16 text-lg py-2">
              more
            </button>
          </Link>
        </div>

        <section className="bg-red-500 mx-1 rounded-lg text-yellow-500 py-2 mt-24 ">
          <Heading size={'xl'} level={3} className="my-[1em] text-center">
            We provide a creative and inspiring environment / wohnzimmer and are dedicated and
            passionate about supporting your vision.
          </Heading>
        </section>

        <RichText
          json={page.freeText}
          className="mt-24 px-3 mx-auto border-1 rounded-lg border-yellow-500/40 mx-1"
        />

        <section className="bg-yellow-500 mx-1 rounded-lg text-black py-2 mt-24">
          <Heading level={2} className="my-[1em] text-center">
            Team
          </Heading>
          {page.team?.map((engineer, index) => (
            <FX key={index} type="appear" delay={0}>
              <Engineer engineer={engineer as EngineerType} className="mt-12" />
            </FX>
          ))}
        </section>

        <div className="mt-24 space-y-3 mx-1 overflow-hidden">
          {page.sliders?.map(({ items }, index) => (
            <Slider
              key={index}
              items={items as (Media | Artwork)[]}
              innerClassName="h-50vh"
              speed={index % 2 === 0 ? 1.2 : 1.0}
              direction={index % 2 === 0 ? 'left' : 'right'}
              className="border-1 border-yellow-500/40 rounded-lg overflow-hidden"
            />
          ))}
        </div>

        <RichText
          json={page.freeText2}
          className="mt-24 px-3 mx-auto border-1 rounded-lg border-yellow-500/40 mx-1"
        />

        {site.links?.tidal && (
          <div className="mx-1 border-1 mt-24 px-3 rounded-lg bg-[#101012] border-yellow-500/40">
            <Heading level={2} className="my-[1em] text-center">
              Playlist
            </Heading>
            <style>
              {`
              iframe .media-item-list {
                background-color: #000 !important;
              }
            `}
            </style>
            <iframe
              src={site.links.tidal}
              allowFullScreen={false}
              allow="encrypted-media"
              className="w-full h-96"
            ></iframe>
          </div>
        )}

        <div className="h-24" />
      </Gutter>
    </>
  )
}
