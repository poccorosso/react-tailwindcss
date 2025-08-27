import { Controller } from 'react-hook-form'
import { DatePicker, DateTimePicker } from '@/components/ui/date-picker'
import type { FieldComponentProps, DateFieldConfig } from '../types'

interface DateFieldProps extends FieldComponentProps {
  config: DateFieldConfig
}

export function DateField({ config, form, name }: DateFieldProps) {
  const {
    control,
    formState: { errors },
  } = form

  const error = errors[name]
  const errorMessage = error?.message as string

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const Component = config.type === 'datetime' ? DateTimePicker : DatePicker
        
        return (
          <Component
            label={config.label}
            value={field.value}
            onChange={field.onChange}
            placeholder={config.placeholder}
            disabled={config.disabled}
            error={!!error}
            helperText={errorMessage || config.helperText}
            required={config.required}
            minDate={config.minDate}
            maxDate={config.maxDate}
            dateFormat={config.dateFormat}
            timeFormat={config.type === 'datetime' ? config.timeFormat : undefined}
            className={config.className}
          />
        )
      }}
    />
  )
}
