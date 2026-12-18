'use client'

import type { Page } from '@/payload-types'
import { BlockRowLabelClientComponent } from 'payload'
import { useRowLabel } from '@payloadcms/ui'

const SectionBlockLabel: BlockRowLabelClientComponent = ({ field }) => {
  const { data } = useRowLabel<NonNullable<Page['sections']>[number]>()
  const title = 'title' in data && data.title ? data.title : ''
  const sectionName =
    field.blocks.find((b) => b.slug === data.blockType)?.labels?.singular ?? data.blockType

  return (
    <div className="blocks-field__block-header">
      <div className="pill pill--style-white pill--size-small blocks-field__block-pill blocks-field__block-pill-defaultSection">
        {String(sectionName)}
      </div>
      <div className="section-title--input font-semibold">{title}</div>
    </div>
  )
}

export default SectionBlockLabel
