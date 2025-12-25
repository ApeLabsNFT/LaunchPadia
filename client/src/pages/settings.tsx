import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Zap, Crown, Lock, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { BrandProfile } from "@shared/schema";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Settings() {
  const [isDirty, setIsDirty] = useState(false);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const queryClient = useQueryClient();

  const { data: user } = useQuery<{ id: string; email: string; firstName?: string; lastName?: string; plan?: string }>({
    queryKey: ["/api/auth/user"],
  });

  const { data: brandProfile } = useQuery<BrandProfile>({
    queryKey: ["/api/brand-profile"],
  });

  const { data: pricing } = useQuery<{ amount: number; currency: string; display: string; keyId: string }>({
    queryKey: ["/api/payment/pricing"],
  });

  // Dynamically load Razorpay script if not already loaded
  useEffect(() => {
    if (!window.Razorpay) {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);


  const [formData, setFormData] = useState({
      name: "",
      email: "",
      workspaceName: "",
      language: "English"
  });

  useEffect(() => {
    if (user || brandProfile) {
      setFormData({
        name: user?.firstName && user?.lastName 
          ? `${user.firstName} ${user.lastName}` 
          : user?.email?.split('@')[0] || "",
        email: user?.email || "",
        workspaceName: brandProfile?.name || "",
        language: brandProfile?.languages?.[0] || "English"
      });
    }
  }, [user, brandProfile]);

  const handleChange = (field: string, value: string) => {
      setFormData(prev => ({ ...prev, [field]: value }));
      setIsDirty(true);
  };

  const handleSave = () => {
      setTimeout(() => {
          setIsDirty(false);
          toast({ title: "Settings Saved", description: "Your workspace settings have been updated." });
      }, 500);
  };

  const handleUpgrade = async () => {
      if (!window.Razorpay) {
          toast({
              title: "Payment system not loaded",
              description: "Please refresh the page and try again.",
              variant: "destructive",
          });
          return;
      }

      setIsUpgrading(true);

      try {
          // Create order
          const orderRes = await fetch("/api/payment/create-order", {
              method: "POST",
              credentials: "include",
          });
          
          if (!orderRes.ok) {
              const error = await orderRes.json();
              throw new Error(error.details || error.error || "Failed to create order");
          }
          
          const orderData = await orderRes.json();

          // Open Razorpay checkout
          const options = {
              key: orderData.keyId,
              amount: orderData.amount,
              currency: orderData.currency,
              name: "LaunchPadia",
              description: "Pro Plan Subscription",
              order_id: orderData.orderId,
              prefill: {
                  email: orderData.userEmail || "",
                  name: orderData.userName || "",
              },
              theme: {
                  color: "#7c3aed",
              },
              handler: async function (response: {
                  razorpay_order_id: string;
                  razorpay_payment_id: string;
                  razorpay_signature: string;
              }) {
                  // Verify payment on server
                  const verifyRes = await fetch("/api/payment/verify", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      credentials: "include",
                      body: JSON.stringify(response),
                  });
                  
                  if (!verifyRes.ok) {
                      const error = await verifyRes.json();
                      setIsUpgrading(false);
                      toast({
                          title: "Payment verification failed",
                          description: error.error || "Please contact support.",
                          variant: "destructive",
                      });
                      return;
                  }
                  
                  setIsUpgrading(false);
                  queryClient.invalidateQueries({ queryKey: ["/api/credits"] });
                  queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
                  toast({
                      title: "Welcome to Pro! 🎉",
                      description: "Your account has been upgraded. Enjoy 240 AI credits per month!",
                  });
              },
              modal: {
                  ondismiss: function () {
                      setIsUpgrading(false);
                  },
              },
          };

          const razorpay = new window.Razorpay(options);
          razorpay.open();
      } catch (error: any) {
          toast({
              title: "Failed to start payment",
              description: error.message || "Please try again later.",
              variant: "destructive",
          });
          setIsUpgrading(false);
      }
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-8 pb-20">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-white">Settings</h2>
          <p className="text-muted-foreground mt-1">Manage your workspace, account, and billing.</p>
        </div>

        {/* Account & Workspace Settings */}
        <div className="grid gap-8 md:grid-cols-2">
           <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Profile</CardTitle>
                <CardDescription>Your personal information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center text-xl font-medium text-white">
                        {formData.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-white">Change Avatar</Button>
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <Input 
                        value={formData.name} 
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="bg-black/50 border-white/10 text-white" 
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <Input 
                        value={formData.email} 
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="bg-black/50 border-white/10 text-white" 
                    />
                 </div>
                 <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-gray-300">Change Password</Button>
              </CardContent>
           </Card>

           <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Workspace</CardTitle>
                <CardDescription>Manage your brand settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Workspace Name</label>
                    <Input 
                        value={formData.workspaceName} 
                        onChange={(e) => handleChange('workspaceName', e.target.value)}
                        className="bg-black/50 border-white/10 text-white" 
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Timezone</label>
                    <select className="w-full h-10 px-3 rounded-md bg-black/50 border border-white/10 text-white text-sm" onChange={() => handleChange('timezone', 'changed')}>
                        <option>Asia/Kolkata (GMT+5:30)</option>
                        <option>UTC</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Primary Language</label>
                    <select 
                        className="w-full h-10 px-3 rounded-md bg-black/50 border border-white/10 text-white text-sm"
                        value={formData.language}
                        onChange={(e) => handleChange('language', e.target.value)}
                    >
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Hinglish</option>
                    </select>
                 </div>
              </CardContent>
              {isDirty && (
                <CardFooter className="animate-in slide-in-from-bottom-2">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleSave}>Save Changes</Button>
                </CardFooter>
              )}
           </Card>
        </div>

        {/* Billing Section */}
        <section id="billing" className="pt-8 border-t border-white/10">
           <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold font-display text-white">Subscription Plan</h3>
                <p className="text-muted-foreground">You are currently on the <span className="text-white font-semibold">Free Plan</span>.</p>
              </div>
              <Badge variant="outline" className="text-sm py-1 px-3 border-white/20 text-gray-300">Free Tier</Badge>
           </div>

           <div className="grid md:grid-cols-2 gap-8">
              {/* Current Plan */}
              <Card className="bg-white/5 border-white/10 opacity-70">
                 <CardHeader>
                    <CardTitle className="flex justify-between items-center text-white">
                        Free
                        <span className="text-2xl font-bold">₹0</span>
                    </CardTitle>
                    <CardDescription>Get started with AI content generation.</CardDescription>
                 </CardHeader>
                 <CardContent>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="flex items-center gap-2"><Check className="w-4 h-4"/> 1 Brand Profile</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4"/> 30 AI Credits/month</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4"/> Content Library</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4"/> Basic Lead Inbox</li>
                    </ul>
                 </CardContent>
                 <CardFooter>
                    <Button variant="outline" className="w-full border-white/10 cursor-not-allowed text-gray-400" disabled>Current Plan</Button>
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
                        <span className="text-2xl font-bold">{pricing?.display || "₹999"}<span className="text-sm font-normal text-muted-foreground">/mo</span></span>
                    </CardTitle>
                    <CardDescription>Unlock full growth potential.</CardDescription>
                 </CardHeader>
                 <CardContent>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Everything in Free</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> 240 AI Credits/month</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> 5 Brand Profiles</li>
                        <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400 fill-yellow-400"/> Priority Support</li>
                        <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Advanced Insights</li>
                    </ul>
                 </CardContent>
                 <CardFooter>
                    <Button 
                        className="w-full bg-white text-black hover:bg-gray-200 font-semibold shadow-lg shadow-purple-900/20"
                        onClick={handleUpgrade}
                        disabled={isUpgrading}
                    >
                        {isUpgrading ? (
                            <>
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                Processing...
                            </>
                        ) : "Upgrade to Pro"}
                    </Button>
                 </CardFooter>
              </Card>
           </div>
           
           <div className="mt-8 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-start gap-3">
               <Lock className="w-5 h-5 text-yellow-500 mt-0.5" />
               <div>
                   <h4 className="text-sm font-semibold text-white">Secure Payments</h4>
                   <p className="text-sm text-gray-400">Payments are processed securely via Razorpay. We do not store your card details.</p>
               </div>
           </div>
        </section>
      </div>
    </AppLayout>
  );
}
