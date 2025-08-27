import { renderHook, act } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { useUsersModule } from '../hooks'
import { usersSlice } from '../index'

// Mock the notification system
jest.mock('@/components/ui/alert-system', () => ({
  useNotifications: () => ({
    showNotification: jest.fn(),
    showAlert: jest.fn(),
    showApiError: jest.fn(),
    showApiSuccess: jest.fn(),
  }),
}))

// Create a test store
const createTestStore = () => {
  return configureStore({
    reducer: {
      users: usersSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  })
}

// Test wrapper component
const createWrapper = (store: ReturnType<typeof createTestStore>) => {
  return ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  )
}

describe('useUsersModule', () => {
  let store: ReturnType<typeof createTestStore>

  beforeEach(() => {
    store = createTestStore()
  })

  it('should initialize with default state', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    expect(result.current.data).toEqual([])
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
    expect(result.current.currentItem).toBe(null)
  })

  it('should handle loading state', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    act(() => {
      result.current.actions.setLoading(true)
    })

    expect(result.current.loading).toBe(true)
  })

  it('should handle error state', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    const errorMessage = 'Test error'

    act(() => {
      result.current.actions.setError(errorMessage)
    })

    expect(result.current.error).toBe(errorMessage)
  })

  it('should set data correctly', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    const testUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        role: 'User' as const,
        status: 'active' as const,
        joinDate: '2023-01-01',
        isVerified: true,
      },
    ]

    act(() => {
      result.current.actions.setData(testUsers)
    })

    expect(result.current.data).toEqual(testUsers)
  })

  it('should set current item', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    const testUser = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'User' as const,
      status: 'active' as const,
      joinDate: '2023-01-01',
      isVerified: true,
    }

    act(() => {
      result.current.actions.setCurrentItem(testUser)
    })

    expect(result.current.currentItem).toEqual(testUser)
  })

  it('should handle pagination', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    const paginationData = {
      page: 2,
      limit: 20,
      total: 100,
      totalPages: 5,
    }

    act(() => {
      result.current.actions.setPagination(paginationData)
    })

    expect(result.current.pagination).toEqual(paginationData)
  })

  it('should handle filters', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    const filters = {
      search: 'john',
      role: 'Admin' as const,
      status: 'active' as const,
    }

    act(() => {
      result.current.actions.setFilters(filters)
    })

    expect(result.current.filters).toEqual(filters)
  })

  it('should reset state', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    // Set some data first
    act(() => {
      result.current.actions.setData([
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          role: 'User' as const,
          status: 'active' as const,
          joinDate: '2023-01-01',
          isVerified: true,
        },
      ])
      result.current.actions.setError('Some error')
      result.current.actions.setLoading(true)
    })

    // Reset state
    act(() => {
      result.current.actions.reset()
    })

    expect(result.current.data).toEqual([])
    expect(result.current.error).toBe(null)
    expect(result.current.loading).toBe(false)
    expect(result.current.currentItem).toBe(null)
  })

  it('should compute statistics correctly', () => {
    const wrapper = createWrapper(store)
    const { result } = renderHook(() => useUsersModule(), { wrapper })

    const testUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin' as const,
        status: 'active' as const,
        joinDate: '2023-01-01',
        isVerified: true,
        salary: 50000,
        age: 30,
        department: 'Engineering',
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'User' as const,
        status: 'inactive' as const,
        joinDate: '2023-01-02',
        isVerified: false,
        salary: 60000,
        age: 25,
        department: 'Marketing',
      },
    ]

    act(() => {
      result.current.actions.setData(testUsers)
    })

    const stats = result.current.statistics

    expect(stats).toBeDefined()
    expect(stats!.total).toBe(2)
    expect(stats!.active).toBe(1)
    expect(stats!.inactive).toBe(1)
    expect(stats!.byRole.Admin).toBe(1)
    expect(stats!.byRole.User).toBe(1)
    expect(stats!.byDepartment.Engineering).toBe(1)
    expect(stats!.byDepartment.Marketing).toBe(1)
    expect(stats!.averageSalary).toBe(55000)
    expect(stats!.averageAge).toBe(27.5)
  })
})
