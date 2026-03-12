import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { currentUser } from "@/lib/mock-data";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">
          Manage your account and preferences
        </p>
      </div>
      <div className="max-w-2xl space-y-6">
        <Card>
          <CardHeader title="Profile" subtitle="Your personal information" />
          <CardContent className="space-y-4">
            <Input
              label="Full name"
              defaultValue={currentUser.name}
            />
            <Input
              label="Email"
              type="email"
              defaultValue={currentUser.email}
            />
            <Button>Save changes</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Password" subtitle="Update your password" />
          <CardContent className="space-y-4">
            <Input label="Current password" type="password" placeholder="••••••••" />
            <Input label="New password" type="password" placeholder="••••••••" />
            <Input label="Confirm new password" type="password" placeholder="••••••••" />
            <Button>Update password</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Notifications" subtitle="Email and in-app notifications" />
          <CardContent className="space-y-4">
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Invoice reminders</span>
              <input type="checkbox" defaultChecked className="rounded" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Compliance alerts</span>
              <input type="checkbox" defaultChecked className="rounded" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Payment notifications</span>
              <input type="checkbox" defaultChecked className="rounded" />
            </label>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
