import { type Block } from 'payload'
import { defaultEditor } from '@/util/editor'

export const DefaultSection: Block = {
  slug: 'defaultSection',
  interfaceName: 'DefaultSectionBlock',
  labels: {
    singular: 'Rich Text',
    plural: 'Rich Text Sections',
  },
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
