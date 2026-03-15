import type { CollectionSlug, Document } from 'payload'

export const linkableCollectionSlugs: CollectionSlug[] = ['pages', 'media', 'artworks']
export type LinkableCollectionSlug = (typeof linkableCollectionSlugs)[number]

export const isLinkableCollectionSlug = (slug: string): slug is LinkableCollectionSlug => {
  return linkableCollectionSlugs.includes(slug as LinkableCollectionSlug)
}

export type Props = {
  collection: LinkableCollectionSlug
  doc: Document
}

export const generateDocUrl = ({ collection, doc }: Props) => {
  if (typeof doc !== 'object') {
    throw new Error('Expected value to be an object')
  }

  const { slug } = doc

  if (typeof slug !== 'string' && !['media', 'artworks'].includes(collection)) {
    throw new Error('Linking a doc without a slug')
  }

  switch (collection) {
    case 'media':
    case 'artworks':
      return doc.url

    case 'pages':
      return `/${slug === 'home' ? '' : slug}`

    default:
      throw new Error(`Unsupported collection link: ${collection}`)
  }
}
