import type { Release, ReleasesSectionBlock } from '@/payload-types'
import { Releases } from '@/components/Releases'
import Link from 'next/link'

export const ReleasesSection: React.FC<ReleasesSectionBlock> = ({ title, releases }) => {
  return (
    <section className="gutter-xl">
      <h2>{title}</h2>
      <Releases releases={(releases ?? []) as Release[]} />
      <Link href="/releases">view all releases</Link>
    </section>
  )
}
