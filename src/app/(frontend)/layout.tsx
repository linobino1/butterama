import { siteTitle } from '@/util/config'
import Link from 'next/link'
import { Metadata } from 'next'
import { Media } from '@/payload-types'
import { serverUrl } from '@/util/serverUrl'
import { Social } from '@/components/Social'
import { getSite } from '@/util/getData'
import { Manrope } from 'next/font/google'

import './frontend.css'
import { cn } from '@/util/cn'
import { Wave } from '@/components/Wave'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export async function generateMetadata({}): Promise<Metadata> {
  const site = await getSite()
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
  const { links } = await getSite()
  return (
    <html lang="en" className={cn('', manrope.variable)}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="prose max-w-none">
        <Link href="/" className="contents">
          <h1 className="gutter-xl decoration-wavy underline-offset-4 decoration-2 underline">
            {siteTitle}
          </h1>
        </Link>

        {children}

        <Wave className="my-8" />
        <footer className="gutter-xl space-y-4">
          <address className="not-italic">
            <span className="font-bold">{siteTitle}</span>
            <br />
            <a href={links?.googleMaps ?? ''} target="_blank">
              Ziegrastraße 11-13
              <br />
              12057 Berlin
            </a>
          </address>

          <div>
            Email:{' '}
            <a href={`mailto:${links?.email}`} target="_blank">
              {links?.email}
            </a>
          </div>

          <div>
            Newsletter:{' '}
            <a href={links?.mailchimp ?? ''} target="_blank">
              subscribe here
            </a>
          </div>

          <div>Social Media</div>

          <Social />

          <div>
            <Link href="/imprint">imprint</Link>
          </div>
          <div>
            <Link href="/privacy">privacy policy</Link>
          </div>
        </footer>
      </body>
    </html>
  )
}
