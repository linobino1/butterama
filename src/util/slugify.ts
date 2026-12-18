import type { Slugify } from 'payload/shared'
import _slugify from 'slugify'

export const formatSlug = (val: unknown): string =>
  typeof val === 'string'
    ? _slugify(val, {
        locale: 'en',
        lower: true,
        strict: true,
        replacement: '-',
      })
    : ''

export const slugify: Slugify = ({ valueToSlugify }) => formatSlug(valueToSlugify)
