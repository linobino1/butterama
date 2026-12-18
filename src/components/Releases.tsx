import type { Artwork, Release as ReleaseType } from '@/payload-types'
import { formatReleaseFormat } from '@/util/formatReleaseFormat'
import { CmsImage } from './CmsImage'
import { cn } from '@/util/cn'

type Props = React.HtmlHTMLAttributes<HTMLDivElement> & {
  releases: ReleaseType[]
}

export const Releases: React.FC<Props> = ({ releases, className, ...props }) => {
  return (
    <div className="grid w-full grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-y-6 gap-x-4">
      {releases.map(({ artist, title, format, year, artwork, info }, index) => {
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
          <div
            key={index}
            className={cn('grid gap-y-2 grid-rows-subgrid row-span-3', className)}
            {...props}
          >
            {artwork && (
              <CmsImage
                image={artwork as Artwork}
                alt={`${fullTitle} cover artwork`}
                className="!m-0"
              />
            )}
            <div className="font-bold text-sm">
              <div>&quot;{title}&quot;</div>
              <div>{artist}</div>
            </div>
            <div className="text-sm">{facts}</div>
          </div>
        )
      })}
    </div>
  )
}
