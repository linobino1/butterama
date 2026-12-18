import { RenderSections } from '@/blocks/RenderSections'
import { cn } from '@/util/cn'
import { getPage } from '@/util/getData'

type Props = {
  params: Promise<{ slugs: string[] }>
}

export default async function Page({ params }: Props) {
  const { slugs } = await params
  const slug = slugs?.[0] ?? 'home'

  console.log('Fetching page data for slug:', slug)
  const { title, sections } = await getPage(slug)

  return (
    <>
      <h1 className={cn({ 'sr-only': slug === 'home' })}>{title}</h1>
      {sections && <RenderSections sections={sections} />}
      {/* {data.content && <RichText data={data.content} className="mt-24 px-4 mx-auto" />} */}
    </>
  )
}
