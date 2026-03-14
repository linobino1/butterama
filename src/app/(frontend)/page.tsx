import type { Release as ReleaseType } from '@/payload-types'
import { getLandingPage, getSite } from '@/util/getData'
import { RichText } from '@/components/RichText'
import { Releases } from '@/components/Releases'
import Link from 'next/link'

export default async function LandingPage() {
  const page = await getLandingPage()
  const site = await getSite()

  return (
    <>
      {/* <p className="gutter-xl">
        We provide a creative and inspiring environment / wohnzimmer and are dedicated and
        passionate about supporting your vision.
      </p> */}

      <section className="gutter-xl">
        <h2>Selected Works</h2>
        <Releases releases={page.featuredReleases as ReleaseType[]} />
        <Link href="/releases">view all releases</Link>
      </section>

      {page.freeText && <RichText data={page.freeText} className="gutter-xl" />}

      {page.freeText2 && <RichText data={page.freeText2} className="gutter-xl" />}

      {site.links?.tidal && (
        <div className="gutter-xl">
          <h2>Playlist</h2>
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
          />
        </div>
      )}
    </>
  )
}
