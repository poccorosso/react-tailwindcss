import { z } from 'zod'
import { GenericForm } from '@/components/forms/GenericForm'
import type { AdvancedFormConfig } from '@/components/forms/types'
import type { User, CreateUserRequest, UpdateUserRequest } from '../types'

// Validation schema
const userSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  email: z.string().email('Invalid email format'),
  role: z.enum(['Admin', 'User', 'Moderator', 'Editor'], {
    required_error: 'Role is required',
  }),
  status: z.enum(['active', 'inactive', 'pending']).optional(),
  phone: z.string().regex(/^1[3-9]\d{9}$/, 'Invalid phone number format').optional().or(z.literal('')),
  address: z.string().max(500, 'Address is too long').optional(),
  department: z.string().optional(),
  salary: z.number().min(0, 'Salary must be positive').max(1000000, 'Salary is too high').optional(),
  age: z.number().min(18, 'Must be at least 18').max(100, 'Age is too high').optional(),
  bio: z.string().max(1000, 'Bio is too long').optional(),
  isVerified: z.boolean().optional(),
})

type UserFormData = z.infer<typeof userSchema>

interface UserFormNewProps {
  user?: User | null
  onSubmit: (data: CreateUserRequest | UpdateUserRequest) => Promise<void>
  onCancel: () => void
  loading?: boolean
}

export function UserFormNew({ user, onSubmit, onCancel, loading = false }: UserFormNewProps) {
  const isEditing = !!user

  const formConfig: AdvancedFormConfig<UserFormData> = {
    schema: userSchema,
    defaultValues: user ? {
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      phone: user.phone || '',
      address: user.address || '',
      department: user.department || '',
      salary: user.salary,
      age: user.age,
      bio: user.bio || '',
      isVerified: user.isVerified,
    } : {
      name: '',
      email: '',
      role: 'User',
      phone: '',
      address: '',
      department: '',
      isVerified: false,
    },
    mode: 'onBlur',
    sections: [
      {
        title: 'Basic Information',
        description: 'Essential user details',
        fields: [
          {
            name: 'name',
            type: 'text',
            label: 'Full Name',
            placeholder: 'Enter full name',
            required: true,
            startIcon: (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            ),
          },
          {
            name: 'email',
            type: 'email',
            label: 'Email Address',
            placeholder: 'Enter email address',
            required: true,
            startIcon: (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
              </svg>
            ),
          },
          {
            name: 'role',
            type: 'select',
            label: 'Role',
            required: true,
            options: [
              { value: 'Admin', label: 'Administrator' },
              { value: 'User', label: 'User' },
              { value: 'Moderator', label: 'Moderator' },
              { value: 'Editor', label: 'Editor' },
            ],
          },
          ...(isEditing ? [{
            name: 'status' as const,
            type: 'select' as const,
            label: 'Status',
            options: [
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'pending', label: 'Pending' },
            ],
          }] : []),
        ],
      },
      {
        title: 'Contact Information',
        description: 'How to reach this user',
        collapsible: true,
        defaultExpanded: true,
        fields: [
          {
            name: 'phone',
            type: 'tel',
            label: 'Phone Number',
            placeholder: 'Enter phone number',
            helperText: 'Format: 13812345678',
            startIcon: (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            ),
          },
          {
            name: 'address',
            type: 'textarea',
            label: 'Address',
            placeholder: 'Enter address',
            rows: 3,
            maxLength: 500,
          },
        ],
      },
      {
        title: 'Work Information',
        description: 'Professional details',
        collapsible: true,
        defaultExpanded: true,
        fields: [
          {
            name: 'department',
            type: 'select',
            label: 'Department',
            options: [
              { value: '', label: 'Select Department' },
              { value: 'Engineering', label: 'Engineering' },
              { value: 'Marketing', label: 'Marketing' },
              { value: 'Sales', label: 'Sales' },
              { value: 'HR', label: 'Human Resources' },
              { value: 'Finance', label: 'Finance' },
              { value: 'Operations', label: 'Operations' },
              { value: 'Design', label: 'Design' },
              { value: 'Product', label: 'Product' },
            ],
          },
          {
            name: 'salary',
            type: 'number',
            label: 'Salary',
            placeholder: 'Enter salary',
            min: 0,
            max: 1000000,
            startIcon: <span className="text-sm">¥</span>,
          },
        ],
      },
      ...(isEditing ? [{
        title: 'Additional Information',
        description: 'Extra details about the user',
        collapsible: true,
        defaultExpanded: false,
        fields: [
          {
            name: 'age' as const,
            type: 'number' as const,
            label: 'Age',
            placeholder: 'Enter age',
            min: 18,
            max: 100,
          },
          {
            name: 'bio' as const,
            type: 'textarea' as const,
            label: 'Bio',
            placeholder: 'Tell us about yourself...',
            rows: 4,
            maxLength: 1000,
          },
          {
            name: 'isVerified' as const,
            type: 'checkbox' as const,
            label: 'Verified User',
            description: 'Mark this user as verified',
          },
        ],
      }] : []),
    ],
  }

  return (
    <GenericForm
      config={formConfig}
      onSubmit={onSubmit}
      onCancel={onCancel}
      loading={loading}
      submitText={isEditing ? 'Update User' : 'Create User'}
      cancelText="Cancel"
      showResetButton={true}
      resetText="Reset Form"
      className="max-w-4xl mx-auto"
    />
  )
}
