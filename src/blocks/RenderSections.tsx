import type { Page } from '@/payload-types'
import { DefaultSection } from './DefaultSection/Component'
import { IntroSection } from './IntroSection/Component'
import { ReleasesSection } from './ReleasesSection/Component'

type Block = NonNullable<Page['sections']>[number]

type BlockProps = {
  block: Block
}

const RenderBlock: React.FC<BlockProps> = ({ block }) => {
  switch (block.blockType) {
    case 'defaultSection':
      return <DefaultSection {...block} />
    case 'introSection':
      return <IntroSection {...block} />
    case 'releasesSection':
      return <ReleasesSection {...block} />

    default:
      // @ts-expect-error if this produces a lint error, you have not handled all block types
      return <p>{`unimplemented block type ${block.blockType}`}</p>
  }
}

export type BlocksProps = {
  sections: Block[]
}

export const RenderSections: React.FC<BlocksProps> = ({ sections }) => {
  if (!Array.isArray(sections)) return null
  return sections.map((block, index) => <RenderBlock key={index} block={block} />)
}
