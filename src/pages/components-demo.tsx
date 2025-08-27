import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TextField } from '@/components/ui/text-field'
import { DatePicker, DateTimePicker } from '@/components/ui/date-picker'
import { DataTable, cellRenderers, type DataTableColumn } from '@/components/ui/data-table'
import { AlertContainer, useNotifications } from '@/components/ui/alert-system'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// Sample data for the table
interface SampleUser {
  id: number
  name: string
  email: string
  role: string
  status: 'active' | 'inactive' | 'pending'
  joinDate: string
  lastLogin: string
  salary: number
  isVerified: boolean
}

const sampleUsers: SampleUser[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'active',
    joinDate: '2023-01-15',
    lastLogin: '2024-01-20T10:30:00Z',
    salary: 75000,
    isVerified: true,
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2023-03-22',
    lastLogin: '2024-01-19T14:45:00Z',
    salary: 65000,
    isVerified: true,
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    role: 'Moderator',
    status: 'inactive',
    joinDate: '2023-06-10',
    lastLogin: '2024-01-10T09:15:00Z',
    salary: 55000,
    isVerified: false,
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@example.com',
    role: 'User',
    status: 'pending',
    joinDate: '2024-01-01',
    lastLogin: '2024-01-18T16:20:00Z',
    salary: 60000,
    isVerified: false,
  },
]

