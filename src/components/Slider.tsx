'use client'

import { Artwork, Media } from '@/payload-types'
import Ticker from 'framer-motion-ticker'
import Image from './Image'

type Props = React.HTMLAttributes<HTMLDivElement> & {
  items: (Media | Artwork)[]
  speed?: number
  innerClassName?: string
  direction?: 'left' | 'right'
}

const Slider: React.FC<Props> = ({
  items,
  direction = 'left',
  speed = 1,
  innerClassName,
  ...props
}) => {
  items = items.concat(items).concat(items)
  const totalWidth = items.reduce((acc: number, item: any) => acc + item.width, 0)
  return (
    <div {...props}>
      <Ticker
        direction={direction === 'right' ? 1 : -1}
        isPlaying
        duration={totalWidth / 200 / speed}
      >
        {items.map((item, index) => (
          <div key={index} className={innerClassName}>
            <Image
              image={item}
              className="h-full w-auto mr-0 border-l-[0.5px] border-yellow-500/40 max-w-unset"
              alt={`slider item ${index}`}
            />
          </div>
        ))}
      </Ticker>
    </div>
  )
}

export default Slider
