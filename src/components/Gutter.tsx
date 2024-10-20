import { cn } from '@/util/cn'

type Props = React.HtmlHTMLAttributes<HTMLDivElement> & {
  size?: 'md'
}

const Gutter: React.FC<Props> = ({ size = 'md', className, ...props }) => {
  return (
    <div
      {...props}
      className={cn(
        'sm:px-4',
        {
          'max-w-768px mx-auto': size === 'md',
        },
        className,
      )}
    />
  )
}
export default Gutter
