import { cn } from '@/util/cn'

type Props = React.HtmlHTMLAttributes<HTMLDivElement>

const Card: React.FC<Props> = ({ className, ...props }) => {
  return <div {...props} className={cn('m-8', className)} />
}
export default Card
