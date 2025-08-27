import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ChevronDownIcon } from '@radix-ui/react-icons'
import { TextField, SelectField, CheckboxField, DateField } from './fields'
import type { GenericFormProps, FieldConfig, FormSection, AdvancedFormConfig } from './types'
import { cn } from '@/utils/cn'

function renderField(config: FieldConfig, form: any, name: string) {
  switch (config.type) {
    case 'text':
    case 'email':
    case 'password':
    case 'url':
    case 'tel':
    case 'number':
    case 'textarea':
      return <TextField key={name} config={config} form={form} name={name} />
    
    case 'select':
      return <SelectField key={name} config={config} form={form} name={name} />
    
    case 'checkbox':
    case 'switch':
      return <CheckboxField key={name} config={config} form={form} name={name} />
    
    case 'date':
    case 'datetime':
      return <DateField key={name} config={config} form={form} name={name} />
    
    // TODO: Add more field types
    case 'radio':
    case 'file':
    default:
      return (
        <div key={name} className="p-4 border border-dashed border-muted-foreground/25 rounded-md">
          <p className="text-sm text-muted-foreground">
            Field type "{config.type}" not implemented yet
          </p>
        </div>
      )
  }
}

function FormSection({ section, form }: { section: FormSection; form: any }) {
  if (section.collapsible) {
    return (
      <Collapsible defaultOpen={section.defaultExpanded !== false}>
        <CollapsibleTrigger className="flex items-center justify-between w-full p-4 text-left bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
          <div>
            {section.title && (
              <h3 className="text-lg font-semibold">{section.title}</h3>
            )}
            {section.description && (
              <p className="text-sm text-muted-foreground mt-1">{section.description}</p>
            )}
          </div>
          <ChevronDownIcon className="h-4 w-4 transition-transform duration-200 data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4">
          <div className="space-y-6">
            {section.fields.map((field) => renderField(field, form, field.name))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    )
  }

  return (
    <div className="space-y-4">
      {(section.title || section.description) && (
        <div>
          {section.title && (
            <h3 className="text-lg font-semibold">{section.title}</h3>
          )}
          {section.description && (
            <p className="text-sm text-muted-foreground mt-1">{section.description}</p>
          )}
        </div>
      )}
      <div className="space-y-6">
        {section.fields.map((field) => renderField(field, form, field.name))}
      </div>
    </div>
  )
}

export function GenericForm<T extends Record<string, any>>({
  config,
  onSubmit,
  onCancel,
  loading = false,
  submitText = 'Submit',
  cancelText = 'Cancel',
  className,
  showResetButton = false,
  resetText = 'Reset',
}: GenericFormProps<T>) {
  const form = useForm<T>({
    resolver: zodResolver(config.schema),
    defaultValues: config.defaultValues,
    mode: config.mode || 'onBlur',
    reValidateMode: config.reValidateMode || 'onChange',
  })

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting, isDirty },
  } = form

  const onFormSubmit = handleSubmit(async (data) => {
    try {
      await onSubmit(data as unknown as T)
    } catch (error) {
      console.error('Form submission error:', error)
    }
  })

  const handleReset = () => {
    reset(config.defaultValues)
  }

  const isAdvancedConfig = 'sections' in config
  const isLoading = loading || isSubmitting

  return (
    <Card className={cn('w-full', className)}>
      <form onSubmit={onFormSubmit} className="space-y-6">
        <CardContent className="pt-6">
          <div className="space-y-8">
            {isAdvancedConfig ? (
              // Render sections
              (config as AdvancedFormConfig<T>).sections.map((section, index) => (
                <FormSection key={index} section={section} form={form} />
              ))
            ) : (
              // Render simple fields
              <div className="space-y-6">
                {config.fields.map((field) => renderField(field, form, field.name))}
              </div>
            )}
          </div>
        </CardContent>

        {/* Form Actions */}
        <div className="flex justify-end gap-4 px-6 pb-6 border-t pt-6">
          {showResetButton && (
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isLoading || !isDirty}
            >
              {resetText}
            </Button>
          )}
          
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
            >
              {cancelText}
            </Button>
          )}
          
          <Button
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Submitting...' : submitText}
          </Button>
        </div>
      </form>
    </Card>
  )
}
