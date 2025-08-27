import { Controller } from 'react-hook-form'
import { TextField as BaseTextField } from '@/components/ui/text-field'
import type { FieldComponentProps, TextFieldConfig, NumberFieldConfig, TextareaFieldConfig } from '../types'

interface TextFieldProps extends FieldComponentProps {
  config: TextFieldConfig | NumberFieldConfig | TextareaFieldConfig
}

export function TextField({ config, form, name }: TextFieldProps) {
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
      render={({ field }) => (
        <BaseTextField
          {...field}
          label={config.label}
          placeholder={config.placeholder}
          helperText={config.helperText}
          required={config.required}
          disabled={config.disabled}
          error={!!error}
          errorMessage={errorMessage}
          type={config.type}
          className={config.className}
          startIcon={config.type !== 'textarea' ? (config as TextFieldConfig).startIcon : undefined}
          endIcon={config.type !== 'textarea' ? (config as TextFieldConfig).endIcon : undefined}
          multiline={config.type === 'textarea'}
          rows={config.type === 'textarea' ? (config as TextareaFieldConfig).rows : undefined}
          maxLength={
            config.type === 'textarea' || config.type === 'text' || config.type === 'email' || config.type === 'password'
              ? (config as TextFieldConfig).maxLength
              : undefined
          }
          showCharCount={
            config.type === 'textarea' || 
            (config.type === 'text' && !!((config as TextFieldConfig).maxLength))
          }
          // Number field specific props
          {...(config.type === 'number' && {
            min: (config as NumberFieldConfig).min,
            max: (config as NumberFieldConfig).max,
            step: (config as NumberFieldConfig).step,
          })}
          // Convert string to number for number fields
          onChange={(e) => {
            const value = e.target.value
            if (config.type === 'number') {
              field.onChange(value === '' ? undefined : Number(value))
            } else {
              field.onChange(value)
            }
          }}
          value={config.type === 'number' ? (field.value ?? '') : field.value}
        />
      )}
    />
  )
}
