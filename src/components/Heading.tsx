import { cn } from '@/util/cn'

export interface Props extends React.HTMLAttributes<HTMLElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6 | 'none'
  size?: 'base' | 'lg' | 'xl' | '2xl'
  colorScheme?: 'none' | 'yellowBackground' | 'red'
}

export const Heading: React.FC<Props> = ({
  level = 1,
  size = '2xl',
  colorScheme = 'none',
  className,
  ...props
}) => {
  const Tag: any = level === 'none' ? 'span' : `h${level}`

  return (
    <Tag
      {...props}
      className={cn(
        'hyphens-auto text-balance uppercase py-0.1em text-balance break-words',
        'font-headings',
        {
          'text-lg font-sans': size === 'lg',
          'text-xl': size === 'xl',
          'text-2xl': size === '2xl',
          'font-extrabold': size !== 'base',
          'bg-yellow-500 text-black': colorScheme === 'yellowBackground',
          'bg-black text-red-500': colorScheme === 'red',
        },
        className,
      )}
    />
  )
}

export default Heading
