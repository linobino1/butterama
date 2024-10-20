import { Artwork, Media } from '@/payload-types'
import NextImage from 'next/image'
import { type ImageProps } from 'next/image'

type Props = Omit<ImageProps, 'src'> & {
  image: Artwork | Media
}

const Image: React.FC<Props> = ({ image, ...props }) => {
  return (
    <NextImage
      {...props}
      src={image.url as string}
      width={image.width ?? 0}
      height={image.height ?? 0}
      className="bg-yellow"
    />
  )
}
export default Image
