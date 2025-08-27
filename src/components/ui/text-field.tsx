import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const textFieldVariants = cva(
  'flex w-full rounded-md border border-input bg-background text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'h-10 px-3 py-2',
        small: 'h-8 px-2 py-1 text-xs',
        large: 'h-12 px-4 py-3',
      },
      state: {
        default: 'border-input',
        error: 'border-destructive focus-visible:ring-destructive',
        success: 'border-green-500 focus-visible:ring-green-500',
      },
    },
    defaultVariants: {
      variant: 'default',
      state: 'default',
    },
  }
)

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof textFieldVariants> {
  label?: string
  helperText?: string
  error?: boolean
  errorMessage?: string
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  onEndIconClick?: () => void
  fullWidth?: boolean
  required?: boolean
  multiline?: boolean
  rows?: number
  maxLength?: number
  showCharCount?: boolean
}

const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      className,
      variant,
      state,
      label,
      helperText,
      error,
      errorMessage,
      startIcon,
      endIcon,
      onEndIconClick,
      fullWidth = false,
      required = false,
      multiline = false,
      rows = 3,
      maxLength,
      showCharCount = false,
      type = 'text',
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState(value || '')
    const [isFocused, setIsFocused] = React.useState(false)
    
    const currentValue = value !== undefined ? value : internalValue
    const currentState = error ? 'error' : state
    const displayHelperText = error ? errorMessage : helperText
    const charCount = typeof currentValue === 'string' ? currentValue.length : 0

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const newValue = e.target.value
      
      if (maxLength && newValue.length > maxLength) {
        return
      }
      
      if (value === undefined) {
        setInternalValue(newValue)
      }
      
      onChange?.(e as React.ChangeEvent<HTMLInputElement>)
    }

    const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setIsFocused(true)
      props.onFocus?.(e as React.FocusEvent<HTMLInputElement>)
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setIsFocused(false)
      props.onBlur?.(e as React.FocusEvent<HTMLInputElement>)
    }

    const inputProps = {
      className: cn(
        textFieldVariants({ variant, state: currentState }),
        startIcon && 'pl-10',
        endIcon && 'pr-10',
        className
      ),
      value: currentValue,
      onChange: handleChange,
      onFocus: handleFocus,
      onBlur: handleBlur,
      'aria-invalid': error,
      'aria-describedby': displayHelperText ? `${props.id}-helper` : undefined,
      ...props,
    }

    return (
      <div className={cn('space-y-2', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={props.id}
            className={cn(
              'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
              error && 'text-destructive',
              isFocused && 'text-primary'
            )}
          >
            {label}
            {required && <span className="text-destructive ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          {startIcon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              {startIcon}
            </div>
          )}
          
          {multiline ? (
            <textarea
              {...(inputProps as unknown as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
              ref={ref as React.Ref<HTMLTextAreaElement>}
              rows={rows}
              className={cn(
                inputProps.className,
                'resize-none min-h-[80px]'
              )}
            />
          ) : (
            <input
              {...inputProps}
              ref={ref}
              type={type}
            />
          )}
          
          {endIcon && (
            <div
              className={cn(
                'absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground',
                onEndIconClick && 'cursor-pointer hover:text-foreground'
              )}
              onClick={onEndIconClick}
            >
              {endIcon}
            </div>
          )}
        </div>
        
        {(displayHelperText || (showCharCount && maxLength)) && (
          <div className="flex justify-between items-center">
            {displayHelperText && (
              <p
                id={`${props.id}-helper`}
                className={cn(
                  'text-xs',
                  error ? 'text-destructive' : 'text-muted-foreground'
                )}
              >
                {displayHelperText}
              </p>
            )}
            {showCharCount && maxLength && (
              <p className={cn(
                'text-xs',
                charCount > maxLength * 0.9 ? 'text-destructive' : 'text-muted-foreground'
              )}>
                {charCount}/{maxLength}
              </p>
            )}
          </div>
        )}
      </div>
    )
  }
)

TextField.displayName = 'TextField'

export { TextField, textFieldVariants }
