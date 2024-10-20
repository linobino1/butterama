import Gutter from '@/components/Gutter'
import Image from 'next/image'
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
import { siteTitle } from '@/util/config'
import { cache } from 'react'
import FX from '@/components/FX'

const getData = cache(async () => {
  const payload = await getPayloadHMR({ config })
  return payload.findGlobal({
    slug: 'landingPage',
    depth: 3,
  })
})

export default async function LandingPage() {
  const data = await getData()

  return (
    <>
      {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
      <Gutter className="pt-18">
        <Image src="/img/logo.svg" alt="logo" width={278} height={82} className="mx-auto" />
        <h1 className="sr-only">{siteTitle}</h1>

        <Buzzwords buzzwords={data.buzzwords} className="mt-18" />

        <Heading
          level={2}
          className="mt-24 flex items-center min-h-24 justify-center px-8 py-2 text-center"
          colorScheme="yellowBackground"
        >
          Selected Works
        </Heading>
        {data.featuredReleases?.map((release, index) => (
          <FX key={index} type="appear" delay={0}>
            <Release release={release as ReleaseType} className="mt-12" />
          </FX>
        ))}
        <Link href={`/releases`}>
          <button className="bg-yellow my-8 text-black font-bold hover:bg-yellow-400 p-2 mt-12 mx-auto flex items-center justify-center rounded-xl px-8 py-2">
            see more
          </button>
        </Link>

        <RichText json={data.freeText} className="mt-24 px-4 mx-auto" />

        <section className="bg-yellow-500 text-black py-2 mt-24">
          <Heading level={2} className="mt-12 text-center">
            Team
          </Heading>
          {data.team?.map((engineer, index) => (
            <FX key={index} type="appear" delay={0}>
              <Engineer engineer={engineer as EngineerType} className="mt-12" />
            </FX>
          ))}
        </section>

        <Heading level={2} className="mt-24 text-center">
          Studio
        </Heading>
        <div className="mt-12 space-y-4">
          {data.sliders?.map(({ items }, index) => (
            <Slider
              key={index}
              items={items as (Media | Artwork)[]}
              innerClassName="h-50vh"
              speed={index % 2 === 0 ? 1.2 : 1.0}
              direction={index % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>

        <Heading level={2} className="mt-24 text-center">
          Playlist
        </Heading>
        <div className="w-full mt-12">
          <iframe
            src="https://embed.tidal.com/playlists/8c4b00eb-99a6-4983-8687-4ffbfc212dfa?layout=gridify"
            allow="encrypted-media"
            allowFullScreen={false}
          />
        </div>

        <div className="h-24" />
      </Gutter>
    </>
  )
}
