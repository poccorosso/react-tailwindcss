import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GenericForm } from '@/components/forms/GenericForm'
import { Markdown, MarkdownEditor } from '@/components/ui/markdown'
import { useNotifications } from '@/components/ui/alert-system'
import type { FormConfig, AdvancedFormConfig } from '@/components/forms/types'

// Sample form schemas
const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  priority: z.enum(['low', 'medium', 'high']),
  newsletter: z.boolean().optional(),
})

const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email'),
  birthDate: z.date().optional(),
  bio: z.string().max(500, 'Bio is too long').optional(),
  country: z.string().optional(),
  notifications: z.boolean().optional(),
  theme: z.enum(['light', 'dark', 'system']),
})

type ContactFormData = z.infer<typeof contactSchema>
type ProfileFormData = z.infer<typeof profileSchema>

export default function FormsDemoPage() {
  const { t } = useTranslation()
  const { showNotification } = useNotifications()
  const [markdownContent, setMarkdownContent] = useState(`# Welcome to Markdown Demo

This is a **comprehensive** markdown editor with live preview.

## Features

- ✅ **GitHub Flavored Markdown** support
- ✅ Syntax highlighting for code blocks
- ✅ Tables, task lists, and more
- ✅ Dark/light theme support

### Code Example

\`\`\`typescript
interface User {
  id: number
  name: string
  email: string
}

const createUser = (data: Partial<User>): User => {
  return {
    id: Date.now(),
    ...data,
  } as User
}
\`\`\`

### Task List

- [x] Create markdown component
- [x] Add syntax highlighting
- [ ] Add more features
- [ ] Write documentation

### Table Example

| Feature | Status | Priority |
|---------|--------|----------|
| Forms | ✅ Complete | High |
| Markdown | ✅ Complete | High |
| Tables | ✅ Complete | Medium |

> **Note**: This is a blockquote example with some important information.

---

That's all for now! 🎉`)

  // Simple contact form configuration
  const contactFormConfig: FormConfig<ContactFormData> = {
    schema: contactSchema,
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      priority: 'medium',
      newsletter: false,
    },
    fields: [
      {
        name: 'name',
        type: 'text',
        label: 'Full Name',
        placeholder: 'Enter your full name',
        required: true,
      },
      {
        name: 'email',
        type: 'email',
        label: 'Email Address',
        placeholder: 'Enter your email',
        required: true,
      },
      {
        name: 'phone',
        type: 'tel',
        label: 'Phone Number',
        placeholder: 'Enter your phone number',
      },
      {
        name: 'subject',
        type: 'text',
        label: 'Subject',
        placeholder: 'What is this about?',
        required: true,
      },
      {
        name: 'priority',
        type: 'select',
        label: 'Priority',
        required: true,
        options: [
          { value: 'low', label: 'Low Priority' },
          { value: 'medium', label: 'Medium Priority' },
          { value: 'high', label: 'High Priority' },
        ],
      },
      {
        name: 'message',
        type: 'textarea',
        label: 'Message',
        placeholder: 'Tell us more...',
        required: true,
        rows: 5,
        maxLength: 1000,
      },
      {
        name: 'newsletter',
        type: 'checkbox',
        label: 'Subscribe to Newsletter',
        description: 'Get updates about new features and announcements',
      },
    ],
  }

  // Advanced profile form with sections
  const profileFormConfig: AdvancedFormConfig<ProfileFormData> = {
    schema: profileSchema,
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      bio: '',
      country: '',
      notifications: true,
      theme: 'system',
    },
    sections: [
      {
        title: 'Personal Information',
        description: 'Basic details about yourself',
        fields: [
          {
            name: 'firstName',
            type: 'text',
            label: 'First Name',
            placeholder: 'Enter your first name',
            required: true,
          },
          {
            name: 'lastName',
            type: 'text',
            label: 'Last Name',
            placeholder: 'Enter your last name',
            required: true,
          },
          {
            name: 'email',
            type: 'email',
            label: 'Email Address',
            placeholder: 'Enter your email',
            required: true,
          },
          {
            name: 'birthDate',
            type: 'date',
            label: 'Birth Date',
            maxDate: new Date(),
          },
        ],
      },
      {
        title: 'Profile Details',
        description: 'Additional information about yourself',
        collapsible: true,
        defaultExpanded: true,
        fields: [
          {
            name: 'bio',
            type: 'textarea',
            label: 'Bio',
            placeholder: 'Tell us about yourself...',
            rows: 4,
            maxLength: 500,
          },
          {
            name: 'country',
            type: 'select',
            label: 'Country',
            options: [
              { value: '', label: 'Select Country' },
              { value: 'us', label: 'United States' },
              { value: 'cn', label: 'China' },
              { value: 'jp', label: 'Japan' },
              { value: 'uk', label: 'United Kingdom' },
              { value: 'de', label: 'Germany' },
              { value: 'fr', label: 'France' },
            ],
          },
        ],
      },
      {
        title: 'Preferences',
        description: 'Customize your experience',
        collapsible: true,
        defaultExpanded: false,
        fields: [
          {
            name: 'theme',
            type: 'select',
            label: 'Theme Preference',
            required: true,
            options: [
              { value: 'light', label: 'Light Theme' },
              { value: 'dark', label: 'Dark Theme' },
              { value: 'system', label: 'System Default' },
            ],
          },
          {
            name: 'notifications',
            type: 'checkbox',
            label: 'Enable Notifications',
            description: 'Receive notifications about important updates',
          },
        ],
      },
    ],
  }

  const handleContactSubmit = async (data: ContactFormData) => {
    console.log('Contact form submitted:', data)
    showNotification({
      type: 'success',
      title: 'Message Sent!',
      message: 'Thank you for your message. We\'ll get back to you soon.',
    })
  }

  const handleProfileSubmit = async (data: ProfileFormData) => {
    console.log('Profile form submitted:', data)
    showNotification({
      type: 'success',
      title: 'Profile Updated!',
      message: 'Your profile has been successfully updated.',
    })
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Forms & Markdown Demo</h1>
        <p className="text-muted-foreground">
          Showcase of React Hook Form integration and Markdown rendering
        </p>
      </div>

      <Tabs defaultValue="forms" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="forms">Generic Forms</TabsTrigger>
          <TabsTrigger value="advanced">Advanced Forms</TabsTrigger>
          <TabsTrigger value="markdown">Markdown</TabsTrigger>
        </TabsList>

        <TabsContent value="forms" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Simple Contact Form</CardTitle>
              <CardDescription>
                A basic form built with React Hook Form and Zod validation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GenericForm
                config={contactFormConfig}
                onSubmit={handleContactSubmit}
                submitText="Send Message"
                showResetButton={true}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Profile Form</CardTitle>
              <CardDescription>
                A complex form with sections, collapsible groups, and various field types
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GenericForm
                config={profileFormConfig}
                onSubmit={handleProfileSubmit}
                submitText="Update Profile"
                showResetButton={true}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="markdown" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Markdown Editor & Renderer</CardTitle>
              <CardDescription>
                GitHub Flavored Markdown with syntax highlighting and live preview
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MarkdownEditor
                value={markdownContent}
                onChange={setMarkdownContent}
                placeholder="Write your markdown here..."
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Rendered Markdown</CardTitle>
              <CardDescription>
                How the markdown content appears when rendered
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Markdown>{markdownContent}</Markdown>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
