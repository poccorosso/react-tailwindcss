import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/store'
import type { 
  ModuleState, 
  ModuleActions, 
  ModuleHook, 
  QueryParams, 
  PaginatedResponse,
  ApiResponse,
  BaseEntity
} from './types'

interface CreateModuleConfig<T extends BaseEntity> {
  name: string
  initialState?: Partial<ModuleState<T>>
  endpoints: {
    baseUrl: string
    list?: string
    detail?: string
    create?: string
    update?: string
    delete?: string
  }
  transformResponse?: {
    list?: (response: any) => PaginatedResponse<T>
    detail?: (response: any) => T
    create?: (response: any) => T
    update?: (response: any) => T
    delete?: (response: any) => boolean
  }
}

export function createModule<T extends BaseEntity>(config: CreateModuleConfig<T>) {
  const { name, initialState = {}, endpoints, transformResponse = {} } = config

  // Default initial state
  const defaultInitialState: ModuleState<T> = {
    data: [],
    currentItem: null,
    loading: false,
    error: null,
    pagination: {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
    },
    filters: {},
    sort: {},
    ...initialState,
  }

  // Create RTK Query API
  const api = createApi({
    reducerPath: `${name}Api`,
    baseQuery: fetchBaseQuery({
      baseUrl: endpoints.baseUrl,
      prepareHeaders: (headers) => {
        headers.set('Content-Type', 'application/json')
        return headers
      },
    }),
    tagTypes: [name],
    endpoints: (builder) => ({
      // List endpoint
      ...(endpoints.list && {
        [`get${name}List`]: builder.query<PaginatedResponse<T>, QueryParams>({
          query: (params = {}) => ({
            url: endpoints.list!,
            params,
          }),
          transformResponse: transformResponse.list || ((response: any) => response),
          providesTags: [{ type: name as any, id: 'LIST' }],
        }),
      }),

      // Detail endpoint
      ...(endpoints.detail && {
        [`get${name}ById`]: builder.query<T, string | number>({
          query: (id) => `${endpoints.detail}/${id}`,
          transformResponse: transformResponse.detail || ((response: any) => response.data || response),
          providesTags: (result, error, id) => [{ type: name as any, id }],
        }),
      }),

      // Create endpoint
      ...(endpoints.create && {
        [`create${name}`]: builder.mutation<T, Partial<T>>({
          query: (data) => ({
            url: endpoints.create!,
            method: 'POST',
            body: data,
          }),
          transformResponse: transformResponse.create || ((response: any) => response.data || response),
          invalidatesTags: [{ type: name as any, id: 'LIST' }],
        }),
      }),

      // Update endpoint
      ...(endpoints.update && {
        [`update${name}`]: builder.mutation<T, { id: string | number; data: Partial<T> }>({
          query: ({ id, data }) => ({
            url: `${endpoints.update}/${id}`,
            method: 'PUT',
            body: data,
          }),
          transformResponse: transformResponse.update || ((response: any) => response.data || response),
          invalidatesTags: (result, error, { id }) => [
            { type: name as any, id },
            { type: name as any, id: 'LIST' },
          ],
        }),
      }),

      // Delete endpoint
      ...(endpoints.delete && {
        [`delete${name}`]: builder.mutation<boolean, string | number>({
          query: (id) => ({
            url: `${endpoints.delete}/${id}`,
            method: 'DELETE',
          }),
          transformResponse: transformResponse.delete || (() => true),
          invalidatesTags: (result, error, id) => [
            { type: name as any, id },
            { type: name as any, id: 'LIST' },
          ],
        }),
      }),
    }),
  })

  // Create slice for local state management
  const slice = createSlice({
    name,
    initialState: defaultInitialState,
    reducers: {
      setLoading: (state, action: PayloadAction<boolean>) => {
        state.loading = action.payload
      },
      setError: (state, action: PayloadAction<string | null>) => {
        state.error = action.payload
      },
      setData: (state, action: PayloadAction<T[]>) => {
        state.data = action.payload
      },
      setCurrentItem: (state, action: PayloadAction<T | null>) => {
        state.currentItem = action.payload
      },
      setPagination: (state, action: PayloadAction<Partial<ModuleState<T>['pagination']>>) => {
        state.pagination = { ...state.pagination, ...action.payload }
      },
      setFilters: (state, action: PayloadAction<any>) => {
        state.filters = action.payload
      },
      setSort: (state, action: PayloadAction<any>) => {
        state.sort = action.payload
      },
      reset: (state) => {
        Object.assign(state, defaultInitialState)
      },
    },
  })

  // Create hook for using the module
  const useModule = (): ModuleHook<T> => {
    const dispatch = useAppDispatch()
    const state = useAppSelector((rootState: any) => rootState[name] as ModuleState<T>)

    // RTK Query hooks
    const listQuery = (api.endpoints as any)[`get${name}List`]
    const detailQuery = (api.endpoints as any)[`get${name}ById`]
    const createMutation = (api.endpoints as any)[`create${name}`]
    const updateMutation = (api.endpoints as any)[`update${name}`]
    const deleteMutation = (api.endpoints as any)[`delete${name}`]

    const [triggerList] = listQuery?.useLazyQuery?.() || [() => {}]
    const [triggerDetail] = detailQuery?.useLazyQuery?.() || [() => {}]
    const [triggerCreate] = createMutation?.useMutation?.() || [() => {}]
    const [triggerUpdate] = updateMutation?.useMutation?.() || [() => {}]
    const [triggerDelete] = deleteMutation?.useMutation?.() || [() => {}]

    // Actions
    const actions: ModuleActions<T> = {
      setLoading: useCallback((loading: boolean) => {
        dispatch(slice.actions.setLoading(loading))
      }, [dispatch]),
      
      setError: useCallback((error: string | null) => {
        dispatch(slice.actions.setError(error))
      }, [dispatch]),
      
      setData: useCallback((data: T[]) => {
        dispatch(slice.actions.setData(data))
      }, [dispatch]),
      
      setCurrentItem: useCallback((item: T | null) => {
        dispatch(slice.actions.setCurrentItem(item))
      }, [dispatch]),
      
      setPagination: useCallback((pagination: Partial<ModuleState<T>['pagination']>) => {
        dispatch(slice.actions.setPagination(pagination))
      }, [dispatch]),
      
      setFilters: useCallback((filters: any) => {
        dispatch(slice.actions.setFilters(filters))
      }, [dispatch]),
      
      setSort: useCallback((sort: any) => {
        dispatch(slice.actions.setSort(sort))
      }, [dispatch]),
      
      reset: useCallback(() => {
        dispatch(slice.actions.reset())
      }, [dispatch]),
    }

    // API methods
    const fetchList = useCallback(async (params?: QueryParams) => {
      try {
        actions.setLoading(true)
        actions.setError(null)
        const result = await triggerList(params).unwrap()
        actions.setData(result.data)
        actions.setPagination({
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages,
        })
      } catch (error: any) {
        actions.setError(error.message || 'Failed to fetch data')
      } finally {
        actions.setLoading(false)
      }
    }, [triggerList, actions])

    const fetchById = useCallback(async (id: string | number) => {
      try {
        actions.setLoading(true)
        actions.setError(null)
        const result = await triggerDetail(id).unwrap()
        actions.setCurrentItem(result)
      } catch (error: any) {
        actions.setError(error.message || 'Failed to fetch item')
      } finally {
        actions.setLoading(false)
      }
    }, [triggerDetail, actions])

    const create = useCallback(async (data: Partial<T>) => {
      try {
        actions.setLoading(true)
        actions.setError(null)
        const result = await triggerCreate(data).unwrap()
        actions.setCurrentItem(result)
        // Refresh list
        await fetchList({ ...state.filters, ...state.sort, page: state.pagination.page })
      } catch (error: any) {
        actions.setError(error.message || 'Failed to create item')
        throw error
      } finally {
        actions.setLoading(false)
      }
    }, [triggerCreate, actions, fetchList, state])

    const update = useCallback(async (id: string | number, data: Partial<T>) => {
      try {
        actions.setLoading(true)
        actions.setError(null)
        const result = await triggerUpdate({ id, data }).unwrap()
        actions.setCurrentItem(result)
        // Refresh list
        await fetchList({ ...state.filters, ...state.sort, page: state.pagination.page })
      } catch (error: any) {
        actions.setError(error.message || 'Failed to update item')
        throw error
      } finally {
        actions.setLoading(false)
      }
    }, [triggerUpdate, actions, fetchList, state])

    const deleteItem = useCallback(async (id: string | number) => {
      try {
        actions.setLoading(true)
        actions.setError(null)
        await triggerDelete(id).unwrap()
        // Refresh list
        await fetchList({ ...state.filters, ...state.sort, page: state.pagination.page })
      } catch (error: any) {
        actions.setError(error.message || 'Failed to delete item')
        throw error
      } finally {
        actions.setLoading(false)
      }
    }, [triggerDelete, actions, fetchList, state])

    const refresh = useCallback(async () => {
      await fetchList({ ...state.filters, ...state.sort, page: state.pagination.page })
    }, [fetchList, state])

    const clearError = useCallback(() => {
      actions.setError(null)
    }, [actions])

    const resetState = useCallback(() => {
      actions.reset()
    }, [actions])

    return {
      // State
      data: state.data,
      currentItem: state.currentItem,
      loading: state.loading,
      error: state.error,
      pagination: state.pagination,
      filters: state.filters,
      sort: state.sort,
      
      // Actions
      actions,
      
      // API methods
      fetchList,
      fetchById,
      create,
      update: update,
      delete: deleteItem,
      
      // Utility methods
      refresh,
      clearError,
      resetState,
    }
  }

  return {
    name,
    api,
    slice,
    useModule,
    reducer: slice.reducer,
    actions: slice.actions,
  }
}
