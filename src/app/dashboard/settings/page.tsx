"use client";

import { useState } from "react";
import { SettingsCard } from "@/components/shared/settings-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  const [accountSaved, setAccountSaved] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="account" className="space-y-6">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications" disabled>
            Notifications
          </TabsTrigger>
          <TabsTrigger value="integrations" disabled>
            Integrations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="space-y-6">
          <SettingsCard
            title="Profile Information"
            description="Update your account profile information"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAccountSaved(true);
                setTimeout(() => setAccountSaved(false), 3000);
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <Input id="name" name="name" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <Input id="email" name="email" type="email" placeholder="you@example.com" />
              </div>
              {accountSaved && (
                <p className="text-sm text-green-600 dark:text-green-400">
                  Profile updated successfully
                </p>
              )}
              <div className="flex justify-end">
                <Button type="submit">Save changes</Button>
              </div>
            </form>
          </SettingsCard>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <SettingsCard title="Appearance" description="Customize how AnalyticsHub looks for you">
            <p className="text-muted-foreground text-sm">
              Appearance settings will be available in a future update.
            </p>
          </SettingsCard>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <SettingsCard
            title="Password"
            description="Update your password to keep your account secure"
          >
            <form className="space-y-4">
              <div>
                <label htmlFor="currentPassword" className="mb-2 block text-sm font-medium">
                  Current Password
                </label>
                <Input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label htmlFor="newPassword" className="mb-2 block text-sm font-medium">
                  New Password
                </label>
                <Input id="newPassword" name="newPassword" type="password" placeholder="••••••••" />
              </div>
              <div>
                <label htmlFor="confirmNewPassword" className="mb-2 block text-sm font-medium">
                  Confirm New Password
                </label>
                <Input
                  id="confirmNewPassword"
                  name="confirmNewPassword"
                  type="password"
                  placeholder="••••••••"
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit" variant="outline">
                  Update password
                </Button>
              </div>
            </form>
          </SettingsCard>

          <SettingsCard title="Danger Zone" description="Irreversible actions for your account">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Delete account</p>
                <p className="text-muted-foreground text-sm">
                  Permanently delete your account and all data
                </p>
              </div>
              <Button variant="destructive" size="sm">
                Delete Account
              </Button>
            </div>
          </SettingsCard>
        </TabsContent>

        <TabsContent value="notifications">
          <SettingsCard title="Notifications" description="Manage how you receive notifications">
            <p className="text-muted-foreground text-sm">
              Notification settings will be available in a future update.
            </p>
          </SettingsCard>
        </TabsContent>

        <TabsContent value="integrations">
          <SettingsCard title="Integrations" description="Connect third-party services">
            <p className="text-muted-foreground text-sm">
              Integration settings will be available in a future update.
            </p>
          </SettingsCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
