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
      className={cn(
        'text-red-500 font-bold uppercase px-3mx-1 px-0 bg-yellow-500 rounded-lg text-xl font-headings',
        className,
      )}
    >
      {buzzwords?.map(({ text }, index) => (
        <div
          key={index}
          className={cn(
            'border-b-1 border-yellow-500/40 py-1 font-extrabold',
            {
              'border-t-1': index === 0,
            },
            'border-none',
          )}
        >
          <Ticker duration={((text?.length ?? 0) ^ 2) * 0.3 * repeat} isPlaying={false}>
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
