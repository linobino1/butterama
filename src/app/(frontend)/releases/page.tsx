import { Releases } from '@/components/Releases'
import { getReleases } from '@/util/getData'

export default async function ReleasesPage() {
  const releases = await getReleases()

  return (
    <div className="gutter-xl">
      <h1>All Releases</h1>
      <Releases releases={releases.docs} />
    </div>
  )
}
