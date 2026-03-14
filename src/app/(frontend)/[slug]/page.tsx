import { RichText } from '@/components/RichText'
import { getPage } from '@/util/getData'

// @ts-expect-error NextJS has no types for params yet
export default async function Page({ params }) {
  const { slug } = await params

  const data = await getPage(slug)

  return (
    <>
      <h1>{slug === 'imprint' ? 'Imprint' : 'Privacy Policy'}</h1>
      {data.content && <RichText data={data.content} className="mt-24 px-4 mx-auto" />}
    </>
  )
}
