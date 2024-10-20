import { getPayload } from 'payload'
import { seed } from '.'
import config from '@/payload.config'

async function run() {
  const payload = await getPayload({ config })

  await seed({ payload })

  process.exit(0)
}

run()
