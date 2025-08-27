import { http, HttpResponse } from 'msw'
import { faker } from '@faker-js/faker'
import type { PaginatedResponse, ApiResponse } from '@/modules/base/types'
import type { User } from '@/modules/users/types'

// Helper function to create paginated response
function createPaginatedResponse<T>(
  data: T[],
  page: number = 1,
  limit: number = 10
): PaginatedResponse<T> {
  const total = data.length
  const totalPages = Math.ceil(total / limit)
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedData = data.slice(startIndex, endIndex)

  return {
    data: paginatedData,
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  }
}

// Helper function to create API response
function createApiResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
  }
}

// Generate mock users
const generateUsers = (): User[] => {
  const users: User[] = []
  
  for (let i = 1; i <= 100; i++) {
    users.push({
      id: i,
      name: faker.person.fullName(),
      email: faker.internet.email(),
      role: faker.helpers.arrayElement(['Admin', 'User', 'Moderator', 'Editor']),
      status: faker.helpers.arrayElement(['active', 'inactive', 'pending']),
      avatar: faker.image.avatar(),
      phone: faker.phone.number(),
      address: faker.location.streetAddress({ useFullAddress: true }),
      joinDate: faker.date.past({ years: 2 }).toISOString().split('T')[0],
      lastLogin: faker.date.recent({ days: 30 }).toISOString(),
      salary: faker.number.int({ min: 30000, max: 150000 }),
      isVerified: faker.datatype.boolean(),
      bio: faker.lorem.paragraph(),
      age: faker.number.int({ min: 22, max: 65 }),
      department: faker.helpers.arrayElement([
        'Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Product'
      ]),
      createdAt: faker.date.past({ years: 2 }).toISOString(),
      updatedAt: faker.date.recent({ days: 7 }).toISOString(),
    })
  }
  
  return users
}

// Store mock data
let mockUsers = generateUsers()

export const handlers = [
  // Users endpoints
  http.get('/api/users', ({ request }) => {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '10')
    const search = url.searchParams.get('search') || ''
    const sortBy = url.searchParams.get('sortBy') || 'id'
    const sortOrder = url.searchParams.get('sortOrder') || 'asc'
    const role = url.searchParams.get('role')
    const status = url.searchParams.get('status')
    const department = url.searchParams.get('department')

    let filteredUsers = mockUsers

    // Apply search filter
    if (search) {
      filteredUsers = filteredUsers.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Apply role filter
    if (role) {
      filteredUsers = filteredUsers.filter((user) => user.role === role)
    }

    // Apply status filter
    if (status) {
      filteredUsers = filteredUsers.filter((user) => user.status === status)
    }

    // Apply department filter
    if (department) {
      filteredUsers = filteredUsers.filter((user) => user.department === department)
    }

    // Apply sorting
    filteredUsers.sort((a: any, b: any) => {
      const aVal = a[sortBy]
      const bVal = b[sortBy]
      if (sortOrder === 'desc') {
        return bVal > aVal ? 1 : -1
      }
      return aVal > bVal ? 1 : -1
    })

    return HttpResponse.json(
      createApiResponse(createPaginatedResponse(filteredUsers, page, limit))
    )
  }),

  http.get('/api/users/:id', ({ params }) => {
    const id = parseInt(params.id as string)
    const user = mockUsers.find((u) => u.id === id)

    if (!user) {
      return HttpResponse.json(
        { success: false, message: 'User not found', data: null },
        { status: 404 }
      )
    }

    return HttpResponse.json(createApiResponse(user))
  }),

  http.post('/api/users', async ({ request }) => {
    const userData = await request.json() as Partial<User>
    const newUser: User = {
      id: Math.max(...mockUsers.map((u) => u.id)) + 1,
      name: userData.name || '',
      email: userData.email || '',
      role: userData.role || 'User',
      status: 'active',
      isVerified: false,
      joinDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...userData,
    }

    mockUsers.push(newUser)
    return HttpResponse.json(createApiResponse(newUser, 'User created successfully'))
  }),

  http.put('/api/users/:id', async ({ params, request }) => {
    const id = parseInt(params.id as string)
    const userData = await request.json() as Partial<User>
    const userIndex = mockUsers.findIndex((u) => u.id === id)

    if (userIndex === -1) {
      return HttpResponse.json(
        { success: false, message: 'User not found', data: null },
        { status: 404 }
      )
    }

    mockUsers[userIndex] = {
      ...mockUsers[userIndex],
      ...userData,
      updatedAt: new Date().toISOString(),
    }

    return HttpResponse.json(
      createApiResponse(mockUsers[userIndex], 'User updated successfully')
    )
  }),

  http.delete('/api/users/:id', ({ params }) => {
    const id = parseInt(params.id as string)
    const userIndex = mockUsers.findIndex((u) => u.id === id)

    if (userIndex === -1) {
      return HttpResponse.json(
        { success: false, message: 'User not found', data: null },
        { status: 404 }
      )
    }

    mockUsers.splice(userIndex, 1)
    return HttpResponse.json(createApiResponse(true, 'User deleted successfully'))
  }),

  // Dashboard stats endpoint
  http.get('/api/dashboard/stats', () => {
    return HttpResponse.json(
      createApiResponse({
        totalUsers: mockUsers.length,
        activeUsers: mockUsers.filter((u) => u.status === 'active').length,
        pendingUsers: mockUsers.filter((u) => u.status === 'pending').length,
        totalRevenue: faker.number.int({ min: 100000, max: 1000000 }),
        monthlyGrowth: faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),
        conversionRate: faker.number.float({ min: 0, max: 10, fractionDigits: 2 }),
      })
    )
  }),

  // Products endpoints (example)
  http.get('/api/products', ({ request }) => {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '10')

    const products = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price()),
      category: faker.commerce.department(),
      status: faker.helpers.arrayElement(['active', 'inactive', 'draft']),
      image: faker.image.url(),
      stock: faker.number.int({ min: 0, max: 1000 }),
      rating: faker.number.float({ min: 1, max: 5, fractionDigits: 1 }),
      createdAt: faker.date.past().toISOString(),
      updatedAt: faker.date.recent().toISOString(),
    }))

    return HttpResponse.json(
      createApiResponse(createPaginatedResponse(products, page, limit))
    )
  }),
]
