import type { Artwork, Release as ReleaseType } from '@/payload-types'
import Heading from './Heading'
import Image from './Image'
import Card from './Card'
import { formatReleaseFormat } from '@/util/formatReleaseFormat'

type Props = React.HtmlHTMLAttributes<HTMLDivElement> & {
  release: ReleaseType
}

const Release: React.FC<Props> = ({ release, className, ...props }) => {
  const { artist, title, format, year, artwork, info } = release
  const fullTitle = `${artist} - ${title}`

  const facts = [
    formatReleaseFormat(format),
    year,
    info?.writtenBy && 'Writing',
    info?.performedBy && 'Perfoming',
    info?.producedBy && 'Producing',
    info?.recordedBy && 'Recording',
    info?.mixedBy && 'Mixing',
    info?.masteredBy && 'Mastering',
    info?.additionalMixingBy && 'Additional Mixing',
    info?.additionalRecordingsBy && 'Additional Recordings',
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <Card {...props}>
      {artwork && (
        <Image image={artwork as Artwork} alt={`${fullTitle} cover artwork`} className="w-full" />
      )}
      <Heading level={3} size="lg" className="mt-2">
        {title}
        <br /> {artist}
      </Heading>
      <div className="italic mt-1 text-sm">{facts}</div>
    </Card>
  )
}
export default Release
