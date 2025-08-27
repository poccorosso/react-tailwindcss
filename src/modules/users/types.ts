import type { BaseEntity } from '@/modules/base/types'

export interface User extends BaseEntity {
  name: string
  email: string
  role: 'Admin' | 'User' | 'Moderator' | 'Editor'
  status: 'active' | 'inactive' | 'pending'
  avatar?: string
  phone?: string
  address?: string
  joinDate: string
  lastLogin?: string
  salary?: number
  isVerified: boolean
  bio?: string
  age?: number
  department?: string
}

export interface CreateUserRequest {
  name: string
  email: string
  role: User['role']
  phone?: string
  address?: string
  department?: string
  salary?: number
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> {
  status?: User['status']
  isVerified?: boolean
  bio?: string
  age?: number
}

export interface UserFilters {
  search?: string
  role?: User['role']
  status?: User['status']
  department?: string
  isVerified?: boolean
  salaryMin?: number
  salaryMax?: number
  ageMin?: number
  ageMax?: number
}

export interface UserStats {
  total: number
  active: number
  inactive: number
  pending: number
  byRole: Record<User['role'], number>
  byDepartment: Record<string, number>
  averageSalary: number
  averageAge: number
}
