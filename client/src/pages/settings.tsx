import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Zap, Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Settings() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight">Settings</h2>
          <p className="text-muted-foreground mt-1">Manage your workspace, account, and billing.</p>
        </div>

        {/* Account & Workspace Settings */}
        <div className="grid gap-8 md:grid-cols-2">
           <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>Your personal information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center text-xl font-medium text-white">JD</div>
                    <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">Change Avatar</Button>
                 </div>
                 <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <div className="p-2 rounded bg-white/5 border border-white/10 text-white">John Doe</div>
                 </div>
                 <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <div className="p-2 rounded bg-white/5 border border-white/10 text-white">john@lumina.in</div>
                 </div>
                 <Button variant="outline" className="w-full border-white/10 hover:bg-white/5">Change Password</Button>
              </CardContent>
           </Card>

           <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle>Workspace</CardTitle>
                <CardDescription>Manage your brand settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Workspace Name</label>
                    <div className="p-2 rounded bg-white/5 border border-white/10 text-white">Lumina Organics</div>
                 </div>
                 <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Timezone</label>
                    <select className="w-full p-2 rounded bg-black border border-white/10 text-white">
                        <option>Asia/Kolkata (GMT+5:30)</option>
                        <option>UTC</option>
                    </select>
                 </div>
                 <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">Primary Language</label>
                    <select className="w-full p-2 rounded bg-black border border-white/10 text-white">
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Hinglish</option>
                    </select>
                 </div>
                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">Save Changes</Button>
              </CardContent>
           </Card>
        </div>

        {/* Billing Section */}
        <section id="billing" className="pt-8 border-t border-white/10">
           <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold font-display">Subscription Plan</h3>
                <p className="text-muted-foreground">You are currently on the <span className="text-white font-semibold">Starter Plan</span>.</p>
              </div>
              <Badge variant="outline" className="text-sm py-1 px-3 border-white/20">Free Tier</Badge>
           </div>

           <div className="grid md:grid-cols-2 gap-8">
              {/* Current Plan */}
              <Card className="bg-white/5 border-white/10 opacity-70">
                 <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                        Starter
                        <span className="text-2xl font-bold">Free</span>
                    </CardTitle>
                    <CardDescription>Basic features for new brands.</CardDescription>
                 </CardHeader>
                 <CardContent>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="flex items-center gap-2"><Check className="w-4 h-4"/> 1 Workspace</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4"/> 5 AI Posts/mo</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4"/> Basic Lead Inbox</li>
                    </ul>
                 </CardContent>
                 <CardFooter>
                    <Button variant="outline" className="w-full border-white/10 cursor-not-allowed" disabled>Current Plan</Button>
                 </CardFooter>
              </Card>

              {/* Upgrade Plan */}
              <Card className="relative bg-gradient-to-br from-gray-900 to-black border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.1)]">
                 <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Recommended
                 </div>
                 <CardHeader>
                    <CardTitle className="flex justify-between items-center text-white">
                        <div className="flex items-center gap-2">
                             Pro <Crown className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                        </div>
                        <span className="text-2xl font-bold">$20<span className="text-sm font-normal text-muted-foreground">/mo</span></span>
                    </CardTitle>
                    <CardDescription>Unlock full growth potential.</CardDescription>
                 </CardHeader>
                 <CardContent>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Everything in Starter</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> 50 AI Posts/mo</li>
                        <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400 fill-yellow-400"/> WhatsApp Automation</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Advanced Insights</li>
                    </ul>
                 </CardContent>
                 <CardFooter>
                    <Button className="w-full bg-white text-black hover:bg-gray-200 font-semibold shadow-lg shadow-purple-900/20">Upgrade to Pro</Button>
                 </CardFooter>
              </Card>
           </div>
        </section>
      </div>
    </AppLayout>
  );
}
