import '@unocss/reset/tailwind-compat.css'
import './uno.css'
import config from '@payload-config'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import Image from 'next/image'
import Heading from '@/components/Heading'
import { siteTitle } from '@/util/config'
import Link from 'next/link'
import { Metadata } from 'next'
import { Media } from '@/payload-types'
import { cache } from 'react'
import Gutter from '@/components/Gutter'
import { serverUrl } from '@/util/serverUrl'

const getData = cache(async () => {
  const payload = await getPayloadHMR({ config })
  return payload.findGlobal({
    slug: 'site',
    depth: 3,
  })
})

export async function generateMetadata({}): Promise<Metadata> {
  const data = await getData()
  if (!data.meta) return {}
  return {
    metadataBase: new URL(serverUrl),
    title: data.meta.title,
    description: data.meta.description,
    openGraph: {
      title: data.meta.title ?? '',
      description: data.meta.description ?? '',
      type: 'website',
      locale: 'en',
      siteName: siteTitle,
      // there is a bug in Next.js that prevents og images to use the metadataBase
      // https://github.com/vercel/next.js/issues/66957
      // images: [{ url: (data.meta.image as Media).url ?? '' }],
      images: data.meta.image
        ? [{ url: `${serverUrl}${(data.meta.image as Media).url as string}` }]
        : [],
    },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { links } = await getData()
  return (
    <html lang="en" className="bg-black text-yellow text-base font-sans">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Gutter>
          <Link href="/">
            <Image
              src="/img/logo.svg"
              alt="logo"
              width={278}
              height={82}
              className="mx-auto mt-18"
            />
          </Link>
          <h1 className="sr-only">{siteTitle}</h1>
          {children}
        </Gutter>

        <footer className="mt-24 bg-red-500 text-black pt-12 text-center leading-relaxed pb-12 font-medium">
          <Image src="/img/logo.svg" alt="logo" width={278} height={82} className="mx-auto" />

          <Heading level={2} size="xl" className="text-yellow mt-12 mb-4">
            Email
          </Heading>
          <a href={`mailto:${links?.email}`} target="_blank" className="italic">
            <div className="inline-flex mx-auto items-center">
              {links?.email} <div className="i-teenyicons:arrow-right-small-solid" />
            </div>
          </a>

          <Heading level={2} size="xl" className="text-yellow mt-12 mb-4">
            Newsletter
          </Heading>
          <a href={links?.mailchimp ?? ''} target="_blank" className="italic">
            <div className="inline-flex mx-auto items-center">
              subscribe here <div className="i-teenyicons:arrow-right-small-solid" />
            </div>
          </a>

          <Heading level={2} size="xl" className="text-yellow mt-12 mb-4">
            Address
          </Heading>
          <address className="not-italic">
            {siteTitle}
            <br />
            <a href={links?.googleMaps ?? ''} target="_blank" className="">
              Ziegrastraße 11-13
              <br />
              12057 Berlin
            </a>
          </address>

          <Heading level={2} size="xl" className="text-yellow mt-12 mb-4">
            Social Media
          </Heading>
          <nav className="flex justify-center gap-8 items-center text-xl">
            {links?.instagram && (
              <a
                href={links.instagram}
                aria-label={`link to our instagram profile`}
                className="flex items-center p-2"
              >
                <Image
                  src="/img/instagram_red.svg"
                  alt="instagram logo"
                  width={24}
                  height={24}
                  className="h-1em w-auto"
                />
              </a>
            )}
            {links?.tidal && (
              <a
                href={links.tidal}
                aria-label={`link to our tidal profile`}
                className="flex items-center p-2"
              >
                <Image
                  src="/img/tidal.svg"
                  alt="tidal logo"
                  width={24}
                  height={24}
                  className="h-1em w-auto"
                />
              </a>
            )}
            {links?.facebook && (
              <a
                href={links.facebook}
                aria-label={`link to our facebook profile`}
                className="flex items-center p-2"
              >
                <Image
                  src="/img/facebook.svg"
                  alt="facebook logo"
                  width={24}
                  height={24}
                  className="h-1em w-auto"
                />
              </a>
            )}
          </nav>

          <nav className="flex flex-col gap-1 mt-12">
            <Link href="/imprint">imprint</Link>
            <Link href="/privacy">privacy policy</Link>
          </nav>
        </footer>
      </body>
    </html>
  )
}
