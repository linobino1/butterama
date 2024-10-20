import Gutter from '@/components/Gutter'
import Image from 'next/image'
import config from '@payload-config'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import Buzzwords from '@/components/Buzzwords'

const getData = async () => {
  const payload = await getPayloadHMR({ config })
  return payload.findGlobal({
    slug: 'landingPage',
  })
}

export default async function LandingPage() {
  const data = await getData()
  return (
    <>
      <Gutter className="pt-12">
        <Image src="/img/logo.svg" alt="logo" width={278} height={82} className="mx-auto" />
        <h1 className="sr-only">Butterama Recording Center</h1>

        <Buzzwords buzzwords={data.buzzwords} className="mt-12" />
      </Gutter>
    </>
  )
}
