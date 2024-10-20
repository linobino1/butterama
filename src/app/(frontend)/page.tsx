import Gutter from '@/components/Gutter'
import Image from 'next/image'
import config from '@payload-config'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import Buzzwords from '@/components/Buzzwords'
import Heading from '@/components/Heading'
import Release from '@/components/Release'
import type { Engineer as EngineerType, Release as ReleaseType } from '@/payload-types'
import Link from 'next/link'
import RichText from '@/components/RichText'
import Engineer from '@/components/Engineer'

const getData = async () => {
  const payload = await getPayloadHMR({ config })
  return payload.findGlobal({
    slug: 'landingPage',
    depth: 3,
  })
}

export default async function LandingPage() {
  const data = await getData()

  return (
    <>
      {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
      <Gutter className="pt-12">
        <Image src="/img/logo.svg" alt="logo" width={278} height={82} className="mx-auto" />
        <h1 className="sr-only">Butterama Recording Center</h1>

        <Buzzwords buzzwords={data.buzzwords} className="mt-12" />

        <Heading level={2} className="mt-12 text-center" colorScheme="yellowBackground">
          Selected Works
        </Heading>
        {data.featuredReleases?.map((release, index) => (
          <Release key={index} release={release as ReleaseType} className="mt-12" />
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
            <Engineer key={index} engineer={engineer as EngineerType} className="mt-12" />
          ))}
        </section>
      </Gutter>
    </>
  )
}
