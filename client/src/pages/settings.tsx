import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight">Settings</h2>
          <p className="text-muted-foreground mt-1">Manage your workspace and account.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-xl font-medium">JD</div>
              <Button variant="outline" size="sm">Change Avatar</Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
               <div className="space-y-2">
                <Label>First Name</Label>
                <Input defaultValue="John" />
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <Input defaultValue="Doe" />
              </div>
            </div>
             <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue="john@example.com" disabled />
              </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Workspace</CardTitle>
            <CardDescription>General workspace settings.</CardDescription>
          </CardHeader>
           <CardContent className="space-y-4">
             <div className="space-y-2">
                <Label>Workspace Name</Label>
                <Input defaultValue="LaunchPadia Demo" />
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>Asia/Kolkata (GMT+5:30)</option>
                  <option>UTC</option>
                </select>
              </div>
           </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
