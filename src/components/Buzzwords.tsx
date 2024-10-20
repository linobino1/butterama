'use client'

import { LandingPage } from '@/payload-types'
import { cn } from '@/util/cn'
import Ticker from 'framer-motion-ticker'

type Props = React.HTMLAttributes<HTMLDivElement> & {
  buzzwords: LandingPage['buzzwords']
}

const Buzzwords: React.FC<Props> = ({ buzzwords, className, ...props }) => {
  return (
    <div {...props} className={cn('text-red-500 font-bold uppercase text-xl', className)}>
      {buzzwords?.map(({ text }, index) => (
        <div
          key={index}
          className={cn('border-b-2 border-yellow py-2 font-extrabold', {
            'border-t-2': index === 0,
          })}
        >
          <Ticker duration={(text?.length ?? 0) * 1.2} isPlaying>
            {[...Array(3)].map((i) => (
              <span key={`${index}-${i}`} className="mr-8">
                {text}
              </span>
            ))}
          </Ticker>
        </div>
      ))}
    </div>
  )
}
export default Buzzwords
