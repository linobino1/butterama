import { revalidatePath as nextRevalidatePath } from 'next/cache'
import { getPayload } from '@/util/getPayload'

export const revalidatePath: typeof nextRevalidatePath = (path) => {
  if (process.env.CI) return

  console.log('Revalidating path:', path)

  nextRevalidatePath(path)

  const updateRevalidationRecord = async () => {
    const payload = await getPayload()

    const doc = (
      await payload.find({ collection: 'revalidations', where: { path: { equals: path } } })
    ).docs[0]

    const date = new Date().toISOString()

    if (doc) {
      await payload.update({
        collection: 'revalidations',
        id: doc.id,
        data: {
          date,
        },
      })
    } else {
      await payload.create({
        collection: 'revalidations',
        data: {
          path,
          date,
        },
      })
    }
  }

  updateRevalidationRecord().catch((err) => {
    console.error('Error updating revalidation record for path:', path, err)
  })
}
