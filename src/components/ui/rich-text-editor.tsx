import { useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import SunEditor from 'suneditor-react'
import 'suneditor/dist/css/suneditor.min.css'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAppSelector } from '@/store'
import { selectEffectiveTheme } from '@/store/slices/themeSlice'
import { cn } from '@/utils/cn'

// Dark theme CSS injection
const darkThemeCSS = `
  .se-wrapper.dark-theme {
    background-color: #1a1a1a !important;
    border-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-toolbar {
    background-color: #1f2937 !important;
    border-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-btn {
    background-color: transparent !important;
    color: #e5e7eb !important;
    border-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-btn:hover {
    background-color: #374151 !important;
    color: #f9fafb !important;
  }

  .se-wrapper.dark-theme .se-btn.se-btn-select {
    background-color: #4b5563 !important;
    color: #f9fafb !important;
  }

  .se-wrapper.dark-theme .se-resizing-bar {
    background-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-editing-area {
    background-color: #1a1a1a !important;
  }

  .se-wrapper.dark-theme .se-editing-area .se-wrapper-inner {
    background-color: #1a1a1a !important;
  }

  .se-wrapper.dark-theme .se-editing-area .se-wrapper-wysiwyg {
    background-color: #1a1a1a !important;
    color: #e5e7eb !important;
  }

  .se-wrapper.dark-theme .se-editing-area iframe {
    background-color: #1a1a1a !important;
  }

  .se-wrapper.dark-theme .se-status-bar {
    background-color: #1f2937 !important;
    border-color: #374151 !important;
    color: #9ca3af !important;
  }

  .se-wrapper.dark-theme .se-dialog {
    background-color: #1f2937 !important;
    border-color: #374151 !important;
    color: #e5e7eb !important;
  }

  .se-wrapper.dark-theme .se-dialog-header {
    background-color: #111827 !important;
    border-color: #374151 !important;
    color: #f9fafb !important;
  }

  .se-wrapper.dark-theme .se-dialog-content {
    background-color: #1f2937 !important;
    color: #e5e7eb !important;
  }

  .se-wrapper.dark-theme .se-dialog-footer {
    background-color: #111827 !important;
    border-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-dropdown-list {
    background-color: #1f2937 !important;
    border-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-dropdown-list button {
    color: #e5e7eb !important;
  }

  .se-wrapper.dark-theme .se-dropdown-list button:hover {
    background-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-list-layer {
    background-color: #1f2937 !important;
    border-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-submenu {
    background-color: #1f2937 !important;
    border-color: #374151 !important;
  }

  .se-wrapper.dark-theme .se-submenu-list li button {
    color: #e5e7eb !important;
  }

  .se-wrapper.dark-theme .se-submenu-list li button:hover {
    background-color: #374151 !important;
  }

  .se-wrapper.dark-theme input,
  .se-wrapper.dark-theme textarea,
  .se-wrapper.dark-theme select {
    background-color: #1a1a1a !important;
    border-color: #374151 !important;
    color: #e5e7eb !important;
  }

  .se-wrapper.dark-theme input:focus,
  .se-wrapper.dark-theme textarea:focus,
  .se-wrapper.dark-theme select:focus {
    border-color: #60a5fa !important;
    box-shadow: 0 0 0 1px #60a5fa !important;
  }
`

export interface RichTextEditorProps {
  value: string
  onChange: (content: string) => void
  height?: string | number
  placeholder?: string
  className?: string
  showActions?: boolean
  onSave?: () => void
  onClear?: () => void
  readOnly?: boolean
}

const defaultButtonList = [
  ['undo', 'redo'],
  ['font', 'fontSize', 'formatBlock'],
  ['paragraphStyle', 'blockquote'],
  ['bold', 'underline', 'italic', 'strike', 'subscript', 'superscript'],
  ['fontColor', 'hiliteColor', 'textStyle'],
  ['removeFormat'],
  '/', // Line break
  ['outdent', 'indent'],
  ['align', 'horizontalRule', 'list', 'lineHeight'],
  ['table', 'link', 'image'],
  ['fullScreen', 'showBlocks', 'codeView'],
  ['preview', 'print']
]

const compactButtonList = [
  ['undo', 'redo'],
  ['bold', 'underline', 'italic', 'strike'],
  ['fontColor', 'hiliteColor'],
  ['removeFormat'],
  ['outdent', 'indent'],
  ['align', 'list'],
  ['link', 'image'],
  ['fullScreen', 'codeView']
]

