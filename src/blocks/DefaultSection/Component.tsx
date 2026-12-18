import type { DefaultSectionBlock } from '@/payload-types'
import { RichText } from '@/components/RichText'

export const DefaultSection: React.FC<DefaultSectionBlock> = ({ title, content }) => {
  return (
    <section className="gutter-xl">
      <h2>{title}</h2>
      <RichText data={content} />
    </section>
  )
}
