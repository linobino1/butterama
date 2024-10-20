import React from 'react'
import { serializeLexical } from './serialize'
import { cn } from '@/util/cn'

type Props = React.HtmlHTMLAttributes<HTMLDivElement> & {
  json: any
  enableProse?: boolean
  enableMarginBlock?: boolean
}

const RichText: React.FC<Props> = ({
  json,
  enableProse = true,
  enableMarginBlock = true,
  className,
  ...props
}) => {
  if (!json) {
    return null
  }

  return (
    <div {...props} className={cn({ prose: enableProse }, className)}>
      {json &&
        !Array.isArray(json) &&
        typeof json === 'object' &&
        'root' in json &&
        serializeLexical({ nodes: json?.root?.children, enableMarginBlock })}
    </div>
  )
}

export default RichText
