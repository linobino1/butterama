import type { Page } from '@/payload-types'
import { ValidationError, type CollectionBeforeValidateHook } from 'payload'

const magicSlugs = ['home', 'legal', 'privacy']

export const lockMagicSlugs: CollectionBeforeValidateHook<Page> = ({ data, originalDoc, req }) => {
  for (const magicSlug of magicSlugs) {
    if (originalDoc && originalDoc.slug === magicSlug) {
      if (data?.slug && data.slug !== magicSlug) {
        throw new ValidationError({
          collection: 'pages',
          id: originalDoc?.id,
          req,
          errors: [
            {
              path: 'slug',
              message: `Der Slug '${magicSlug}' kann nicht geändert werden.`,
            },
          ],
        })
      }
    }
  }
  return data
}
