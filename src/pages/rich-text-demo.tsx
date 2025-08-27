import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SafeRichTextEditor, SafeCompactRichTextEditor } from '@/components/ui/safe-rich-text-editor'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAppDispatch } from '@/store'
import { addNotification } from '@/store/slices/uiSlice'

export default function RichTextDemoPage() {
  const { t } = useTranslation()
  const dispatch = useAppDispatch()
  
  const [articleContent, setArticleContent] = useState(`
    <h2>Welcome to SunEditor Integration</h2>
    <p>This is a demonstration of the <strong>SunEditor</strong> rich text editor integrated into our React application.</p>
    
    <h3>Features:</h3>
    <ul>
      <li>Full WYSIWYG editing capabilities</li>
      <li>Dark/Light theme support</li>
      <li>Image and media insertion</li>
      <li>Table creation and editing</li>
      <li>Code syntax highlighting</li>
      <li>Mathematical formula support</li>
    </ul>
    
    <blockquote>
      <p>"The best way to predict the future is to create it." - Peter Drucker</p>
    </blockquote>
    
    <p>Try editing this content and explore all the available formatting options!</p>
  `)
  
  const [commentContent, setCommentContent] = useState('')
  const [noteContent, setNoteContent] = useState('')
  const [emailContent, setEmailContent] = useState(`
    <h3>Email Template Example</h3>
    <p>Dear <strong>[Customer Name]</strong>,</p>
    <p>Thank you for your interest in our products. We're excited to share some updates with you:</p>
    <ul>
      <li>New product launches</li>
      <li>Special promotions</li>
      <li>Upcoming events</li>
    </ul>
    <p>Best regards,<br>The Hikari Team</p>
  `)

  const handleSaveArticle = () => {
    dispatch(addNotification({
      type: 'success',
      message: 'Article saved successfully!',
    }))
  }

  const handleSaveEmail = () => {
    dispatch(addNotification({
      type: 'success',
      message: 'Email template saved successfully!',
    }))
  }

  const handleExportHTML = () => {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exported Content</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
        h2, h3 { color: #333; }
        blockquote { border-left: 4px solid #ddd; margin: 0; padding-left: 20px; font-style: italic; }
    </style>
</head>
<body>
    ${articleContent}
</body>
</html>
    `
    
    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'exported-content.html'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    dispatch(addNotification({
      type: 'success',
      message: 'Content exported as HTML file!',
    }))
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Rich Text Editor Demo</h1>
          <p className="text-muted-foreground">
            Comprehensive demonstration of SunEditor integration with various use cases
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleExportHTML} variant="outline">
            Export HTML
          </Button>
        </div>
      </div>

      {/* Editor Features */}
      <Card>
        <CardHeader>
          <CardTitle>SunEditor Features</CardTitle>
          <CardDescription>
            Advanced WYSIWYG editor with comprehensive formatting capabilities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">WYSIWYG Editing</Badge>
            <Badge variant="secondary">Image Upload</Badge>
            <Badge variant="secondary">Table Editor</Badge>
            <Badge variant="secondary">Code Highlighting</Badge>
            <Badge variant="secondary">Math Formulas</Badge>
            <Badge variant="secondary">Media Embedding</Badge>
            <Badge variant="secondary">Template System</Badge>
            <Badge variant="secondary">Full Screen Mode</Badge>
            <Badge variant="secondary">Print Support</Badge>
            <Badge variant="secondary">Character Counter</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Article Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Article Editor</h2>
          <Badge variant="success">Full Featured</Badge>
        </div>
        <SafeRichTextEditor
          value={articleContent}
          onChange={setArticleContent}
          height={400}
          placeholder="Write your article here..."
          onSave={handleSaveArticle}
          onClear={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'Article editor cleared.',
            }))
          }}
        />
      </div>

      {/* Email Template Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Email Template Editor</h2>
          <Badge variant="info">Templates</Badge>
        </div>
        <SafeRichTextEditor
          value={emailContent}
          onChange={setEmailContent}
          height={300}
          placeholder="Create your email template..."
          onSave={handleSaveEmail}
          onClear={() => {
            dispatch(addNotification({
              type: 'info',
              message: 'Email template cleared.',
            }))
          }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Comment Editor */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Comment Editor
              <Badge variant="warning" className="text-xs">Compact</Badge>
            </CardTitle>
            <CardDescription>
              Simplified editor for comments and quick notes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SafeCompactRichTextEditor
              value={commentContent}
              onChange={setCommentContent}
              placeholder="Add your comment here..."
            />
            <div className="mt-4 flex gap-2">
              <Button 
                size="sm" 
                onClick={() => {
                  dispatch(addNotification({
                    type: 'success',
                    message: 'Comment posted successfully!',
                  }))
                  setCommentContent('')
                }}
                disabled={!commentContent.trim()}
              >
                Post Comment
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => setCommentContent('')}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Note Editor */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Quick Notes
              <Badge variant="info" className="text-xs">Inline</Badge>
            </CardTitle>
            <CardDescription>
              Take quick formatted notes with basic styling
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SafeCompactRichTextEditor
              value={noteContent}
              onChange={setNoteContent}
              placeholder="Jot down your thoughts..."
            />
            <div className="mt-4 flex gap-2">
              <Button 
                size="sm" 
                onClick={() => {
                  dispatch(addNotification({
                    type: 'success',
                    message: 'Note saved successfully!',
                  }))
                }}
                disabled={!noteContent.trim()}
              >
                Save Note
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => setNoteContent('')}
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Use Cases */}
      <Card>
        <CardHeader>
          <CardTitle>Rich Text Editor Use Cases</CardTitle>
          <CardDescription>
            Common applications for WYSIWYG editors in web applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold">Content Management</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Blog posts and articles</li>
                <li>• News and announcements</li>
                <li>• Product descriptions</li>
                <li>• Landing page content</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">Communication</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Email templates</li>
                <li>• Newsletter content</li>
                <li>• Internal messaging</li>
                <li>• Customer support</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">Documentation</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• User manuals</li>
                <li>• API documentation</li>
                <li>• Knowledge base</li>
                <li>• Help articles</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
