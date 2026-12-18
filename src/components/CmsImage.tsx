import { Artwork, Media } from '@/payload-types'
import { cn } from '@/util/cn'
import NextImage from 'next/image'
import { type ImageProps } from 'next/image'

type Props = Omit<ImageProps, 'src'> & {
  image: Artwork | Media
}

export const CmsImage: React.FC<Props> = ({ image, className, ...props }) => {
  return (
    <NextImage
      {...props}
      src={image.url as string}
      width={image.width ?? 0}
      height={image.height ?? 0}
      className={cn('bg-neutral-50', className)}
    />
  )
}
