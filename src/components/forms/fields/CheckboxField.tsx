import { Controller } from 'react-hook-form'
import { Checkbox } from '@/components/ui/checkbox'
import type { FieldComponentProps, CheckboxFieldConfig, SwitchFieldConfig } from '../types'

interface CheckboxFieldProps extends FieldComponentProps {
  config: CheckboxFieldConfig | SwitchFieldConfig
}

export function CheckboxField({ config, form, name }: CheckboxFieldProps) {
  const {
    control,
    formState: { errors },
  } = form

  const error = errors[name]
  const errorMessage = error?.message as string

  return (
    <div className="space-y-2">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className="flex items-start space-x-3">
            <Checkbox
              id={name}
              checked={field.value || false}
              onCheckedChange={field.onChange}
              disabled={config.disabled}
              className={error ? 'border-destructive' : ''}
            />
            <div className="grid gap-1.5 leading-none">
              {config.label && (
                <label
                  htmlFor={name}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {config.label}
                  {config.required && <span className="text-destructive ml-1">*</span>}
                </label>
              )}
              {config.description && (
                <p className="text-xs text-muted-foreground">
                  {config.description}
                </p>
              )}
            </div>
          </div>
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
