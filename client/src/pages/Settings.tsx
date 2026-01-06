import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Bell, Shield, Database, User, Save } from "lucide-react";

export default function Settings() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">System Settings</h1>
        <p className="text-slate-500 mt-1">Configure clinical safety parameters and system preferences.</p>
      </div>

      <div className="space-y-6">
        {/* Profile Settings */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center gap-4 py-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-lg">Clinical Profile</CardTitle>
              <CardDescription>Manage your professional identity and department.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Dr. Sarah Johnson" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Clinical Role</Label>
                <Input id="role" defaultValue="Quality Assurance Lead" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dept">Primary Department</Label>
              <Input id="dept" defaultValue="Clinical Safety & Quality" />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center gap-4 py-4">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-lg">Alert Notifications</CardTitle>
              <CardDescription>Configure how you receive urgent clinical alerts.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Critical Alert Email</Label>
                <p className="text-sm text-slate-500">Receive immediate email for critical severity cases.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Daily Summary</Label>
                <p className="text-sm text-slate-500">Get a morning digest of all open cases.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Escalation Alerts</Label>
                <p className="text-sm text-slate-500">Notify when a case is escalated by staff.</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* System & Safety */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center gap-4 py-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-lg">Safety Parameters</CardTitle>
              <CardDescription>Global thresholds for clinical follow-up rules.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="threshold">Follow-up Window (Hours)</Label>
              <Input id="threshold" type="number" defaultValue="48" />
              <p className="text-xs text-slate-400 italic">Default timeframe before an abnormal result triggers an alert.</p>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end pt-4">
          <Button className="gap-2 px-8 shadow-lg shadow-primary/20">
            <Save className="w-4 h-4" /> Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
