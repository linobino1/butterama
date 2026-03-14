import { cn } from '@/util/cn'
import { FacebookSVG } from './svg/FacebookSVG'
import { InstagramSVG } from './svg/InstagramSVG'
import { YoutubeSVG } from './svg/YoutubeSVG'
import { getSite } from '@/util/getData'

type Props = React.HTMLAttributes<HTMLDivElement> & {
  backgroundColor?: string
}

export const Social: React.FC<Props> = async ({ backgroundColor, className, ...props }) => {
  const { links } = await getSite()

  const svgClassName = 'w-[2em] h-auto aspect-square'

  return (
    <nav className={cn('inline-flex items-center gap-4', className)} {...props}>
      {links?.instagram && (
        <a href={links.instagram} aria-label={`link to our instagram profile`}>
          <InstagramSVG className={svgClassName} />
        </a>
      )}
      {links?.youtube && (
        <a href={links.youtube} aria-label={`link to our youtube profile`}>
          <YoutubeSVG backgroundColor="#fff" className={svgClassName} />
        </a>
      )}
      {links?.facebook && (
        <a href={links.facebook} aria-label={`link to our facebook profile`}>
          <FacebookSVG className={svgClassName} />
        </a>
      )}
    </nav>
  )
}
