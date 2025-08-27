import { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ErrorBoundary } from '@/components/ui/error-boundary'
import { RichTextEditor, CompactRichTextEditor, type RichTextEditorProps } from '@/components/ui/rich-text-editor'

interface SafeRichTextEditorProps extends RichTextEditorProps {
  fallbackToTextarea?: boolean
}

function TextareaFallback({
  value,
  onChange,
  placeholder,
  height = 400,
  readOnly = false,
  className,
}: Pick<RichTextEditorProps, 'value' | 'onChange' | 'placeholder' | 'height' | 'readOnly' | 'className'>) {
  const { t } = useTranslation()

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            Rich Text Editor
            <Badge variant="warning" className="text-xs">Fallback Mode</Badge>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="border rounded-b-lg overflow-hidden">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={readOnly}
            className="w-full p-4 border-0 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            style={{ height: typeof height === 'number' ? `${height}px` : height }}
          />
        </div>
        <div className="p-3 bg-muted/50 text-xs text-muted-foreground">
          ⚠️ Rich text editor failed to load. Using plain text fallback.
        </div>
      </CardContent>
    </Card>
  )
}

function CompactTextareaFallback({
  value,
  onChange,
  placeholder,
  readOnly = false,
  className,
}: Pick<RichTextEditorProps, 'value' | 'onChange' | 'placeholder' | 'readOnly' | 'className'>) {
  return (
    <div className={className}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={readOnly}
        className="w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
      />
      <div className="mt-1 text-xs text-muted-foreground">
        ⚠️ Rich text editor unavailable
      </div>
    </div>
  )
}

export function SafeRichTextEditor(props: SafeRichTextEditorProps) {
  const [hasError, setHasError] = useState(false)
  const { fallbackToTextarea = true, ...editorProps } = props

  const handleError = useCallback((error: Error) => {
    console.error('RichTextEditor error:', error)
    setHasError(true)
  }, [])

  const handleRetry = useCallback(() => {
    setHasError(false)
  }, [])

  if (hasError && fallbackToTextarea) {
    return <TextareaFallback {...editorProps} />
  }

  return (
    <ErrorBoundary
      onError={handleError}
      fallback={
        <Card className={props.className}>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              Rich Text Editor
              <Badge variant="destructive" className="text-xs">Error</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-8">
              <div className="text-4xl mb-2">⚠️</div>
              <p className="text-sm text-muted-foreground mb-4">
                The rich text editor failed to load properly.
              </p>
              <div className="flex gap-2 justify-center">
                <Button onClick={handleRetry} size="sm">
                  Try Again
                </Button>
                {fallbackToTextarea && (
                  <Button 
                    onClick={() => setHasError(true)} 
                    variant="outline" 
                    size="sm"
                  >
                    Use Simple Editor
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      }
    >
      <RichTextEditor {...editorProps} />
    </ErrorBoundary>
  )
}

export function SafeCompactRichTextEditor({
  fallbackToTextarea = true,
  ...props
}: Omit<SafeRichTextEditorProps, 'showActions' | 'onSave' | 'onClear'>) {
  const [hasError, setHasError] = useState(false)

  const handleError = useCallback((error: Error) => {
    console.error('CompactRichTextEditor error:', error)
    setHasError(true)
  }, [])

  if (hasError && fallbackToTextarea) {
    return <CompactTextareaFallback {...props} />
  }

  return (
    <ErrorBoundary
      onError={handleError}
      fallback={
        <div className={props.className}>
          <div className="border rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">⚠️</div>
            <p className="text-xs text-muted-foreground mb-2">
              Editor failed to load
            </p>
            <Button 
              onClick={() => setHasError(true)} 
              size="sm" 
              variant="outline"
            >
              Use Simple Editor
            </Button>
          </div>
        </div>
      }
    >
      <CompactRichTextEditor {...props} />
    </ErrorBoundary>
  )
}
