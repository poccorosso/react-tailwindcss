import { z } from 'zod'
import { FieldPath, FieldValues, UseFormReturn, DefaultValues } from 'react-hook-form'
import * as React from 'react'

// Base field configuration
export interface BaseFieldConfig {
  name: string
  label?: string
  placeholder?: string
  helperText?: string
  required?: boolean
  disabled?: boolean
  className?: string
}

// Field type definitions
export interface TextFieldConfig extends BaseFieldConfig {
  type: 'text' | 'email' | 'password' | 'url' | 'tel'
  maxLength?: number
  minLength?: number
  pattern?: RegExp
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
}

export interface NumberFieldConfig extends BaseFieldConfig {
  type: 'number'
  min?: number
  max?: number
  step?: number
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
}

export interface TextareaFieldConfig extends BaseFieldConfig {
  type: 'textarea'
  rows?: number
  maxLength?: number
  minLength?: number
}

export interface SelectFieldConfig extends BaseFieldConfig {
  type: 'select'
  options: Array<{ value: string | number; label: string; disabled?: boolean }>
  multiple?: boolean
  searchable?: boolean
}

export interface CheckboxFieldConfig extends BaseFieldConfig {
  type: 'checkbox'
  description?: string
}

export interface RadioFieldConfig extends BaseFieldConfig {
  type: 'radio'
  options: Array<{ value: string | number; label: string; disabled?: boolean }>
  orientation?: 'horizontal' | 'vertical'
}

export interface DateFieldConfig extends BaseFieldConfig {
  type: 'date' | 'datetime'
  minDate?: Date
  maxDate?: Date
  dateFormat?: string
  timeFormat?: '12h' | '24h'
}

export interface FileFieldConfig extends BaseFieldConfig {
  type: 'file'
  accept?: string
  multiple?: boolean
  maxSize?: number // in bytes
  maxFiles?: number
}

export interface SwitchFieldConfig extends BaseFieldConfig {
  type: 'switch'
  description?: string
}

// Union type for all field configurations
export type FieldConfig =
  | TextFieldConfig
  | NumberFieldConfig
  | TextareaFieldConfig
  | SelectFieldConfig
  | CheckboxFieldConfig
  | RadioFieldConfig
  | DateFieldConfig
  | FileFieldConfig
  | SwitchFieldConfig

// Form configuration
export interface FormConfig<T extends FieldValues = FieldValues> {
  fields: FieldConfig[]
  schema: z.ZodSchema<T>
  defaultValues?: DefaultValues<T>
  mode?: 'onChange' | 'onBlur' | 'onSubmit' | 'onTouched' | 'all'
  reValidateMode?: 'onChange' | 'onBlur' | 'onSubmit'
}

// Form section for grouping fields
export interface FormSection {
  title?: string
  description?: string
  fields: FieldConfig[]
  collapsible?: boolean
  defaultExpanded?: boolean
}

// Advanced form configuration with sections
export interface AdvancedFormConfig<T extends FieldValues = FieldValues> {
  sections: FormSection[]
  schema: z.ZodSchema<T>
  defaultValues?: DefaultValues<T>
  mode?: 'onChange' | 'onBlur' | 'onSubmit' | 'onTouched' | 'all'
  reValidateMode?: 'onChange' | 'onBlur' | 'onSubmit'
}

// Form submission handler
export interface FormSubmissionHandler<T extends FieldValues = FieldValues> {
  onSubmit: (data: T) => Promise<void> | void
  onError?: (errors: unknown) => void
}

// Form props
export interface GenericFormProps<T extends FieldValues = FieldValues> {
  config: FormConfig<T> | AdvancedFormConfig<T>
  onSubmit: (data: T) => Promise<void> | void
  onCancel?: () => void
  loading?: boolean
  submitText?: string
  cancelText?: string
  className?: string
  showResetButton?: boolean
  resetText?: string
}

// Field component props
export interface FieldComponentProps<T extends FieldValues = FieldValues> {
  config: FieldConfig
  form: UseFormReturn<T>
  name: FieldPath<T>
}

// Validation helpers (commented out due to type compatibility issues)
// TODO: Fix validation helper functions or implement proper schema creation utilities
/*
export const createValidationSchema = {
  text: (config: TextFieldConfig) => {
    let schema = z.string()
    
    if (config.required) {
      schema = schema.min(1, `${config.label || config.name} is required`)
    }
    
    if (config.minLength) {
      schema = schema.min(config.minLength, `Minimum ${config.minLength} characters required`)
    }
    
    if (config.maxLength) {
      schema = schema.max(config.maxLength, `Maximum ${config.maxLength} characters allowed`)
    }
    
    if (config.type === 'email') {
      schema = schema.email('Invalid email format')
    }
    
    if (config.type === 'url') {
      schema = schema.url('Invalid URL format')
    }
    
    if (config.pattern) {
      schema = schema.regex(config.pattern, 'Invalid format')
    }
    
    if (!config.required) {
      schema = schema.optional()
    }
    
    return schema
  },
  
  number: (config: NumberFieldConfig) => {
    let schema = z.number()
    
    if (config.required) {
      schema = schema.min(config.min ?? -Infinity, `${config.label || config.name} is required`)
    }
    
    if (config.min !== undefined) {
      schema = schema.min(config.min, `Minimum value is ${config.min}`)
    }
    
    if (config.max !== undefined) {
      schema = schema.max(config.max, `Maximum value is ${config.max}`)
    }
    
    if (!config.required) {
      schema = schema.optional()
    }
    
    return schema
  },
  
  select: (config: SelectFieldConfig) => {
    const validValues = config.options.map(opt => opt.value)
    let schema = z.union([z.string(), z.number()]).refine(
      (val) => validValues.includes(val),
      'Please select a valid option'
    )
    
    if (!config.required) {
      schema = schema.optional()
    }
    
    return schema
  },
  
  checkbox: (config: CheckboxFieldConfig) => {
    let schema = z.boolean()
    
    if (config.required) {
      schema = schema.refine((val) => val === true, `${config.label || config.name} must be checked`)
    } else {
      schema = schema.optional()
    }
    
    return schema
  },
  
  date: (config: DateFieldConfig) => {
    let schema = z.date()
    
    if (config.minDate) {
      schema = schema.min(config.minDate, 'Date is too early')
    }
    
    if (config.maxDate) {
      schema = schema.max(config.maxDate, 'Date is too late')
    }
    
    if (!config.required) {
      schema = schema.optional()
    }
    
    return schema
  },
  
  file: (config: FileFieldConfig) => {
    let schema = z.instanceof(FileList)
    
    if (!config.required) {
      schema = schema.optional()
    }
    
    return schema
  },
}
*/
