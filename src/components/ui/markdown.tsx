import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import { useAppSelector } from '@/store'
import { selectEffectiveTheme } from '@/store/slices/themeSlice'
import { cn } from '@/utils/cn'

// Import highlight.js styles
import 'highlight.js/styles/github.css'
import 'highlight.js/styles/github-dark.css'

interface MarkdownProps {
  children: string
  className?: string
  allowHtml?: boolean
  components?: Record<string, React.ComponentType<any>>
}

export function Markdown({ 
  children, 
  className, 
  allowHtml = false,
  components = {} 
}: MarkdownProps) {
  const theme = useAppSelector(selectEffectiveTheme)

  const defaultComponents = {
    // Headings
    h1: ({ children, ...props }: any) => (
      <h1 className="text-3xl font-bold tracking-tight mb-6 pb-2 border-b" {...props}>
        {children}
      </h1>
    ),
    h2: ({ children, ...props }: any) => (
      <h2 className="text-2xl font-semibold tracking-tight mb-4 pb-2 border-b" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }: any) => (
      <h3 className="text-xl font-semibold tracking-tight mb-3" {...props}>
        {children}
      </h3>
    ),
    h4: ({ children, ...props }: any) => (
      <h4 className="text-lg font-semibold tracking-tight mb-2" {...props}>
        {children}
      </h4>
    ),
    h5: ({ children, ...props }: any) => (
      <h5 className="text-base font-semibold tracking-tight mb-2" {...props}>
        {children}
      </h5>
    ),
    h6: ({ children, ...props }: any) => (
      <h6 className="text-sm font-semibold tracking-tight mb-2" {...props}>
        {children}
      </h6>
    ),

    // Paragraphs and text
    p: ({ children, ...props }: any) => (
      <p className="mb-4 leading-7" {...props}>
        {children}
      </p>
    ),
    
    // Links
    a: ({ children, href, ...props }: any) => (
      <a
        href={href}
        className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
      </a>
    ),

    // Lists
    ul: ({ children, ...props }: any) => (
      <ul className="mb-4 ml-6 list-disc space-y-1" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }: any) => (
      <ol className="mb-4 ml-6 list-decimal space-y-1" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }: any) => (
      <li className="leading-7" {...props}>
        {children}
      </li>
    ),

    // Code
    code: ({ children, className, ...props }: any) => {
      const isInline = !className
      
      if (isInline) {
        return (
          <code
            className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold"
            {...props}
          >
            {children}
          </code>
        )
      }
      
      return (
        <code className={className} {...props}>
          {children}
        </code>
      )
    },
    
    pre: ({ children, ...props }: any) => (
      <pre
        className={cn(
          'mb-4 overflow-x-auto rounded-lg border bg-muted p-4',
          theme === 'dark' ? 'hljs-dark' : 'hljs-light'
        )}
        {...props}
      >
        {children}
      </pre>
    ),

    // Blockquotes
    blockquote: ({ children, ...props }: any) => (
      <blockquote
        className="mb-4 border-l-4 border-primary/20 pl-4 italic text-muted-foreground"
        {...props}
      >
        {children}
      </blockquote>
    ),

    // Tables
    table: ({ children, ...props }: any) => (
      <div className="mb-4 overflow-x-auto">
        <table className="w-full border-collapse border border-border" {...props}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }: any) => (
      <thead className="bg-muted/50" {...props}>
        {children}
      </thead>
    ),
    tbody: ({ children, ...props }: any) => (
      <tbody {...props}>
        {children}
      </tbody>
    ),
    tr: ({ children, ...props }: any) => (
      <tr className="border-b border-border hover:bg-muted/25 transition-colors" {...props}>
        {children}
      </tr>
    ),
    th: ({ children, ...props }: any) => (
      <th className="border border-border px-4 py-2 text-left font-semibold" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }: any) => (
      <td className="border border-border px-4 py-2" {...props}>
        {children}
      </td>
    ),

    // Horizontal rule
    hr: ({ ...props }: any) => (
      <hr className="my-8 border-border" {...props} />
    ),

    // Images
    img: ({ src, alt, ...props }: any) => (
      <img
        src={src}
        alt={alt}
        className="mb-4 max-w-full h-auto rounded-lg border"
        {...props}
      />
    ),

    // Task lists (GitHub Flavored Markdown)
    input: ({ type, checked, ...props }: any) => {
      if (type === 'checkbox') {
        return (
          <input
            type="checkbox"
            checked={checked}
            disabled
            className="mr-2 accent-primary"
            {...props}
          />
        )
      }
      return <input type={type} {...props} />
    },

    // Strikethrough
    del: ({ children, ...props }: any) => (
      <del className="line-through opacity-70" {...props}>
        {children}
      </del>
    ),

    // Strong and emphasis
    strong: ({ children, ...props }: any) => (
      <strong className="font-semibold" {...props}>
        {children}
      </strong>
    ),
    em: ({ children, ...props }: any) => (
      <em className="italic" {...props}>
        {children}
      </em>
    ),
  }

  const mergedComponents = { ...defaultComponents, ...components }

  return (
    <div className={cn('prose prose-neutral dark:prose-invert max-w-none', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeHighlight,
          ...(allowHtml ? [rehypeRaw] : []),
        ]}
        components={mergedComponents}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}

// Specialized components for common use cases
export function MarkdownPreview({ 
  content, 
  className 
}: { 
  content: string
  className?: string 
}) {
  return (
    <div className={cn('border rounded-lg p-4 bg-background', className)}>
      <Markdown>{content}</Markdown>
    </div>
  )
}

export function MarkdownEditor({
  value,
  onChange,
  placeholder = 'Write your markdown here...',
  className,
  showPreview = true,
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  showPreview?: boolean
}) {
  return (
    <div className={cn('space-y-4', className)}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Markdown</label>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full h-64 p-3 border rounded-lg resize-none font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        {showPreview && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Preview</label>
            <div className="h-64 overflow-y-auto border rounded-lg p-3 bg-muted/25">
              <Markdown>{value}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
