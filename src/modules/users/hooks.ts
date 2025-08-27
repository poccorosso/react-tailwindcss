import { useCallback, useMemo } from 'react'
import { useUsers } from './index'
import { useNotifications } from '@/components/ui/alert-system'
import type { User, UserFilters, CreateUserRequest, UpdateUserRequest } from './types'

// Enhanced hook with additional user-specific functionality
export function useUsersModule() {
  const baseModule = useUsers()
  const { showNotification, showAlert, showApiError, showApiSuccess } = useNotifications()

  // Enhanced create with notifications
  const createUser = useCallback(async (userData: CreateUserRequest) => {
    try {
      await baseModule.create(userData)
      showApiSuccess('User created successfully!')
    } catch (error: any) {
      showApiError(error, 'Failed to create user')
      throw error
    }
  }, [baseModule, showApiSuccess, showApiError])

  // Enhanced update with notifications
  const updateUser = useCallback(async (id: string | number, userData: UpdateUserRequest) => {
    try {
      await baseModule.update(id, userData)
      showApiSuccess('User updated successfully!')
    } catch (error: any) {
      showApiError(error, 'Failed to update user')
      throw error
    }
  }, [baseModule, showApiSuccess, showApiError])

  // Enhanced delete with notifications
  const deleteUser = useCallback(async (id: string | number) => {
    try {
      await baseModule.delete(id)
      showApiSuccess('User deleted successfully!')
    } catch (error: any) {
      showApiError(error, 'Failed to delete user')
      throw error
    }
  }, [baseModule, showApiSuccess, showApiError])

  // Bulk operations
  const bulkUpdateStatus = useCallback(async (userIds: (string | number)[], status: User['status']) => {
    try {
      baseModule.actions.setLoading(true)
      const promises = userIds.map(id => baseModule.update(id, { status }))
      await Promise.all(promises)
      showApiSuccess(`${userIds.length} users updated successfully!`)
      await baseModule.refresh()
    } catch (error: any) {
      showApiError(error, 'Failed to update users')
    } finally {
      baseModule.actions.setLoading(false)
    }
  }, [baseModule, showApiSuccess, showApiError])

  const bulkDelete = useCallback(async (userIds: (string | number)[]) => {
    try {
      baseModule.actions.setLoading(true)
      const promises = userIds.map(id => baseModule.delete(id))
      await Promise.all(promises)
      showApiSuccess(`${userIds.length} users deleted successfully!`)
      await baseModule.refresh()
    } catch (error: any) {
      showApiError(error, 'Failed to delete users')
    } finally {
      baseModule.actions.setLoading(false)
    }
  }, [baseModule, showApiSuccess, showApiError])

  // Advanced filtering
  const applyFilters = useCallback((filters: UserFilters) => {
    const queryParams = {
      ...filters,
      page: 1, // Reset to first page when filtering
    }
    baseModule.actions.setFilters(filters)
    baseModule.fetchList(queryParams)
  }, [baseModule])

  // Statistics computation
  const statistics = useMemo(() => {
    const users = baseModule.data
    if (!users.length) return null

    const stats = {
      total: users.length,
      active: users.filter(u => u.status === 'active').length,
      inactive: users.filter(u => u.status === 'inactive').length,
      pending: users.filter(u => u.status === 'pending').length,
      byRole: {} as Record<User['role'], number>,
      byDepartment: {} as Record<string, number>,
      averageSalary: 0,
      averageAge: 0,
    }

    // Calculate role distribution
    users.forEach(user => {
      stats.byRole[user.role] = (stats.byRole[user.role] || 0) + 1
      if (user.department) {
        stats.byDepartment[user.department] = (stats.byDepartment[user.department] || 0) + 1
      }
    })

    // Calculate averages
    const usersWithSalary = users.filter(u => u.salary)
    const usersWithAge = users.filter(u => u.age)
    
    if (usersWithSalary.length) {
      stats.averageSalary = usersWithSalary.reduce((sum, u) => sum + (u.salary || 0), 0) / usersWithSalary.length
    }
    
    if (usersWithAge.length) {
      stats.averageAge = usersWithAge.reduce((sum, u) => sum + (u.age || 0), 0) / usersWithAge.length
    }

    return stats
  }, [baseModule.data])

  // Search functionality
  const searchUsers = useCallback((searchTerm: string) => {
    const filters = { ...baseModule.filters, search: searchTerm }
    applyFilters(filters)
  }, [baseModule.filters, applyFilters])

  // Export functionality
  const exportUsers = useCallback((format: 'csv' | 'json' = 'csv') => {
    const users = baseModule.data
    if (!users.length) {
      showAlert({
        type: 'warning',
        message: 'No users to export',
      })
      return
    }

    if (format === 'csv') {
      const headers = ['ID', 'Name', 'Email', 'Role', 'Status', 'Department', 'Join Date']
      const csvContent = [
        headers.join(','),
        ...users.map(user => [
          user.id,
          user.name,
          user.email,
          user.role,
          user.status,
          user.department || '',
          user.joinDate,
        ].join(','))
      ].join('\n')

      const blob = new Blob([csvContent], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `users-${new Date().toISOString().split('T')[0]}.csv`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } else {
      const jsonContent = JSON.stringify(users, null, 2)
      const blob = new Blob([jsonContent], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `users-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }

    showNotification({
      type: 'success',
      message: `Users exported as ${format.toUpperCase()}`,
    })
  }, [baseModule.data, showAlert, showNotification])

  return {
    // Base module functionality
    ...baseModule,
    
    // Enhanced CRUD operations
    create: createUser,
    update: updateUser,
    delete: deleteUser,
    
    // Bulk operations
    bulkUpdateStatus,
    bulkDelete,
    
    // Advanced features
    applyFilters,
    searchUsers,
    exportUsers,
    statistics,
  }
}