export default function ComponentsDemoPage() {
  const { t } = useTranslation()
  const { showNotification, showAlert, showApiError, showApiSuccess } = useNotifications()
  
  // Form states
  const [textValue, setTextValue] = useState('')
  const [emailValue, setEmailValue] = useState('')
  const [passwordValue, setPasswordValue] = useState('')
  const [multilineValue, setMultilineValue] = useState('')
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedDateTime, setSelectedDateTime] = useState<Date>()
  
  // Table states
  const [selectedUsers, setSelectedUsers] = useState<SampleUser[]>([])

  // Table columns configuration
  const userColumns: DataTableColumn<SampleUser>[] = [
    {
      field: 'id',
      headerName: 'ID',
      width: 80,
      pinned: 'left',
    },
    {
      field: 'name',
      headerName: 'Name',
      width: 150,
      pinned: 'left',
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 200,
    },
    {
      field: 'role',
      headerName: 'Role',
      width: 120,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      cellRenderer: (params) => {
        const status = params.value
        const variant = status === 'active' ? 'success' : status === 'inactive' ? 'destructive' : 'warning'
        return `<span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${variant === 'success' ? 'green' : variant === 'destructive' ? 'red' : 'yellow'}-100 text-${variant === 'success' ? 'green' : variant === 'destructive' ? 'red' : 'yellow'}-800">${status}</span>`
      },
    },
    {
      field: 'joinDate',
      headerName: 'Join Date',
      width: 120,
      cellRenderer: cellRenderers.date,
    },
    {
      field: 'lastLogin',
      headerName: 'Last Login',
      width: 150,
      valueFormatter: (params) => {
        if (!params.value) return 'Never'
        return new Date(params.value).toLocaleString()
      },
    },
    {
      field: 'salary',
      headerName: 'Salary',
      width: 120,
      cellRenderer: cellRenderers.currency,
    },
    {
      field: 'isVerified',
      headerName: 'Verified',
      width: 100,
      cellRenderer: cellRenderers.boolean,
    },
  ]

  const handleNotificationTest = () => {
    showNotification({
      type: 'success',
      title: 'Test Notification',
      message: 'This is a test notification that will auto-dismiss in 5 seconds.',
      duration: 5000,
    })
  }

  const handleAlertTest = () => {
    showAlert({
      type: 'warning',
      title: 'Test Alert',
      message: 'This is a test alert that stays until dismissed.',
      dismissible: true,
    })
  }

  const handleApiErrorTest = () => {
    const mockError = {
      response: {
        data: {
          message: 'Failed to fetch user data. Please try again later.',
        },
      },
    }
    showApiError(mockError, 'API Request Failed')
  }

  const handleApiSuccessTest = () => {
    showApiSuccess('User data has been successfully updated!', 'Update Successful')
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Components Demo</h1>
        <p className="text-muted-foreground">
          Showcase of all custom UI components with interactive examples
        </p>
      </div>

      <AlertContainer />

      <Tabs defaultValue="forms" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="forms">Forms</TabsTrigger>
          <TabsTrigger value="dates">Date Pickers</TabsTrigger>
          <TabsTrigger value="tables">Data Tables</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="forms" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Text Field Components</CardTitle>
              <CardDescription>
                Advanced text input components with validation, icons, and helper text
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextField
                  label="Basic Text Field"
                  placeholder="Enter some text..."
                  value={textValue}
                  onChange={(e) => setTextValue(e.target.value)}
                  helperText="This is a helper text"
                />

                <TextField
                  label="Email Field"
                  type="email"
                  placeholder="Enter your email..."
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  startIcon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  }
                  error={emailValue && !emailValue.includes('@')}
                  errorMessage="Please enter a valid email address"
                />

                <TextField
                  label="Password Field"
                  type="password"
                  placeholder="Enter password..."
                  value={passwordValue}
                  onChange={(e) => setPasswordValue(e.target.value)}
                  required
                  maxLength={20}
                  showCharCount
                  helperText="Password must be at least 8 characters"
                />

                <TextField
                  label="Multiline Text"
                  multiline
                  rows={4}
                  placeholder="Enter multiple lines of text..."
                  value={multilineValue}
                  onChange={(e) => setMultilineValue(e.target.value)}
                  maxLength={200}
                  showCharCount
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Date & Time Pickers</CardTitle>
              <CardDescription>
                Date and datetime picker components with validation and formatting
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DatePicker
                  label="Date Picker"
                  value={selectedDate}
                  onChange={setSelectedDate}
                  placeholder="Select a date..."
                  helperText="Choose any date"
                />

                <DateTimePicker
                  label="Date Time Picker"
                  value={selectedDateTime}
                  onChange={setSelectedDateTime}
                  placeholder="Select date and time..."
                  timeFormat="12h"
                  helperText="Choose date and time"
                />
              </div>

              {(selectedDate || selectedDateTime) && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Selected Values:</h4>
                  {selectedDate && (
                    <p className="text-sm">Date: {selectedDate.toLocaleDateString()}</p>
                  )}
                  {selectedDateTime && (
                    <p className="text-sm">DateTime: {selectedDateTime.toLocaleString()}</p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tables" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Data Table with AG Grid</CardTitle>
              <CardDescription>
                Advanced data table with sorting, filtering, pagination, and export
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                data={sampleUsers}
                columns={userColumns}
                height={400}
                rowSelection="multiple"
                onSelectionChanged={setSelectedUsers}
                pagination={true}
                paginationPageSize={10}
                enableSearch={true}
                enableExport={true}
                enableColumnFilter={true}
                sideBar={true}
              />
              
              {selectedUsers.length > 0 && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Selected Users:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedUsers.map((user) => (
                      <Badge key={user.id} variant="secondary">
                        {user.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification & Alert System</CardTitle>
              <CardDescription>
                RTK-based notification system with toast notifications and page alerts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button onClick={handleNotificationTest}>
                  Show Notification
                </Button>
                <Button onClick={handleAlertTest} variant="outline">
                  Show Alert
                </Button>
                <Button onClick={handleApiErrorTest} variant="destructive">
                  API Error
                </Button>
                <Button onClick={handleApiSuccessTest} variant="default">
                  API Success
                </Button>
              </div>
              
              <div className="text-sm text-muted-foreground">
                <p>• Notifications appear as toast messages in the top-right corner</p>
                <p>• Alerts appear at the top of the page content</p>
                <p>• Both support different types: success, error, warning, info</p>
                <p>• Notifications auto-dismiss, alerts stay until dismissed</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
