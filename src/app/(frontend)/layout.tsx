import '@unocss/reset/tailwind-compat.css'
import './uno.css'
import Heading from '@/components/Heading'
import { siteTitle } from '@/util/config'
import Link from 'next/link'
import { Metadata } from 'next'
import { Media } from '@/payload-types'
import Gutter from '@/components/Gutter'
import { serverUrl } from '@/util/serverUrl'
import { Social } from '@/components/Social'
import { getData } from '@/util/getData'

export async function generateMetadata({}): Promise<Metadata> {
  const { site } = await getData()
  if (!site.meta) return {}
  return {
    metadataBase: new URL(serverUrl),
    title: site.meta.title,
    description: site.meta.description,
    openGraph: {
      title: site.meta.title ?? '',
      description: site.meta.description ?? '',
      type: 'website',
      locale: 'en',
      siteName: siteTitle,
      // there is a bug in Next.js that prevents og images to use the metadataBase
      // https://github.com/vercel/next.js/issues/66957
      // images: [{ url: (data.meta.image as Media).url ?? '' }],
      images: site.meta.image
        ? [{ url: `${serverUrl}${(site.meta.image as Media).url as string}` }]
        : [],
    },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const {
    site: { links },
  } = await getData()
  return (
    <html lang="en" className="bg-black text-yellow-500 text-base font-sans">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Social className="text-yellow-500 absolute left-0 w-screen top-0 justify-center" />
        <Gutter>
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/logo.png"
              alt="logo"
              width={584}
              height={145}
              className="w-72 mx-auto mt-24 mb-16 opacity-90"
            />
          </Link>
          <h1 className="sr-only">{siteTitle}</h1>
          {children}
        </Gutter>

        <footer className="mt-6 rounded-lg mx-1 mb-1 bg-red-500 text-black text-center pt-12 leading-relaxed pb-12 font-medium">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.png" alt="logo" width={278} height={82} className="mx-auto w-72" />
          <Heading level={2} size="xl" className="text-yellow-500 mb-4 mt-12">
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

          <Social backgroundColor="#AC0D1C" />

          <nav className="flex flex-col gap-1 mt-12">
            <Link href="/imprint">imprint</Link>
            <Link href="/privacy">privacy policy</Link>
          </nav>
        </footer>
      </body>
    </html>
  )
}
