import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { SectionHeader } from "@/components/dashboard/section-header";

function GeneralSettings() {
  return (
    <Card className="space-y-6 p-6">
      <div>
        <h3 className="text-lg font-semibold">General Settings</h3>
        <p className="text-muted-foreground text-sm">Manage your account preferences.</p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="siteName">Site Name</Label>
          <Input id="siteName" defaultValue="AnalyticsHub" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="siteDescription">Site Description</Label>
          <Input id="siteDescription" defaultValue="Premium analytics templates and tools" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <Label>Email Notifications</Label>
            <p className="text-muted-foreground text-sm">
              Receive email updates about your account.
            </p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </div>
    </Card>
  );
}

function SecuritySettings() {
  return (
    <Card className="space-y-6 p-6">
      <div>
        <h3 className="text-lg font-semibold">Security Settings</h3>
        <p className="text-muted-foreground text-sm">
          Manage your password and security preferences.
        </p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="currentPassword">Current Password</Label>
          <Input id="currentPassword" type="password" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="newPassword">New Password</Label>
          <Input id="newPassword" type="password" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm New Password</Label>
          <Input id="confirmPassword" type="password" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <Label>Two-Factor Authentication</Label>
            <p className="text-muted-foreground text-sm">
              Add an extra layer of security to your account.
            </p>
          </div>
          <Switch />
        </div>
        <div className="flex justify-end">
          <Button>Update Password</Button>
        </div>
      </div>
    </Card>
  );
}

function AppearanceSettings() {
  return (
    <Card className="space-y-6 p-6">
      <div>
        <h3 className="text-lg font-semibold">Appearance Settings</h3>
        <p className="text-muted-foreground text-sm">Customize how the dashboard looks.</p>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Dark Mode</Label>
            <p className="text-muted-foreground text-sm">Toggle dark mode on or off.</p>
          </div>
          <Switch />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <Label>Compact Mode</Label>
            <p className="text-muted-foreground text-sm">
              Use compact spacing for dashboard elements.
            </p>
          </div>
          <Switch />
        </div>
        <div className="flex justify-end">
          <Button>Save Preferences</Button>
        </div>
      </div>
    </Card>
  );
}

function NotificationSettings() {
  return (
    <Card className="space-y-6 p-6">
      <div>
        <h3 className="text-lg font-semibold">Notification Settings</h3>
        <p className="text-muted-foreground text-sm">Control how you receive notifications.</p>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Push Notifications</Label>
            <p className="text-muted-foreground text-sm">
              Receive push notifications in your browser.
            </p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <Label>Email Notifications</Label>
            <p className="text-muted-foreground text-sm">Receive notifications via email.</p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <Label>Marketing Emails</Label>
            <p className="text-muted-foreground text-sm">
              Receive emails about new templates and features.
            </p>
          </div>
          <Switch />
        </div>
        <div className="flex justify-end">
          <Button>Save Preferences</Button>
        </div>
      </div>
    </Card>
  );
}

export default function DashboardSettingsPage() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Settings" description="Manage your account settings and preferences." />

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <GeneralSettings />
        </TabsContent>
        <TabsContent value="security">
          <SecuritySettings />
        </TabsContent>
        <TabsContent value="appearance">
          <AppearanceSettings />
        </TabsContent>
        <TabsContent value="notifications">
          <NotificationSettings />
        </TabsContent>
      </Tabs>
    </div>
  );
}
