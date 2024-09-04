import { GlobalConfig } from 'payload'
import { anyone } from './anyone'
import { isLoggedIn } from './isLoggedIn'

export const defaultGlobalAccess: GlobalConfig['access'] = {
  read: anyone,
  update: isLoggedIn,
}
