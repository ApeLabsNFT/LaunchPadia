import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Globe, ShoppingBag, MessageSquare, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold text-xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              L
            </div>
            LaunchPadia
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link href="/onboarding">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-200 via-background to-background dark:from-indigo-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary mb-6">
            New: WhatsApp Automation 🚀
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
            The Growth Workspace for <br className="hidden md:block"/> 
            <span className="text-primary">Indian D2C Brands</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Onboard your brand in any Indian language. Generate commerce-focused content, automate WhatsApp replies, and manage leads in one place.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/onboarding">
              <Button size="lg" className="h-12 px-8 text-lg rounded-full">
                Start for Free <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="#pricing">
               <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full">
                View Pricing
              </Button>
            </Link>
          </div>
          
          {/* Hero Image Mockup */}
          <div className="mt-16 relative mx-auto max-w-5xl">
            <div className="aspect-[16/9] rounded-2xl border bg-card shadow-2xl overflow-hidden relative group">
               <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent z-10 pointer-events-none"></div>
               <div className="absolute top-4 left-4 right-4 h-8 bg-muted/20 rounded-t-lg flex items-center gap-2 px-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
               </div>
               <div className="pt-16 px-8 pb-8 h-full bg-muted/5 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                      <p className="font-medium text-lg">Dashboard Preview</p>
                      <p className="text-sm">Manage content, leads, and insights.</p>
                  </div>
               </div>
            </div>
             <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-400/20 rounded-full blur-2xl"></div>
             <div className="absolute -top-6 -left-6 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-display tracking-tight mb-4">Everything you need to grow</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Built specifically for the needs of modern Indian founders and creators.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-background border-none shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                  <Globe className="w-6 h-6" />
                </div>
                <CardTitle>Multilingual by Design</CardTitle>
                <CardDescription>Create content in English, Hindi, Hinglish, and more.</CardDescription>
              </CardHeader>
              <CardContent>
                Stop struggling with translations. Our AI understands the nuances of Indian languages and code-mixing perfectly.
              </CardContent>
            </Card>

            <Card className="bg-background border-none shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                 <div className="w-12 h-12 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 dark:text-pink-400 mb-4">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <CardTitle>Commerce-First Content</CardTitle>
                <CardDescription>Generate posts that actually sell.</CardDescription>
              </CardHeader>
              <CardContent>
                Templates for product launches, festive offers, and testimonials. Turn followers into customers with one click.
              </CardContent>
            </Card>

            <Card className="bg-background border-none shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                 <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-4">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <CardTitle>Unified Lead Inbox</CardTitle>
                <CardDescription>Never miss a high-intent lead.</CardDescription>
              </CardHeader>
              <CardContent>
                Aggregate inquiries from WhatsApp, Instagram, and more. Use AI to draft instant replies and close deals faster.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-display tracking-tight mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Choose the plan that fits your growth stage.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <Card className="relative hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl">Starter</CardTitle>
                <CardDescription>For new brands just starting out.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">Free</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> 1 Workspace</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> 5 AI Content Generations/mo</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> Basic Lead Inbox</li>
                  <li className="flex items-center gap-2 text-muted-foreground"><Check className="w-4 h-4 opacity-50"/> No WhatsApp Automation</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/onboarding" className="w-full">
                    <Button variant="outline" className="w-full">Get Started</Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Pro Tier */}
            <Card className="relative border-primary shadow-lg scale-105 z-10 bg-primary/5">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Most Popular
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-primary">Pro</CardTitle>
                <CardDescription>For growing D2C brands.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$20</span><span className="text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> Everything in Starter</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> 50 AI Content Generations/mo</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> WhatsApp Automation</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> Advanced Insights</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/onboarding" className="w-full">
                    <Button className="w-full">Start Free Trial</Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Unlimited Tier */}
            <Card className="relative hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl">Unlimited</CardTitle>
                <CardDescription>For agencies and power users.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$100</span><span className="text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> Everything in Pro</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> Unlimited AI Content</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> Priority Support</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500"/> Multiple Workspaces</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/onboarding" className="w-full">
                    <Button variant="outline" className="w-full">Contact Sales</Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-muted/20 text-center text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4">
          <p>&copy; 2025 LaunchPadia. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
