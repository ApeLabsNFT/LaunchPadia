import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Check, Rocket, ShoppingBag, Users, MessageSquare, Wand2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [, setLocation] = useLocation();

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);
  
  const finishOnboarding = () => {
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <div className="w-12 h-12 bg-primary rounded-xl mx-auto flex items-center justify-center text-primary-foreground text-xl font-bold mb-4 shadow-lg shadow-primary/20">
            L
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight mb-2">Welcome to LaunchPadia</h1>
          <p className="text-muted-foreground">Let's set up your growth workspace for your brand.</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8 px-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2 relative">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors duration-300 z-10 ${
                  step >= i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {step > i ? <Check className="w-4 h-4" /> : i}
              </div>
              {i < 5 && (
                <div 
                  className={`absolute top-4 left-1/2 w-full h-[2px] -z-0 ${
                    step > i ? "bg-primary" : "bg-muted"
                  }`} 
                  style={{ width: "calc(100% + 2rem)" }} /* Approximation for spacing */
                />
              )}
            </div>
          ))}
        </div>

        <Card className="shadow-lg border-primary/10">
          <AnimatePresence mode="wait">
            {/* Step 1: Brand Basics */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader>
                  <CardTitle>Brand Basics</CardTitle>
                  <CardDescription>Tell us about your business.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="brandName">Brand Name</Label>
                    <Input id="brandName" placeholder="e.g. Lumina Organics" defaultValue="Lumina Organics" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="description">What do you sell?</Label>
                    <Input id="description" placeholder="Short description e.g. Organic skincare for Indian skin" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option>D2C (Beauty & Personal Care)</option>
                      <option>D2C (Fashion)</option>
                      <option>D2C (Food & Beverage)</option>
                      <option>Restaurant / Cloud Kitchen</option>
                      <option>Coaching / Education</option>
                      <option>Services / Agency</option>
                      <option>Real Estate</option>
                      <option>Tech / SaaS</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="locations">Target Locations</Label>
                    <Input id="locations" placeholder="e.g. Mumbai, Delhi, Pan-India" />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={nextStep}>
                    Next: Offers & Products <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {/* Step 2: Products & Offers */}
            {step === 2 && (
               <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader>
                  <CardTitle>Products & Positioning</CardTitle>
                  <CardDescription>What are your key products and offers right now?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="space-y-2">
                    <Label htmlFor="products">Top Products / Services</Label>
                    <Textarea 
                      placeholder="e.g. 1. Vitamin C Serum, 2. Night Cream, 3. Glow Kit"
                      className="min-h-[80px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="offers">Active Offers</Label>
                    <Input id="offers" placeholder="e.g. Buy 2 Get 1 Free, Flat 20% Off First Order" />
                  </div>
                  <div className="space-y-2">
                    <Label>Price Positioning</Label>
                    <div className="flex gap-2">
                        {['Budget', 'Mid-Range', 'Premium'].map(p => (
                            <Button key={p} variant="outline" className="flex-1 text-xs">{p}</Button>
                        ))}
                    </div>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="diff">Key Differentiator</Label>
                    <Input id="diff" placeholder="e.g. 100% Vegan & Cruelty Free" />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep}>Back</Button>
                  <Button onClick={nextStep}>
                    Next: Audience <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {/* Step 3: Customers & Channels */}
            {step === 3 && (
               <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader>
                  <CardTitle>Audience & Channels</CardTitle>
                  <CardDescription>Where do you talk to your customers?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="icp">Ideal Customer Profile (ICP)</Label>
                    <Textarea 
                      placeholder="e.g. Women aged 22-35 in Tier 1 cities looking for safe skincare..."
                      className="min-h-[80px]"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Primary Language</Label>
                        <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Marathi</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label>Code-Mixing</Label>
                        <div className="flex items-center space-x-2 border p-2.5 rounded-md h-10">
                            <input type="checkbox" id="codemix" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" defaultChecked/>
                            <label htmlFor="codemix" className="text-sm">Allow Hinglish etc.</label>
                        </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Label>Active Channels</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {['WhatsApp', 'Instagram', 'Facebook', 'LinkedIn', 'Website/Blog'].map(channel => (
                        <div key={channel} className={`flex items-center space-x-2 border p-3 rounded-md cursor-pointer hover:bg-muted/50 ${channel === 'WhatsApp' || channel === 'Instagram' ? 'bg-primary/5 border-primary/50' : ''}`}>
                          <input type="checkbox" id={channel} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" defaultChecked={channel === 'WhatsApp' || channel === 'Instagram'}/>
                          <label htmlFor={channel} className="text-sm font-medium leading-none cursor-pointer">{channel}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep}>Back</Button>
                  <Button onClick={nextStep}>
                    Next: Brand Voice <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

             {/* Step 4: Brand Voice */}
             {step === 4 && (
               <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader>
                  <CardTitle>Brand Voice</CardTitle>
                  <CardDescription>How should your brand sound?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="bg-muted/30 p-4 rounded-lg border border-dashed">
                        <Label className="mb-2 block">Paste Sample Content (Optional)</Label>
                        <Textarea placeholder="Paste 3-5 existing captions or WhatsApp replies to help us learn your tone..." />
                    </div>

                    <Separator className="my-2"/>
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Or adjust manually</Label>

                    <div className="space-y-4">
                        <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Casual</span>
                            <span>Formal</span>
                        </div>
                        <Slider defaultValue={[20]} max={100} step={1} />
                        </div>
                        <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Direct</span>
                            <span>Storytelling</span>
                        </div>
                        <Slider defaultValue={[80]} max={100} step={1} />
                        </div>
                        <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>No Emojis</span>
                            <span>Emoji Friendly 🚀</span>
                        </div>
                        <Slider defaultValue={[90]} max={100} step={1} />
                        </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep}>Back</Button>
                  <Button onClick={nextStep}>
                    Finish Setup <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {/* Step 5: Confirmation */}
            {step === 5 && (
               <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader className="text-center pb-2">
                   <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-4">
                    <Rocket className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl">Lumina Organics is Ready!</CardTitle>
                  <CardDescription>Your workspace has been created.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    <Card className="border-primary/20 bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors" onClick={finishOnboarding}>
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                                <ShoppingBag className="w-5 h-5"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-sm">Generate 10 Product Posts</h4>
                                <p className="text-xs text-muted-foreground">Kickstart your social media</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-green-200 bg-green-50 dark:bg-green-900/10 cursor-pointer hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors" onClick={finishOnboarding}>
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-600 shadow-sm">
                                <MessageSquare className="w-5 h-5"/>
                            </div>
                             <div className="text-left">
                                <h4 className="font-semibold text-sm">Create WhatsApp Reply Bank</h4>
                                <p className="text-xs text-muted-foreground">Automate customer queries</p>
                            </div>
                        </CardContent>
                    </Card>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-center pt-2">
                  <Button size="lg" variant="ghost" className="w-full text-muted-foreground" onClick={finishOnboarding}>
                    Skip to Dashboard
                  </Button>
                </CardFooter>
              </motion.div>
            )}

          </AnimatePresence>
        </Card>
      </div>
    </div>
  );
}