export function RichTextEditor({
  value,
  onChange,
  height = 400,
  placeholder = 'Start writing...',
  className,
  showActions = true,
  onSave,
  onClear,
  readOnly = false,
}: RichTextEditorProps) {
  const { t } = useTranslation()
  const theme = useAppSelector(selectEffectiveTheme)
  const editorRef = useRef<any>(null)

  const handleSave = () => {
    onSave?.()
  }

  const handleClear = () => {
    if (editorRef.current) {
      editorRef.current.editor.setContents('')
    }
    onChange('')
    onClear?.()
  }

  const editorOptions = {
    height: typeof height === 'number' ? `${height}px` : height,
    placeholder,
    buttonList: showActions ? defaultButtonList : compactButtonList,
    defaultTag: 'p' as const,
    minHeight: '200px',
    showPathLabel: false,
    charCounter: true,
    maxCharCount: 10000,
    width: '100%',
    resizingBar: true,
    videoFileInput: false,
    audioFileInput: false,
    tabDisable: false,
    callBackSave: (contents: string) => {
      onChange(contents)
      onSave?.()
    },
    font: [
      'Arial',
      'Comic Sans MS',
      'Courier New',
      'Impact',
      'Georgia',
      'Tahoma',
      'Trebuchet MS',
      'Verdana'
    ],
    fontSize: [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72]
  }

  // Apply theme-specific styles
  useEffect(() => {
    // Inject dark theme CSS if not already present
    if (!document.getElementById('suneditor-dark-theme')) {
      const style = document.createElement('style')
      style.id = 'suneditor-dark-theme'
      style.textContent = darkThemeCSS
      document.head.appendChild(style)
    }

    // Apply theme classes to all SunEditor instances
    const sunEditorElements = document.querySelectorAll('.se-wrapper')
    sunEditorElements.forEach((element) => {
      if (theme === 'dark') {
        element.classList.add('dark-theme')
      } else {
        element.classList.remove('dark-theme')
      }
    })

    // Also apply to the current editor if it exists
    if (editorRef.current?.editor) {
      const editorElement = editorRef.current.editor.core.context.element.wysiwyg
      if (editorElement) {
        const wrapper = editorElement.closest('.se-wrapper')
        if (wrapper) {
          if (theme === 'dark') {
            wrapper.classList.add('dark-theme')
          } else {
            wrapper.classList.remove('dark-theme')
          }
        }
      }
    }
  }, [theme])

  // Apply theme when editor is ready
  const handleEditorReady = () => {
    setTimeout(() => {
      const sunEditorElements = document.querySelectorAll('.se-wrapper')
      sunEditorElements.forEach((element) => {
        if (theme === 'dark') {
          element.classList.add('dark-theme')
        } else {
          element.classList.remove('dark-theme')
        }
      })
    }, 100)
  }

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            Rich Text Editor
          </CardTitle>
          {showActions && (
            <div className="flex gap-2">
              {onSave && (
                <Button size="sm" onClick={handleSave}>
                  {t('common.save')}
                </Button>
              )}
              <Button size="sm" variant="outline" onClick={handleClear}>
                {t('editor.clear')}
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className={cn(
          'border rounded-b-lg overflow-hidden',
          theme === 'dark' && 'dark-editor'
        )}>
          <SunEditor
            setContents={value}
            onChange={onChange}
            setOptions={editorOptions}
            disable={readOnly}
            hideToolbar={readOnly}
            getSunEditorInstance={(sunEditor) => {
              editorRef.current = sunEditor
            }}
            onLoad={handleEditorReady}
          />
        </div>
      </CardContent>
    </Card>
  )
}

// Compact version for inline editing
export function CompactRichTextEditor({
  value,
  onChange,
  placeholder = 'Type here...',
  className,
  readOnly = false,
}: Omit<RichTextEditorProps, 'showActions' | 'onSave' | 'onClear'>) {
  const theme = useAppSelector(selectEffectiveTheme)

  const compactOptions = {
    height: '150px',
    placeholder,
    buttonList: [
      ['bold', 'underline', 'italic'],
      ['fontColor', 'hiliteColor'],
      ['align', 'list'],
      ['link']
    ],
    defaultTag: 'p' as const,
    minHeight: '100px',
    showPathLabel: false,
    charCounter: false,
    width: '100%',
    resizingBar: false,
  }

  return (
    <div className={cn(
      'border rounded-lg overflow-hidden',
      theme === 'dark' && 'dark-editor',
      className
    )}>
      <SunEditor
        setContents={value}
        onChange={onChange}
        setOptions={compactOptions}
        disable={readOnly}
        hideToolbar={readOnly}
      />
    </div>
  )
}
