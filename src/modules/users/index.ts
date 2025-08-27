import { createModule } from '@/modules/base/createModule'
import { registerModule } from '@/store/store'
import type { User } from './types'

// Create the users module
const usersModule = createModule<User>({
  name: 'users',
  endpoints: {
    baseUrl: '/api',
    list: '/users',
    detail: '/users',
    create: '/users',
    update: '/users',
    delete: '/users',
  },
  transformResponse: {
    list: (response) => response.data,
    detail: (response) => response.data,
    create: (response) => response.data,
    update: (response) => response.data,
    delete: () => true,
  },
})

// Register the module
const moduleRegistration = registerModule({
  name: 'users',
  reducer: usersModule.reducer,
  api: usersModule.api,
})

// Export everything needed
export const {
  useModule: useUsers,
  api: usersApi,
  slice: usersSlice,
  actions: usersActions,
} = usersModule

export { moduleRegistration as usersModuleRegistration }
export * from './types'
export * from './hooks'
export * from './components'
