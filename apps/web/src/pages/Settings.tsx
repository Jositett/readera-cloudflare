import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/components/ui/use-toast'
import {
  Users as UsersIcon,
  AlertCircle as AlertCircleIcon,
  Lock as DatabaseLockIcon,
  Settings as DatabaseCogIcon,
  Database as DatabaseExportIcon,
  Save as DatabaseSaveIcon,
  Trash2 as DatabaseTrashIcon,
  RotateCcw as DatabaseRotateCcwIcon,
  RefreshCw as DatabaseRefreshIcon,
} from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const [profile, setProfile] = useState({
    displayName: 'John Doe',
    email: 'john@readewise.com',
    username: 'johndoe',
    bio: 'Avid reader and tech enthusiast'
  })

  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    inApp: true,
    newsletter: false
  })

  const [reading, setReading] = useState({
    fontSize: 16,
    fontFamily: 'Georgia',
    lineHeight: 1.6,
    theme: 'sepia',
    autoSaveProgress: true
  })

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showReadingActivity: true,
    allowDataCollection: true
  })

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key]
    })
  }

  const handleReadingChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setReading({
      ...reading,
      [e.target.name]: e.target.value
    })
  }

  const handlePrivacyToggle = (key: keyof typeof privacy) => {
    setPrivacy({
      ...privacy,
      [key]: !privacy[key]
    })
  }

  const handleSave = async (section: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast({
        title: 'Settings saved',
        description: `${section} settings have been updated successfully.`,
      })
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save settings. Please try again.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetSettings = () => {
    toast({
      title: 'Settings reset',
      description: 'All settings have been reset to default values.',
    })
  }

  const handleExportData = () => {
    toast({
      title: 'Data exported',
      description: 'Your data has been exported successfully.',
    })
  }

  const handleDeleteAccount = () => {
    toast({
      variant: 'destructive',
      title: 'Account deletion',
      description: 'Please contact support to delete your account.',
    })
  }

  const clearLocalStorage = () => {
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('readewise_')) {
        localStorage.removeItem(key)
      }
    })
    toast({
      title: 'Cache cleared',
      description: 'Local storage has been cleared.',
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-16 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Settings</h1>
              <p className="text-muted-foreground">Customize your ReadWise experience</p>
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" onClick={handleResetSettings}>
                <DatabaseRotateCcwIcon className="mr-2 h-4 w-4" />
                Reset Settings
              </Button>
              <Button onClick={() => handleSave(activeTab)}>
                {isLoading ? (
                  <>
                    <DatabaseRefreshIcon className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <DatabaseSaveIcon className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Settings Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid grid-cols-5">
              <TabsTrigger value="profile">
                <UsersIcon className="mr-2 h-4 w-4" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <AlertCircleIcon className="mr-2 h-4 w-4" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="reading">
                <DatabaseCogIcon className="mr-2 h-4 w-4" />
                Reading
              </TabsTrigger>
              <TabsTrigger value="privacy">
                <DatabaseLockIcon className="mr-2 h-4 w-4" />
                Privacy
              </TabsTrigger>
              <TabsTrigger value="data">
                <DatabaseExportIcon className="mr-2 h-4 w-4" />
                Data
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Profile Settings</CardTitle>
                  <CardDescription>
                    Manage your account information and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="displayName">Display Name</Label>
                      <Input
                        id="displayName"
                        name="displayName"
                        value={profile.displayName}
                        onChange={handleProfileChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        name="username"
                        value={profile.username}
                        onChange={handleProfileChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={profile.email}
                        onChange={handleProfileChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Input
                        id="bio"
                        name="bio"
                        value={profile.bio}
                        onChange={handleProfileChange}
                        placeholder="Tell us about yourself"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <Button onClick={() => handleSave('profile')}>
                      <DatabaseSaveIcon className="mr-2 h-4 w-4" />
                      Save Profile
                    </Button>
                    <Button variant="outline">Change Avatar</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Notification Settings</CardTitle>
                  <CardDescription>
                    Choose how and when you want to be notified
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="email-notifications">Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive updates via email</p>
                      </div>
                      <Switch
                        id="email-notifications"
                        checked={notifications.email}
                        onCheckedChange={() => handleNotificationToggle('email')}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="push-notifications">Push Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive browser notifications</p>
                      </div>
                      <Switch
                        id="push-notifications"
                        checked={notifications.push}
                        onCheckedChange={() => handleNotificationToggle('push')}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="inapp-notifications">In-App Notifications</Label>
                        <p className="text-sm text-muted-foreground">Show notifications in the app</p>
                      </div>
                      <Switch
                        id="inapp-notifications"
                        checked={notifications.inApp}
                        onCheckedChange={() => handleNotificationToggle('inApp')}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="newsletter">Newsletter</Label>
                        <p className="text-sm text-muted-foreground">Receive our weekly newsletter</p>
                      </div>
                      <Switch
                        id="newsletter"
                        checked={notifications.newsletter}
                        onCheckedChange={() => handleNotificationToggle('newsletter')}
                      />
                    </div>
                  </div>
                  <Button onClick={() => handleSave('notifications')}>
                    <DatabaseSaveIcon className="mr-2 h-4 w-4" />
                    Save Notifications
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reading" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Reading Settings</CardTitle>
                  <CardDescription>
                    Customize your reading experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fontSize">Font Size</Label>
                      <Input
                        id="fontSize"
                        name="fontSize"
                        type="number"
                        value={reading.fontSize}
                        onChange={(e) => setReading({...reading, fontSize: parseInt(e.target.value)})}
                        min="12"
                        max="24"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fontFamily">Font Family</Label>
                      <select
                        id="fontFamily"
                        name="fontFamily"
                        value={reading.fontFamily}
                        onChange={handleReadingChange}
                        className="w-full px-3 py-2 border border-input bg-background rounded-md"
                      >
                        <option value="Georgia">Georgia</option>
                        <option value="Arial">Arial</option>
                        <option value="Times New Roman">Times New Roman</option>
                        <option value="Courier New">Courier New</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lineHeight">Line Height</Label>
                      <select
                        id="lineHeight"
                        name="lineHeight"
                        value={reading.lineHeight}
                        onChange={handleReadingChange}
                        className="w-full px-3 py-2 border border-input bg-background rounded-md"
                      >
                        <option value="1.4">1.4</option>
                        <option value="1.6">1.6</option>
                        <option value="1.8">1.8</option>
                        <option value="2.0">2.0</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="theme">Theme</Label>
                      <select
                        id="theme"
                        name="theme"
                        value={reading.theme}
                        onChange={handleReadingChange}
                        className="w-full px-3 py-2 border border-input bg-background rounded-md"
                      >
                        <option value="default">Default</option>
                        <option value="sepia">Sepia</option>
                        <option value="dark">Dark</option>
                        <option value="light">Light</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="auto-save"
                      checked={reading.autoSaveProgress}
                      onCheckedChange={() => setReading({...reading, autoSaveProgress: !reading.autoSaveProgress})}
                    />
                    <Label htmlFor="auto-save">Auto-save reading progress</Label>
                  </div>
                  <Button onClick={() => handleSave('reading')}>
                    <DatabaseSaveIcon className="mr-2 h-4 w-4" />
                    Save Reading Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="privacy" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Privacy Settings</CardTitle>
                  <CardDescription>
                    Control your privacy and data sharing preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="profile-visibility">Profile Visibility</Label>
                        <p className="text-sm text-muted-foreground">Who can see your profile</p>
                      </div>
                      <select
                        id="profile-visibility"
                        value={privacy.profileVisibility}
                        onChange={(e) => setPrivacy({...privacy, profileVisibility: e.target.value})}
                        className="px-3 py-2 border border-input bg-background rounded-md"
                      >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="reading-activity">Show Reading Activity</Label>
                        <p className="text-sm text-muted-foreground">Display your reading activity to others</p>
                      </div>
                      <Switch
                        id="reading-activity"
                        checked={privacy.showReadingActivity}
                        onCheckedChange={() => handlePrivacyToggle('showReadingActivity')}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="data-collection">Allow Data Collection</Label>
                        <p className="text-sm text-muted-foreground">Help us improve by sharing anonymous usage data</p>
                      </div>
                      <Switch
                        id="data-collection"
                        checked={privacy.allowDataCollection}
                        onCheckedChange={() => handlePrivacyToggle('allowDataCollection')}
                      />
                    </div>
                  </div>
                  <Button onClick={() => handleSave('privacy')}>
                    <DatabaseSaveIcon className="mr-2 h-4 w-4" />
                    Save Privacy Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="data" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Data Management</CardTitle>
                  <CardDescription>
                    Manage your data, export information, or delete your account
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2">Export Your Data</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Download a copy of all your data, including reading history, highlights, and bookmarks.
                      </p>
                      <Button onClick={handleExportData}>
                        <DatabaseExportIcon className="mr-2 h-4 w-4" />
                        Export Data
                      </Button>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2">Clear Cache</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Clear local storage and cached data to resolve issues or free up space.
                      </p>
                      <Button variant="outline" onClick={clearLocalStorage}>
                        <DatabaseTrashIcon className="mr-2 h-4 w-4" />
                        Clear Local Storage
                      </Button>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2 text-destructive">Delete Account</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Permanently delete your account and all associated data. This action cannot be undone.
                      </p>
                      <Button variant="destructive" onClick={handleDeleteAccount}>
                        <DatabaseTrashIcon className="mr-2 h-4 w-4" />
                        Delete Account
                      </Button>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}