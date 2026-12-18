import { type Block } from 'payload'
import { defaultEditor } from '@/util/editor'

export const IntroSection: Block = {
  slug: 'introSection',
  labels: {
    singular: 'Intro',
    plural: 'Intros',
  },
  interfaceName: 'IntroSectionBlock',
  admin: {
    components: {
      Label: '@/components/admin/SectionBlockLabel',
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      editor: defaultEditor,
      required: true,
    },
  ],
}
