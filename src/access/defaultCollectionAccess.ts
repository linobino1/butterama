import { CollectionConfig } from 'payload'
import { anyone } from './anyone'
import { isLoggedIn } from './isLoggedIn'

export const defaultCollectionAccess: CollectionConfig['access'] = {
  read: anyone,
  create: isLoggedIn,
  update: isLoggedIn,
  delete: isLoggedIn,
}
