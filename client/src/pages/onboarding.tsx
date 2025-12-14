import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Check, Rocket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [, setLocation] = useLocation();

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);
  
  const finishOnboarding = () => {
    // In a real app, this would save the state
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
          <p className="text-muted-foreground">Let's set up your growth workspace in a few steps.</p>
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
                  <CardDescription>Tell us about your brand or business.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="brandName">Brand Name</Label>
                    <Input id="brandName" placeholder="e.g. Acme Corp" defaultValue="Acme Corp" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Website (Optional)</Label>
                    <Input id="website" placeholder="https://..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option>SaaS / Tech</option>
                      <option>E-commerce</option>
                      <option>Content Creator</option>
                      <option>Agency</option>
                      <option>Other</option>
                    </select>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={nextStep}>
                    Next Step <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {step === 2 && (
               <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader>
                  <CardTitle>Audience & Offers</CardTitle>
                  <CardDescription>Who are you talking to and what are you selling?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="space-y-2">
                    <Label htmlFor="icp">Ideal Customer Profile (ICP)</Label>
                    <textarea 
                      className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="e.g. Early stage founders in India aged 25-35..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="offers">Key Offers</Label>
                    <Input id="offers" placeholder="e.g. Monthly Subscription, Consulting" />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep}>Back</Button>
                  <Button onClick={nextStep}>
                    Next Step <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {step === 3 && (
               <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader>
                  <CardTitle>Languages & Channels</CardTitle>
                  <CardDescription>Where and how do you want to communicate?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                     <Label>Primary Language</Label>
                     <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Hinglish</option>
                      <option>Tamil</option>
                    </select>
                  </div>
                  
                  <div className="space-y-3">
                    <Label>Active Channels</Label>
                    <div className="grid grid-cols-2 gap-4">
                      {['LinkedIn', 'Instagram', 'Twitter/X', 'WhatsApp'].map(channel => (
                        <div key={channel} className="flex items-center space-x-2 border p-3 rounded-md">
                          <input type="checkbox" id={channel} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"/>
                          <label htmlFor={channel} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{channel}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep}>Back</Button>
                  <Button onClick={nextStep}>
                    Next Step <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

             {step === 4 && (
               <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader>
                  <CardTitle>Tone of Voice</CardTitle>
                  <CardDescription>How should your brand sound?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Casual</span>
                        <span>Formal</span>
                      </div>
                      <input type="range" className="w-full" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Direct</span>
                        <span>Storytelling</span>
                      </div>
                      <input type="range" className="w-full" />
                    </div>
                     <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>No Emojis</span>
                        <span>Emoji Friendly 🚀</span>
                      </div>
                      <input type="range" className="w-full" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="ghost" onClick={prevStep}>Back</Button>
                  <Button onClick={nextStep}>
                    Next Step <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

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
                  <CardTitle className="text-2xl">You're All Set!</CardTitle>
                  <CardDescription>Your workspace is ready. Let's start growing.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-lg text-sm">
                    <p className="font-medium mb-2">Next steps recommended for you:</p>
                    <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                      <li>Generate your first LinkedIn post</li>
                      <li>Review your lead inbox</li>
                      <li>Connect your social accounts</li>
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-center pt-2">
                  <Button size="lg" className="w-full" onClick={finishOnboarding}>
                    Go to Dashboard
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
