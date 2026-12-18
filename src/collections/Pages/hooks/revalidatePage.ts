import type { Page } from '@/payload-types'
import type { CollectionAfterChangeHook } from 'payload'
import { generateDocUrl } from '@/util/generateDocUrl'
import { revalidatePath } from '@/util/revalidatePath'

export const revalidatePage: CollectionAfterChangeHook<Page> = async ({
  operation,
  doc,
  previousDoc,
}) => {
  if (operation === 'create') return

  // revalidate the page itself
  revalidatePath(generateDocUrl({ collection: 'pages', doc }))

  // if the pages title has changed, we need to revalidate the whole layout
  if (doc.title !== previousDoc?.title) {
    revalidatePath('/', 'layout')
  }
}
