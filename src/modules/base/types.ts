// Base types for all modules
export interface BaseEntity {
  id: string | number
  createdAt?: string
  updatedAt?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  offset?: number
}

export interface SortParams {
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface FilterParams {
  search?: string
  filters?: Record<string, any>
}

export interface QueryParams extends PaginationParams, SortParams, FilterParams {}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface ApiResponse<T = any> {
  success: boolean
  data: T
  message?: string
  errors?: string[]
}

export interface ApiError {
  status: number
  message: string
  errors?: string[]
  timestamp: string
}

// Module state interface
export interface ModuleState<T = any> {
  data: T[]
  currentItem: T | null
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  filters: FilterParams
  sort: SortParams
}

// Module actions interface
export interface ModuleActions<T = any> {
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setData: (data: T[]) => void
  setCurrentItem: (item: T | null) => void
  setPagination: (pagination: Partial<ModuleState['pagination']>) => void
  setFilters: (filters: FilterParams) => void
  setSort: (sort: SortParams) => void
  reset: () => void
}

// Module hook interface
export interface ModuleHook<T = any> {
  // State
  data: T[]
  currentItem: T | null
  loading: boolean
  error: string | null
  pagination: ModuleState['pagination']
  filters: FilterParams
  sort: SortParams
  
  // Actions
  actions: ModuleActions<T>
  
  // API methods
  fetchList: (params?: QueryParams) => Promise<void>
  fetchById: (id: string | number) => Promise<void>
  create: (data: Partial<T>) => Promise<void>
  update: (id: string | number, data: Partial<T>) => Promise<void>
  delete: (id: string | number) => Promise<void>
  
  // Utility methods
  refresh: () => Promise<void>
  clearError: () => void
  resetState: () => void
}
