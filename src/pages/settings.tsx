import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Settings {
  theme: 'light' | 'dark' | 'system'
  notifications: {
    email: boolean
    push: boolean
    marketing: boolean
  }
  privacy: {
    profileVisible: boolean
    activityTracking: boolean
    dataCollection: boolean
  }
  performance: {
    animations: boolean
    preloadPages: boolean
    cacheEnabled: boolean
  }
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    theme: 'system',
    notifications: {
      email: true,
      push: false,
      marketing: false,
    },
    privacy: {
      profileVisible: true,
      activityTracking: false,
      dataCollection: false,
    },
    performance: {
      animations: true,
      preloadPages: true,
      cacheEnabled: true,
    },
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    // Simulate saving settings
    console.log('Saving settings:', settings)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const updateSetting = (category: keyof Settings, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }))
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your application preferences and configuration
        </p>
      </div>

      <div className="grid gap-6">
        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>
              Customize how the application looks and feels
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Theme</label>
              <div className="flex gap-2 mt-2">
                {(['light', 'dark', 'system'] as const).map((theme) => (
                  <Button
                    key={theme}
                    variant={settings.theme === theme ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => updateSetting('theme', 'theme', theme)}
                  >
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Configure how you receive notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(settings.notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">
                    {key.charAt(0).toUpperCase() + key.slice(1)} Notifications
                  </label>
                  <p className="text-sm text-muted-foreground">
                    {key === 'email' && 'Receive notifications via email'}
                    {key === 'push' && 'Receive push notifications in your browser'}
                    {key === 'marketing' && 'Receive marketing and promotional emails'}
                  </p>
                </div>
                <Button
                  variant={value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => updateSetting('notifications', key, !value)}
                >
                  {value ? 'Enabled' : 'Disabled'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Privacy</CardTitle>
            <CardDescription>
              Control your privacy and data sharing preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(settings.privacy).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </label>
                  <p className="text-sm text-muted-foreground">
                    {key === 'profileVisible' && 'Make your profile visible to other users'}
                    {key === 'activityTracking' && 'Allow tracking of your activity for analytics'}
                    {key === 'dataCollection' && 'Allow collection of usage data for improvements'}
                  </p>
                </div>
                <Button
                  variant={value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => updateSetting('privacy', key, !value)}
                >
                  {value ? 'Enabled' : 'Disabled'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Performance Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Performance</CardTitle>
            <CardDescription>
              Optimize application performance and loading behavior
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(settings.performance).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </label>
                  <p className="text-sm text-muted-foreground">
                    {key === 'animations' && 'Enable smooth animations and transitions'}
                    {key === 'preloadPages' && 'Preload pages on hover for faster navigation'}
                    {key === 'cacheEnabled' && 'Cache data to reduce loading times'}
                  </p>
                </div>
                <Button
                  variant={value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => updateSetting('performance', key, !value)}
                >
                  {value ? 'Enabled' : 'Disabled'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saved}>
            {saved ? 'Settings Saved!' : 'Save Settings'}
          </Button>
        </div>
      </div>
    </div>
  )
}
