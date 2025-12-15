import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Check, Rocket, ShoppingBag, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Slider } from "@/components/ui/slider";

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
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl mx-auto flex items-center justify-center text-white text-xl font-bold mb-4 shadow-lg shadow-purple-500/20">
            L
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight mb-2 text-white">Welcome to LaunchPadia</h1>
          <p className="text-muted-foreground">Let's set up your growth workspace for your brand.</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8 px-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2 relative">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors duration-300 z-10 border-2 ${
                  step >= i ? "bg-purple-600 border-purple-600 text-white" : "bg-black border-white/20 text-muted-foreground"
                }`}
              >
                {step > i ? <Check className="w-4 h-4" /> : i}
              </div>
              {i < 5 && (
                <div 
                  className={`absolute top-4 left-1/2 w-full h-[2px] -z-0 ${
                    step > i ? "bg-purple-600" : "bg-white/10"
                  }`} 
                  style={{ width: "calc(100% + 2rem)" }} /* Approximation for spacing */
                />
              )}
            </div>
          ))}
        </div>

        <Card className="shadow-lg border-white/10 bg-white/5 backdrop-blur-md">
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
                    <Input id="brandName" placeholder="e.g. Lumina Organics" defaultValue="Lumina Organics" className="bg-black/50 border-white/10" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="description">What do you sell?</Label>
                    <Input id="description" placeholder="Short description e.g. Organic skincare for Indian skin" className="bg-black/50 border-white/10" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <select className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm text-white">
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
                    <Input id="locations" placeholder="e.g. Mumbai, Delhi, Pan-India" className="bg-black/50 border-white/10" />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={nextStep} className="bg-purple-600 hover:bg-purple-700 text-white">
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
                      className="min-h-[80px] bg-black/50 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="offers">Active Offers</Label>
                    <Input id="offers" placeholder="e.g. Buy 2 Get 1 Free, Flat 20% Off First Order" className="bg-black/50 border-white/10" />
                  </div>
                  <div className="space-y-2">
                    <Label>Price Positioning</Label>
                    <div className="flex gap-2">
                        {['Budget', 'Mid-Range', 'Premium'].map(p => (
                            <Button key={p} variant="outline" className="flex-1 text-xs border-white/10 hover:bg-white/5">{p}</Button>
                        ))}
                    </div>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="diff">Key Differentiator</Label>
                    <Input id="diff" placeholder="e.g. 100% Vegan & Cruelty Free" className="bg-black/50 border-white/10" />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep} className="hover:bg-white/5">Back</Button>
                  <Button onClick={nextStep} className="bg-purple-600 hover:bg-purple-700 text-white">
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
                      className="min-h-[80px] bg-black/50 border-white/10"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Primary Language</Label>
                        <select className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm text-white">
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Marathi</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label>Code-Mixing</Label>
                        <div className="flex items-center space-x-2 border border-white/10 p-2.5 rounded-md h-10 bg-black/50">
                            <input type="checkbox" id="codemix" className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-600" defaultChecked/>
                            <label htmlFor="codemix" className="text-sm">Allow Hinglish etc.</label>
                        </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Label>Active Channels</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {['WhatsApp', 'Instagram', 'Facebook', 'LinkedIn', 'Website/Blog'].map(channel => (
                        <div key={channel} className={`flex items-center space-x-2 border p-3 rounded-md cursor-pointer hover:bg-white/5 transition-colors ${channel === 'WhatsApp' || channel === 'Instagram' ? 'bg-purple-500/10 border-purple-500/50' : 'bg-black/50 border-white/10'}`}>
                          <input type="checkbox" id={channel} className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-600" defaultChecked={channel === 'WhatsApp' || channel === 'Instagram'}/>
                          <label htmlFor={channel} className="text-sm font-medium leading-none cursor-pointer">{channel}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep} className="hover:bg-white/5">Back</Button>
                  <Button onClick={nextStep} className="bg-purple-600 hover:bg-purple-700 text-white">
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
                    <div className="bg-black/30 p-4 rounded-lg border border-dashed border-white/20">
                        <Label className="mb-2 block">Paste Sample Content (Optional)</Label>
                        <Textarea placeholder="Paste 3-5 existing captions or WhatsApp replies to help us learn your tone..." className="bg-transparent border-white/10" />
                    </div>

                    <Separator className="my-2 bg-white/10"/>
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Or adjust manually</Label>

                    <div className="space-y-4">
                        <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Casual</span>
                            <span>Formal</span>
                        </div>
                        <Slider defaultValue={[20]} max={100} step={1} className="py-2" />
                        </div>
                        <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Direct</span>
                            <span>Storytelling</span>
                        </div>
                        <Slider defaultValue={[80]} max={100} step={1} className="py-2" />
                        </div>
                        <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>No Emojis</span>
                            <span>Emoji Friendly 🚀</span>
                        </div>
                        <Slider defaultValue={[90]} max={100} step={1} className="py-2" />
                        </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep} className="hover:bg-white/5">Back</Button>
                  <Button onClick={nextStep} className="bg-purple-600 hover:bg-purple-700 text-white">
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
                   <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-green-500/20">
                    <Rocket className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl text-white">Lumina Organics is Ready!</CardTitle>
                  <CardDescription>Your workspace has been created.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    <Card className="border-purple-500/30 bg-purple-500/10 cursor-pointer hover:bg-purple-500/20 transition-colors" onClick={finishOnboarding}>
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white shadow-sm">
                                <ShoppingBag className="w-5 h-5"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-sm text-white">Generate 10 Product Posts</h4>
                                <p className="text-xs text-gray-400">Kickstart your social media</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-green-500/30 bg-green-500/10 cursor-pointer hover:bg-green-500/20 transition-colors" onClick={finishOnboarding}>
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white shadow-sm">
                                <MessageSquare className="w-5 h-5"/>
                            </div>
                             <div className="text-left">
                                <h4 className="font-semibold text-sm text-white">Create WhatsApp Reply Bank</h4>
                                <p className="text-xs text-gray-400">Automate customer queries</p>
                            </div>
                        </CardContent>
                    </Card>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-center pt-2">
                  <Button size="lg" variant="ghost" className="w-full text-muted-foreground hover:text-white hover:bg-white/5" onClick={finishOnboarding}>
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
