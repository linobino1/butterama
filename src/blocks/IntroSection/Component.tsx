import type { IntroSectionBlock } from '@/payload-types'
import { RichText } from '@/components/RichText'

export const IntroSection: React.FC<IntroSectionBlock> = ({ title, content }) => {
  return (
    <section className="gutter-xl">
      <h2>{title}</h2>
      <RichText data={content} />
    </section>
  )
}
