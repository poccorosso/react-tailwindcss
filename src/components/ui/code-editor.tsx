import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Editor, { OnMount } from '@monaco-editor/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppSelector } from '@/store'
import { selectEffectiveTheme } from '@/store/slices/themeSlice'
import { cn } from '@/utils/cn'

export interface CodeEditorProps {
  language: 'sql' | 'css' | 'javascript' | 'typescript' | 'json' | 'html'
  value: string
  onChange: (value: string) => void
  height?: string | number
  readOnly?: boolean
  className?: string
  showActions?: boolean
  onRun?: () => void
  onFormat?: () => void
  onClear?: () => void
}

const languageConfig = {
  sql: {
    defaultValue: `-- SQL Query Example
SELECT 
    users.id,
    users.name,
    users.email,
    COUNT(orders.id) as order_count
FROM users
LEFT JOIN orders ON users.id = orders.user_id
WHERE users.created_at >= '2024-01-01'
GROUP BY users.id, users.name, users.email
ORDER BY order_count DESC
LIMIT 10;`,
    placeholder: 'Enter your SQL query here...',
  },
  css: {
    defaultValue: `/* CSS Styles Example */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  transition: transform 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
}`,
    placeholder: 'Enter your CSS styles here...',
  },
  javascript: {
    defaultValue: `// JavaScript Example
function fetchUserData(userId) {
  return fetch(\`/api/users/\${userId}\`)
    .then(response => response.json())
    .then(data => {
      console.log('User data:', data);
      return data;
    })
    .catch(error => {
      console.error('Error fetching user:', error);
      throw error;
    });
}

// Usage
fetchUserData(123)
  .then(user => {
    document.getElementById('username').textContent = user.name;
  });`,
    placeholder: 'Enter your JavaScript code here...',
  },
  typescript: {
    defaultValue: `// TypeScript Example
interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

class UserService {
  private apiUrl = '/api/users';

  async getUser(id: number): Promise<User> {
    const response = await fetch(\`\${this.apiUrl}/\${id}\`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return response.json();
  }

  async createUser(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return response.json();
  }
}`,
    placeholder: 'Enter your TypeScript code here...',
  },
  json: {
    defaultValue: `{
  "name": "hikari",
  "version": "1.0.0",
  "description": "A modern React application",
  "main": "index.js",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.1.1",
    "react-dom": "^19.1.1"
  },
  "devDependencies": {
    "@types/react": "^19.1.1",
    "typescript": "~5.6.2",
    "vite": "^6.0.1"
  }
}`,
    placeholder: 'Enter your JSON here...',
  },
  html: {
    defaultValue: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hikari - Modern React App</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 0;
            padding: 2rem;
            background: #f5f5f5;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to Hikari</h1>
        <p>A modern React application showcasing the latest web technologies.</p>
    </div>
</body>
</html>`,
    placeholder: 'Enter your HTML here...',
  },
}

export function CodeEditor({
  language,
  value,
  onChange,
  height = 400,
  readOnly = false,
  className,
  showActions = true,
  onRun,
  onFormat,
  onClear,
}: CodeEditorProps) {
  const { t } = useTranslation()
  const theme = useAppSelector(selectEffectiveTheme)
  const editorRef = useRef<any>(null)

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor

    // Configure editor options
    editor.updateOptions({
      fontSize: 14,
      lineHeight: 1.5,
      minimap: { enabled: Number(height) > 300 },
      scrollBeyondLastLine: false,
      automaticLayout: true,
      tabSize: 2,
      insertSpaces: true,
      wordWrap: 'on',
    })

    // Add custom SQL keywords if language is SQL
    if (language === 'sql') {
      monaco.languages.setLanguageConfiguration('sql', {
        comments: {
          lineComment: '--',
          blockComment: ['/*', '*/'],
        },
        brackets: [
          ['{', '}'],
          ['[', ']'],
          ['(', ')'],
        ],
        autoClosingPairs: [
          { open: '{', close: '}' },
          { open: '[', close: ']' },
          { open: '(', close: ')' },
          { open: '"', close: '"' },
          { open: "'", close: "'" },
        ],
      })
    }
  }

  const handleFormat = () => {
    if (editorRef.current) {
      editorRef.current.getAction('editor.action.formatDocument').run()
    }
    onFormat?.()
  }

  const handleClear = () => {
    onChange('')
    onClear?.()
  }

  const handleRun = () => {
    onRun?.()
  }

  const config = languageConfig[language]
  const displayValue = value || config.defaultValue

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {t(`editor.${language}`)}
          </CardTitle>
          {showActions && (
            <div className="flex gap-2">
              {onRun && (
                <Button size="sm" onClick={handleRun}>
                  {t('editor.run')}
                </Button>
              )}
              <Button size="sm" variant="outline" onClick={handleFormat}>
                {t('editor.format')}
              </Button>
              <Button size="sm" variant="outline" onClick={handleClear}>
                {t('editor.clear')}
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="border rounded-b-lg overflow-hidden">
          <Editor
            height={height}
            language={language}
            value={displayValue}
            onChange={(value) => onChange(value || '')}
            onMount={handleEditorDidMount}
            theme={theme === 'dark' ? 'vs-dark' : 'light'}
            options={{
              readOnly,
              selectOnLineNumbers: true,
              roundedSelection: false,
              cursorStyle: 'line',
              automaticLayout: true,
              glyphMargin: false,
              folding: true,
              lineNumbersMinChars: 3,
              scrollbar: {
                vertical: 'auto',
                horizontal: 'auto',
              },
            }}
          />
        </div>
      </CardContent>
    </Card>
  )
}
