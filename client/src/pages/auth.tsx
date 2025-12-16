import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
           <div className="inline-flex items-center gap-2 font-display font-bold text-3xl tracking-tight mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              L
            </div>
            <span className="text-foreground">LaunchPadia</span>
          </div>
          <p className="text-muted-foreground">The growth OS for Indian D2C brands.</p>
        </div>

        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome</CardTitle>
            <CardDescription className="text-base">Sign in to access your growth workspace</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <a href="/api/login" className="block">
              <Button className="w-full h-12 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-lg font-semibold" data-testid="button-login">
                Continue with Replit
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
            
            <p className="text-xs text-muted-foreground text-center pt-2">
              By continuing, you agree to our <a href="#" className="underline hover:text-foreground">Terms of Service</a> and <a href="#" className="underline hover:text-foreground">Privacy Policy</a>.
            </p>
          </CardContent>
        </Card>
        
        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account? <a href="/api/login" className="text-purple-400 hover:text-purple-300 font-medium">Sign up for free</a>
        </p>
      </div>
    </div>
  );
}
