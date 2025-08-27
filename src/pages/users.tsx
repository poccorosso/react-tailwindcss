import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DataTable, type DataTableColumn } from '@/components/ui/data-table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useUsersModule } from '@/modules/users/hooks'
import { UserForm } from '@/modules/users/components'
import type { User } from '@/modules/users/types'

export default function UsersPage() {
  const { t } = useTranslation()
  const {
    data: users,
    loading,
    error,
    pagination,
    statistics,
    fetchList,
    create,
    update,
    delete: deleteUser,
    bulkUpdateStatus,
    bulkDelete,
    searchUsers,
    exportUsers,
  } = useUsersModule()

  const [selectedUsers, setSelectedUsers] = useState<User[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState('list')

  // Load users on component mount
  useEffect(() => {
    fetchList()
  }, [fetchList])

  const columns: DataTableColumn<User>[] = [
    {
      field: 'id',
      headerName: 'ID',
      width: 80,
      pinned: 'left',
    },
    {
      field: 'name',
      headerName: 'Name',
      width: 200,
      pinned: 'left',
      cellRenderer: (params:any) => {
        const user = params.data
        return `
          <div class="flex items-center gap-3">
            ${user.avatar ? `<img src="${user.avatar}" alt="${user.name}" class="w-8 h-8 rounded-full" />` : 
              `<div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">${user.name.charAt(0)}</div>`}
            <span class="font-medium">${user.name}</span>
          </div>
        `
      },
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 250,
    },
    {
      field: 'role',
      headerName: 'Role',
      width: 120,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      cellRenderer: (params:any) => {
        const status = params.value
        const colorClass = status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' : 
                          status === 'inactive' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200' : 
                          'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200'
        return `<span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colorClass}">${status}</span>`
      },
    },
    {
      field: 'department',
      headerName: 'Department',
      width: 120,
    },
    {
      field: 'joinDate',
      headerName: 'Join Date',
      width: 120,
      valueFormatter: (params) => {
        return new Date(params.value).toLocaleDateString()
      },
    },
    {
      field: 'lastLogin',
      headerName: 'Last Login',
      width: 150,
      valueFormatter: (params) => {
        if (!params.value) return 'Never'
        return new Date(params.value).toLocaleString()
      },
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      filterable: false,
      cellRenderer: (params:any) => {
        const userId = params.data.id
        return `
          <div class="flex gap-1">
            <button 
              class="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded hover:bg-blue-200 dark:bg-blue-900/20 dark:text-blue-200"
              onclick="window.editUser(${userId})"
            >
              Edit
            </button>
            <button 
              class="px-2 py-1 text-xs bg-red-100 text-red-800 rounded hover:bg-red-200 dark:bg-red-900/20 dark:text-red-200"
              onclick="window.deleteUser(${userId})"
            >
              Delete
            </button>
          </div>
        `
      },
    },
  ]

  // Global functions for table actions
  useEffect(() => {
    (window as any).editUser = (userId: number) => {
      const user = users.find(u => u.id === userId)
      if (user) {
        setEditingUser(user)
        setShowForm(true)
        setActiveTab('form')
      }
    }

    (window as any).deleteUser = async (userId: number) => {
      if (confirm('Are you sure you want to delete this user?')) {
        await deleteUser(userId)
      }
    }

    return () => {
      delete (window as any).editUser
      delete (window as any).deleteUser
    }
  }, [users, deleteUser])

  const handleBulkAction = async (action: string) => {
    if (selectedUsers.length === 0) return

    const userIds = selectedUsers.map(u => u.id)
    
    switch (action) {
      case 'activate':
        await bulkUpdateStatus(userIds, 'active')
        break
      case 'deactivate':
        await bulkUpdateStatus(userIds, 'inactive')
        break
      case 'delete':
        if (confirm(`Are you sure you want to delete ${selectedUsers.length} users?`)) {
          await bulkDelete(userIds)
        }
        break
    }
    setSelectedUsers([])
  }

  const handleFormSubmit = async (data: any) => {
    if (editingUser) {
      await update(editingUser.id, data)
    } else {
      await create(data)
    }
    setShowForm(false)
    setEditingUser(null)
    setActiveTab('list')
  }

  const handleFormCancel = () => {
    setShowForm(false)
    setEditingUser(null)
    setActiveTab('list')
  }

  const handleCreateNew = () => {
    setEditingUser(null)
    setShowForm(true)
    setActiveTab('form')
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('users.title')}</h1>
          <p className="text-muted-foreground">
            {t('users.subtitle')}
          </p>
        </div>
        <Button onClick={handleCreateNew}>
          {t('users.addUser')}
        </Button>
      </div>

      {/* Stats Cards */}
      {statistics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statistics.total}</div>
              <p className="text-xs text-muted-foreground">
                registered users
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Badge variant="success" className="text-xs">
                {statistics.active}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {statistics.total > 0 ? Math.round((statistics.active / statistics.total) * 100) : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                of total users
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Users</CardTitle>
              <Badge variant="warning" className="text-xs">
                {statistics.pending}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {statistics.pending}
              </div>
              <p className="text-xs text-muted-foreground">
                awaiting approval
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Salary</CardTitle>
              <span className="text-xs text-muted-foreground">¥</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {statistics.averageSalary ? Math.round(statistics.averageSalary).toLocaleString() : 'N/A'}
              </div>
              <p className="text-xs text-muted-foreground">
                average salary
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="list">User List</TabsTrigger>
          {showForm && (
            <TabsTrigger value="form">
              {editingUser ? 'Edit User' : 'Create User'}
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="list" className="space-y-6">
          {/* Bulk Actions */}
          {selectedUsers.length > 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {selectedUsers.length} selected
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      Bulk actions:
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleBulkAction('activate')}
                      disabled={loading}
                    >
                      Activate
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleBulkAction('deactivate')}
                      disabled={loading}
                    >
                      Deactivate
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleBulkAction('delete')}
                      disabled={loading}
                    >
                      Delete
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => exportUsers('csv')}
                    >
                      Export CSV
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Users Table */}
          <Card>
            <CardHeader>
              <CardTitle>Users</CardTitle>
              <CardDescription>
                Manage your users and their permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                data={users}
                columns={columns}
                loading={loading}
                rowSelection="multiple"
                onSelectionChanged={setSelectedUsers}
                pagination={true}
                paginationPageSize={pagination.limit}
                enableSearch={true}
                enableExport={true}
                height={500}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {showForm && (
          <TabsContent value="form">
            <UserForm
              user={editingUser}
              onSubmit={handleFormSubmit}
              onCancel={handleFormCancel}
              loading={loading}
            />
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
