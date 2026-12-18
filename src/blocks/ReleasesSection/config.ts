import type { Block } from 'payload'

export const ReleasesSection: Block = {
  slug: 'releasesSection',
  interfaceName: 'ReleasesSectionBlock',
  labels: {
    singular: 'Releases',
    plural: 'Releases Blöcke',
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'releases',
      type: 'relationship',
      relationTo: 'releases',
      hasMany: true,
    },
  ],
}
