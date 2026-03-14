import {
  DefaultNodeTypes,
  type DefaultTypedEditorState,
} from '@payloadcms/richtext-lexical'
import {
  RichText as ConvertRichText,
  JSXConvertersFunction,
} from '@payloadcms/richtext-lexical/react'
import { cn } from '@/util/cn'

type NodeTypes = DefaultNodeTypes

const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
})

type Props = {
  data: DefaultTypedEditorState
  enableMarginBlock?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export const RichText = ({ enableMarginBlock = true, className, ...props }: Props) => {
  return (
    <ConvertRichText
      converters={jsxConverters}
      className={cn(
        'richtext',
        {
          'disable-margin-block': !enableMarginBlock,
        },
        className,
      )}
      {...props}
    />
  )
}
