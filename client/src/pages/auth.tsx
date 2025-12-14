import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Lock, Mail } from "lucide-react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [, setLocation] = useLocation();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    if (isLogin) {
      setLocation("/dashboard");
    } else {
      setLocation("/onboarding");
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex flex-col bg-sidebar text-sidebar-foreground p-10 relative overflow-hidden">
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-2 font-display font-bold text-xl tracking-tight mb-8">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              L
            </div>
            LaunchPadia
          </div>
          
          <div className="mt-auto mb-20">
            <h2 className="text-4xl font-display font-bold mb-4 leading-tight">
              Grow your brand in <br/>
              <span className="text-primary">Every Indian Language.</span>
            </h2>
            <p className="text-sidebar-foreground/80 text-lg max-w-md">
              The all-in-one growth workspace for founders, creators, and agencies to scale their presence.
            </p>
          </div>
        </div>

        {/* Abstract Pattern Background */}
        <div className="absolute inset-0 z-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-4 sm:p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h1 className="text-2xl font-display font-bold">{isLogin ? "Welcome back" : "Create an account"}</h1>
            <p className="text-muted-foreground mt-2">
              {isLogin ? "Enter your email to sign in to your workspace" : "Get started with your 14-day free trial"}
            </p>
          </div>

          <Card className="border-0 shadow-none sm:border sm:shadow-sm">
            <form onSubmit={handleAuth}>
              <CardContent className="space-y-4 pt-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="email" placeholder="name@example.com" className="pl-9" type="email" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="password" type="password" className="pl-9" required />
                  </div>
                </div>
                {isLogin && (
                  <div className="text-right">
                    <a href="#" className="text-sm text-primary hover:underline">Forgot password?</a>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                <Button type="submit" className="w-full" size="lg">
                  {isLogin ? "Sign In" : "Create Workspace"}
                </Button>
                
                <div className="relative w-full">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <Button variant="outline" type="button" className="w-full">
                  Google
                </Button>
              </CardFooter>
            </form>
          </Card>

          <p className="text-center text-sm text-muted-foreground">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-primary hover:underline">
              {isLogin ? "Sign up" : "Log in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
