import React, { Fragment, JSX } from 'react'
import { DefaultNodeTypes } from '@payloadcms/richtext-lexical'
import {
  IS_BOLD,
  IS_CODE,
  IS_ITALIC,
  IS_STRIKETHROUGH,
  IS_SUBSCRIPT,
  IS_SUPERSCRIPT,
  IS_UNDERLINE,
} from './nodeFormat'
import { cn } from '@/util/cn'
import Link from 'next/link'
import { Heading, type Props as HeadingProps } from '../Heading'

type NodeTypes = DefaultNodeTypes

type Props = {
  nodes: NodeTypes[]
  enableGutter?: boolean
  enableMarginBlock?: boolean
}

export function serializeLexical(props: Props): JSX.Element {
  const { nodes, enableGutter = true, enableMarginBlock = true } = props

  return (
    <Fragment>
      {nodes?.map((node, index): JSX.Element | null => {
        if (node == null) {
          return null
        }

        const disableMarginTop = !enableMarginBlock && index === 0
        const disableMarginBottom = !enableMarginBlock && index === nodes.length - 1

        if (node.type === 'text') {
          let text = <React.Fragment key={index}>{node.text}</React.Fragment>
          if (node.format & IS_BOLD) {
            text = <strong key={index}>{text}</strong>
          }
          if (node.format & IS_ITALIC) {
            text = <em key={index}>{text}</em>
          }
          if (node.format & IS_STRIKETHROUGH) {
            text = (
              <span key={index} style={{ textDecoration: 'line-through' }}>
                {text}
              </span>
            )
          }
          if (node.format & IS_UNDERLINE) {
            text = (
              <span key={index} style={{ textDecoration: 'underline' }}>
                {text}
              </span>
            )
          }
          if (node.format & IS_CODE) {
            text = <code key={index}>{node.text}</code>
          }
          if (node.format & IS_SUBSCRIPT) {
            text = <sub key={index}>{text}</sub>
          }
          if (node.format & IS_SUPERSCRIPT) {
            text = <sup key={index}>{text}</sup>
          }

          return text
        }

        // NOTE: Hacky fix for
        // https://github.com/facebook/lexical/blob/d10c4e6e55261b2fdd7d1845aed46151d0f06a8c/packages/lexical-list/src/LexicalListItemNode.ts#L133
        // which does not return checked: false (only true - i.e. there is no prop for false)
        const serializedChildrenFn = (node: NodeTypes): JSX.Element | null => {
          if (node.children == null) {
            return null
          } else {
            if (node?.type === 'list' && node?.listType === 'check') {
              for (const item of node.children) {
                if ('checked' in item) {
                  if (!item?.checked) {
                    item.checked = false
                  }
                }
              }
            }
            return serializeLexical({ ...props, nodes: node.children as NodeTypes[] })
          }
        }

        const serializedChildren = 'children' in node ? serializedChildrenFn(node) : ''

        // alignment & max-width (using prose)
        let className = cn({
          'text-center': 'format' in node && node.format === 'center',
          'text-right': 'format' in node && node.format === 'right',
          'text-justify': 'format' in node && node.format === 'justify',
          'max-w-prose mx-auto':
            enableGutter && ['paragraph', 'heading', 'list', 'quote'].includes(node.type),
          'mt-0': disableMarginTop,
          'mb-0': disableMarginBottom,
        })

        switch (node.type) {
          case 'linebreak': {
            return <br className={className} key={index} />
          }
          case 'paragraph': {
            return (
              <p className={cn('min-h-[0.1px]', className)} key={index}>
                {serializedChildren}
              </p>
            )
          }
          case 'heading': {
            const level = parseInt(node.tag?.replace('h', '')) as 1 | 2 | 3 | 4 | 5 | 6
            let size: HeadingProps['size'] = 'base'
            if (level === 2) size = '2xl'
            if (level === 3) size = 'xl'
            if (level === 4) size = 'lg'
            let colorScheme: HeadingProps['colorScheme'] = 'none'
            if (level === 3) colorScheme = 'red'

            return (
              <Heading
                level={level}
                size={size}
                colorScheme={colorScheme}
                className={className}
                key={index}
              >
                {serializedChildren}
              </Heading>
            )
          }
          case 'list': {
            const Tag = node?.tag
            return (
              <Tag className={cn(className, 'list')} key={index}>
                {serializedChildren}
              </Tag>
            )
          }
          case 'listitem': {
            const cls = 'leading-tight'
            if (node?.checked != null) {
              return (
                <li
                  aria-checked={node.checked ? 'true' : 'false'}
                  className={cn(cls, {})}
                  key={index}
                  // eslint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role
                  role="checkbox"
                  tabIndex={-1}
                  value={node?.value}
                >
                  {serializedChildren}
                </li>
              )
            } else {
              return (
                <li key={index} value={node?.value} className={cls}>
                  {serializedChildren}
                </li>
              )
            }
          }
          case 'quote': {
            return (
              <blockquote className={className} key={index}>
                {serializedChildren}
              </blockquote>
            )
          }
          case 'autolink':
          case 'link': {
            const fields = node.fields
            const href =
              fields.linkType === 'internal'
                ? // @ts-ignore this is not really implemented...
                  `/${fields.doc?.relationTo}/${fields.doc?.value.slug}`
                : fields.url

            return (
              <Link
                key={index}
                href={href}
                target={fields.newTab ? '_blank' : '_self'}
                className="underline hover:no-underline"
              >
                {serializedChildren}
              </Link>
            )
          }

          default:
            return <p>{`unimplemented node type ${node.type}`}</p>
        }
      })}
    </Fragment>
  )
}
