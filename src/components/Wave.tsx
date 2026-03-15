import { cn } from '@/util/cn'

type Props = {
  className?: string
}

export const Wave: React.FC<Props> = ({ className }) => (
  <div className={cn('relative w-full h-3 overflow-x-hidden', className)}>
    <div className="absolute left-0 -bottom-2">
      <div className="decoration-wavy decoration-2 text-[2.25em] underline whitespace-nowrap">
        {'\u00A0'.repeat(500)}
      </div>
    </div>
  </div>
)
