import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CodeEditor } from '@/components/ui/code-editor'
import { SafeRichTextEditor, SafeCompactRichTextEditor } from '@/components/ui/safe-rich-text-editor'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAppDispatch } from '@/store'
import { addNotification } from '@/store/slices/uiSlice'

export default function EditorsPage() {
  const { t } = useTranslation()
  const dispatch = useAppDispatch()
  
  const [sqlCode, setSqlCode] = useState('')
  const [cssCode, setCssCode] = useState('')
  const [jsCode, setJsCode] = useState('')
  const [richTextContent, setRichTextContent] = useState('')
  const [compactContent, setCompactContent] = useState('')
  const [results, setResults] = useState<string>('')

  const handleRunSQL = () => {
    // Simulate SQL execution
    const mockResults = `Query executed successfully!
    
Rows affected: 42
Execution time: 0.023s

Results:
+----+----------------+------------------------+-------------+
| id | name           | email                  | order_count |
+----+----------------+------------------------+-------------+
| 15 | John Smith     | john.smith@email.com   | 8           |
| 23 | Sarah Johnson  | sarah.j@email.com      | 6           |
| 7  | Mike Brown     | mike.brown@email.com   | 5           |
+----+----------------+------------------------+-------------+`

    setResults(mockResults)
    dispatch(addNotification({
      type: 'success',
      message: 'SQL query executed successfully!',
    }))
  }

  const handleRunCSS = () => {
    // Simulate CSS validation/compilation
    dispatch(addNotification({
      type: 'success',
      message: 'CSS compiled successfully! No errors found.',
    }))
    setResults('CSS validation passed ✓\nNo syntax errors found.\nAll selectors are valid.')
  }

  const handleRunJS = () => {
    // Simulate JavaScript execution
    try {
      // This is just for demo - don't actually eval user code in production
      const result = 'JavaScript code syntax is valid ✓'
      setResults(result)
      dispatch(addNotification({
        type: 'success',
        message: 'JavaScript code validated successfully!',
      }))
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: 'JavaScript syntax error detected!',
      }))
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('editor.title', 'Code Editors')}</h1>
        <p className="text-muted-foreground">
          {t('editor.subtitle', 'Interactive code editors with syntax highlighting and execution capabilities')}
        </p>
      </div>

      {/* Features Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Editor Features</CardTitle>
          <CardDescription>
            Powered by Monaco Editor with advanced features for web development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Syntax Highlighting</Badge>
            <Badge variant="secondary">Auto-completion</Badge>
            <Badge variant="secondary">Error Detection</Badge>
            <Badge variant="secondary">Code Formatting</Badge>
            <Badge variant="secondary">Dark/Light Theme</Badge>
            <Badge variant="secondary">Multi-language Support</Badge>
            <Badge variant="secondary">Keyboard Shortcuts</Badge>
            <Badge variant="secondary">Find & Replace</Badge>
            <Badge variant="secondary">Rich Text Editing</Badge>
            <Badge variant="secondary">WYSIWYG Editor</Badge>
          </div>
        </CardContent>
      </Card>

      {/* SQL Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">SQL Editor</h2>
          <Badge>Database Queries</Badge>
        </div>
        <CodeEditor
          language="sql"
          value={sqlCode}
          onChange={setSqlCode}
          height={300}
          onRun={handleRunSQL}
          onFormat={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'SQL code formatted successfully!',
            }))
          }}
          onClear={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'SQL editor cleared.',
            }))
          }}
        />
      </div>

      {/* CSS Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">CSS Editor</h2>
          <Badge variant="info">Styling</Badge>
        </div>
        <CodeEditor
          language="css"
          value={cssCode}
          onChange={setCssCode}
          height={300}
          onRun={handleRunCSS}
          onFormat={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'CSS code formatted successfully!',
            }))
          }}
          onClear={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'CSS editor cleared.',
            }))
          }}
        />
      </div>

      {/* JavaScript Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">JavaScript Editor</h2>
          <Badge variant="warning">Scripting</Badge>
        </div>
        <CodeEditor
          language="javascript"
          value={jsCode}
          onChange={setJsCode}
          height={300}
          onRun={handleRunJS}
          onFormat={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'JavaScript code formatted successfully!',
            }))
          }}
          onClear={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'JavaScript editor cleared.',
            }))
          }}
        />
      </div>

      {/* Rich Text Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Rich Text Editor</h2>
          <Badge variant="success">WYSIWYG</Badge>
        </div>
        <SafeRichTextEditor
          value={richTextContent}
          onChange={setRichTextContent}
          height={350}
          placeholder="Start writing your rich content here..."
          onSave={() => {
            dispatch(addNotification({
              type: 'success',
              message: 'Rich text content saved successfully!',
            }))
          }}
          onClear={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'Rich text editor cleared.',
            }))
          }}
        />
      </div>

      {/* Compact Rich Text Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Compact Rich Text Editor</h2>
          <Badge variant="info">Inline</Badge>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Compact Editor Example</CardTitle>
            <CardDescription>
              A simplified rich text editor for inline editing and comments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SafeCompactRichTextEditor
              value={compactContent}
              onChange={setCompactContent}
              placeholder="Add a comment or note..."
            />
          </CardContent>
        </Card>
      </div>

      {/* Results Panel */}
      {results && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Execution Results
              <Badge variant="success">Output</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto whitespace-pre-wrap">
              {results}
            </pre>
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setResults('')}
              >
                Clear Results
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Usage Examples */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Examples</CardTitle>
          <CardDescription>
            Common use cases for the code editors in web applications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">SQL Editor</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Database query builder</li>
                <li>• Report generation</li>
                <li>• Data analysis tools</li>
                <li>• Admin dashboards</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">CSS Editor</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Theme customization</li>
                <li>• Style playground</li>
                <li>• Component styling</li>
                <li>• CSS learning tools</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">JavaScript Editor</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Code snippets</li>
                <li>• Function testing</li>
                <li>• API integration</li>
                <li>• Automation scripts</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Rich Text Editor</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Content management</li>
                <li>• Blog posts & articles</li>
                <li>• Email templates</li>
                <li>• Documentation</li>
                <li>• Comments & reviews</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
