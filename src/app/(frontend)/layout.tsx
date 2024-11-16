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
import { Social } from '@/components/Social'

export const getData = cache(async () => {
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
    <html lang="en" className="bg-black text-yellow-500 text-base font-sans">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Social className="text-yellow-500" />
        <Gutter>
          <div className="border-0 flex justify-center mt-0 border-yellow-500/40 mx-1 rounded-lg p-2">
            <Link href="/">
              <Image
                src="/img/logo.png"
                alt="logo"
                width={278}
                height={82}
                className="w-[70%] mx-auto my-3"
              />
            </Link>
          </div>
          <h1 className="sr-only">{siteTitle}</h1>
          {children}
        </Gutter>

        <Image src="/img/logo.svg" alt="logo" width={278} height={82} className="mx-auto mt-12" />
        <footer className="mt-6 rounded-lg mx-1 mb-1 bg-red-500 text-black pt-16 text-center leading-relaxed pb-12 font-medium">
          <Heading level={2} size="xl" className="text-yellow-500 mb-4">
            Email
          </Heading>
          <a href={`mailto:${links?.email}`} target="_blank" className="italic">
            <div className="inline-flex mx-auto items-center">
              {links?.email} <div className="i-teenyicons:arrow-right-small-solid" />
            </div>
          </a>

          <Heading level={2} size="xl" className="text-yellow-500 mt-12 mb-4">
            Newsletter
          </Heading>
          <a href={links?.mailchimp ?? ''} target="_blank" className="italic">
            <div className="inline-flex mx-auto items-center">
              subscribe here <div className="i-teenyicons:arrow-right-small-solid" />
            </div>
          </a>

          <Heading level={2} size="xl" className="text-yellow-500 mt-12 mb-4">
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

          <Heading level={2} size="xl" className="text-yellow-500 mt-12 mb-4">
            Social Media
          </Heading>

          <Social />

          <nav className="flex flex-col gap-1 mt-12">
            <Link href="/imprint">imprint</Link>
            <Link href="/privacy">privacy policy</Link>
          </nav>
        </footer>
      </body>
    </html>
  )
}
