import { revalidatePath } from 'next/cache'

export const revalidateSite = () => {
  console.log('revalidating site')
  revalidatePath('/', 'layout')
}
