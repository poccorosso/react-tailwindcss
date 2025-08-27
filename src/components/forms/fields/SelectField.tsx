import { Controller } from 'react-hook-form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { FieldComponentProps, SelectFieldConfig } from '../types'

interface SelectFieldProps extends FieldComponentProps {
  config: SelectFieldConfig
}

export function SelectField({ config, form, name }: SelectFieldProps) {
  const {
    control,
    formState: { errors },
  } = form

  const error = errors[name]
  const errorMessage = error?.message as string

  return (
    <div className="space-y-2">
      {config.label && (
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {config.label}
          {config.required && <span className="text-destructive ml-1">*</span>}
        </label>
      )}
      
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            value={field.value?.toString() || ''}
            onValueChange={(value) => {
              // Convert back to original type if it was a number
              const option = config.options.find(opt => opt.value.toString() === value)
              field.onChange(option?.value)
            }}
            disabled={config.disabled}
          >
            <SelectTrigger className={error ? 'border-destructive' : ''}>
              <SelectValue placeholder={config.placeholder || `Select ${config.label || config.name}`} />
            </SelectTrigger>
            <SelectContent>
              {config.options.map((option) => (
                <SelectItem
                  key={option.value.toString()}
                  value={option.value.toString()}
                  disabled={option.disabled}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      
      {(config.helperText || errorMessage) && (
        <p className={`text-xs ${error ? 'text-destructive' : 'text-muted-foreground'}`}>
          {errorMessage || config.helperText}
        </p>
      )}
    </div>
  )
}
