import { cn } from '@/util/cn'
import { FacebookSVG } from './svg/FacebookSVG'
import { InstagramSVG } from './svg/InstagramSVG'
import { YoutubeSVG } from './svg/YoutubeSVG'
import { getData } from '@/util/getData'

type Props = React.HTMLAttributes<HTMLDivElement> & {
  backgroundColor?: string
}

export const Social: React.FC<Props> = async ({ backgroundColor, className, ...props }) => {
  const {
    site: { links },
  } = await getData()
  return (
    <nav className={cn('flex justify-center gap-8 items-center text-xl', className)} {...props}>
      {links?.instagram && (
        <a
          href={links.instagram}
          aria-label={`link to our instagram profile`}
          className="flex items-center p-2"
        >
          <InstagramSVG className="h-1.3em w-auto" />
        </a>
      )}
      {links?.youtube && (
        <a
          href={links.youtube}
          aria-label={`link to our youtube profile`}
          className="flex items-center p-2"
        >
          <YoutubeSVG className="h-1em w-auto" backgroundColor={backgroundColor} />
        </a>
      )}
      {links?.facebook && (
        <a
          href={links.facebook}
          aria-label={`link to our facebook profile`}
          className="flex items-center p-2"
        >
          <FacebookSVG className="h-1em w-auto" />
        </a>
      )}
    </nav>
  )
}
