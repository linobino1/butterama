'use client'

import { LandingPage } from '@/payload-types'
import { cn } from '@/util/cn'
import Ticker from 'framer-motion-ticker'

type Props = React.HTMLAttributes<HTMLDivElement> & {
  buzzwords: LandingPage['buzzwords']
}

const repeat = 10

const Buzzwords: React.FC<Props> = ({ buzzwords, className, ...props }) => {
  return (
    <div
      {...props}
      className={cn('text-red-500 font-bold uppercase text-xl font-headings', className)}
    >
      {buzzwords?.map(({ text }, index) => (
        <div
          key={index}
          className={cn('border-b-1 border-yellow py-2 font-extrabold', {
            'border-t-1': index === 0,
          })}
        >
          <Ticker duration={(text?.length ?? 0) * 0.3 * repeat} isPlaying>
            {[...Array(repeat)].map((i) => (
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
