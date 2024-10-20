import { Release } from '@/payload-types'

export const formatReleaseFormat = (input: Release['format']) => {
  switch (input) {
    case 'ep':
      return 'EP'
    case 'lp':
      return 'LP'
    case 'single':
      return 'Single'
    case 'video':
      return 'Video'
  }
}
