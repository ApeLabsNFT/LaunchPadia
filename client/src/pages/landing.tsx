import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Globe, ShoppingBag, MessageSquare, Zap, Play, Star, ChevronRight, Menu } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { useState } from "react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      
      {/* Navbar - Holo Style */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold text-2xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              L
            </div>
            <span>LaunchPadia</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="hover:bg-white/5 hover:text-white">Log in</Button>
            </Link>
            <Link href="/onboarding">
              <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-6 shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:scale-105">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-purple-300 mb-8 backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="flex h-2 w-2 rounded-full bg-purple-500 mr-2 animate-pulse"></span>
            New: AI Video Generation for Reels
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 max-w-5xl mx-auto leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            The AI Marketing Team for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 drop-shadow-sm">D2C Brands</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Automate your entire growth stack. From generating viral reels to closing sales on WhatsApp. One platform, infinite growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Link href="/onboarding">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-[0_0_30px_rgba(147,51,234,0.5)] border-0 transition-all hover:scale-105">
                Start Growing Free <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm">
              <Play className="w-4 h-4 mr-2 fill-current" /> Watch Demo
            </Button>
          </div>
          
          {/* Floating UI Elements / Hero Visual */}
          <div className="mt-20 relative mx-auto max-w-6xl perspective-1000">
            <div className="relative z-10 rounded-xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9] animate-in fade-in zoom-in-95 duration-1000 delay-500 transform rotate-x-12">
               {/* Mockup Interface Header */}
               <div className="h-12 border-b border-white/10 bg-white/5 flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <div className="mx-auto w-1/3 h-6 bg-white/10 rounded-full"></div>
               </div>
               {/* Mockup Content - Abstract Dashboard */}
               <div className="p-6 grid grid-cols-3 gap-6 h-full">
                  <div className="col-span-1 space-y-4">
                    <div className="h-32 rounded-lg bg-gradient-to-br from-purple-500/20 to-transparent border border-purple-500/30"></div>
                    <div className="h-32 rounded-lg bg-white/5 border border-white/10"></div>
                  </div>
                  <div className="col-span-2 space-y-4">
                     <div className="h-16 rounded-lg bg-white/5 border border-white/10 flex items-center px-4 gap-4">
                        <div className="w-8 h-8 rounded-full bg-indigo-500"></div>
                        <div className="h-4 w-1/2 bg-white/10 rounded"></div>
                     </div>
                     <div className="h-48 rounded-lg bg-white/5 border border-white/10 p-4">
                        <div className="flex items-end gap-2 h-full pb-4">
                           <div className="w-full bg-purple-500/50 h-[40%] rounded-t"></div>
                           <div className="w-full bg-purple-500/70 h-[70%] rounded-t"></div>
                           <div className="w-full bg-purple-500/40 h-[50%] rounded-t"></div>
                           <div className="w-full bg-purple-500/90 h-[90%] rounded-t relative">
                              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-2 py-1 rounded shadow-lg">
                                +142%
                              </div>
                           </div>
                           <div className="w-full bg-purple-500/60 h-[60%] rounded-t"></div>
                        </div>
                     </div>
                  </div>
               </div>
               
               {/* Floating Badge */}
               <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-md border border-white/20 p-4 rounded-xl flex items-center gap-4 shadow-xl animate-bounce duration-[3000ms]">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">New Inquiry</p>
                    <p className="text-sm font-bold text-white">"Price for 500 units?"</p>
                  </div>
               </div>
            </div>
             
             {/* Glow behind dashboard */}
             <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent blur-3xl -z-10 transform scale-90 translate-y-10"></div>
          </div>
        </div>
      </section>

      {/* Brands / Social Proof */}
      <section className="py-12 border-y border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground mb-8 uppercase tracking-widest">Trusted by 2,000+ fast growing brands</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Simple text placeholders for logos */}
             <div className="text-xl font-bold font-display">LENSKART</div>
             <div className="text-xl font-bold font-display">MAMAEARTH</div>
             <div className="text-xl font-bold font-display">SUGAR</div>
             <div className="text-xl font-bold font-display">BOAT</div>
             <div className="text-xl font-bold font-display">WAKE FIT</div>
          </div>
        </div>
      </section>

      {/* Features Grid (Bento) */}
      <section id="features" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Everything</span> you need to scale.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Replace your agency with one intelligent platform.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 - Large */}
            <Card className="md:col-span-2 bg-gradient-to-br from-gray-900 to-black border-white/10 overflow-hidden group hover:border-purple-500/50 transition-colors duration-500">
              <CardHeader>
                 <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
                  <Globe className="w-6 h-6" />
                </div>
                <CardTitle className="text-2xl text-white">Multilingual AI Engine</CardTitle>
                <CardDescription className="text-base">
                  Break language barriers. Generate high-converting content in Hindi, Hinglish, Tamil, and 10+ Indian languages instantly.
                </CardDescription>
              </CardHeader>
              <CardContent className="relative h-64 mt-4">
                 <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10"></div>
                 {/* Visual representation of translation */}
                 <div className="absolute top-4 left-4 right-4 bg-gray-800/50 rounded-lg p-4 border border-white/5 backdrop-blur-sm transform group-hover:-translate-y-2 transition-transform duration-500">
                    <p className="text-gray-400 text-xs mb-2">Input (English)</p>
                    <p className="text-white text-sm">"Launch our Diwali sale with 50% off."</p>
                 </div>
                 <div className="absolute top-28 left-8 right-8 bg-purple-900/20 rounded-lg p-4 border border-purple-500/30 backdrop-blur-sm transform group-hover:-translate-y-2 transition-transform duration-500 delay-75">
                    <p className="text-purple-300 text-xs mb-2">Output (Hinglish)</p>
                    <p className="text-white text-sm">"Iss Diwali, chamak aapki, discount humara! 🪔 Get flat 50% OFF. Sale is LIVE! ✨"</p>
                 </div>
              </CardContent>
            </Card>

            {/* Feature 2 - Tall */}
            <Card className="md:row-span-2 bg-gradient-to-b from-gray-900 to-black border-white/10 hover:border-indigo-500/50 transition-colors duration-500">
              <CardHeader>
                 <div className="w-12 h-12 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <CardTitle className="text-2xl text-white">Unified Inbox</CardTitle>
                <CardDescription className="text-base">
                  Never miss a sale. Manage WhatsApp, Instagram DMs, and Facebook comments in one stream.
                </CardDescription>
              </CardHeader>
              <CardContent className="h-full min-h-[300px] flex items-end justify-center pb-0 overflow-hidden relative">
                 <div className="w-full bg-gray-800/50 rounded-t-xl border border-white/10 p-4 space-y-3">
                    <div className="flex gap-3 items-center">
                        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-xs">WA</div>
                        <div className="bg-white/10 rounded-lg px-3 py-2 text-xs w-full">Price for this?</div>
                    </div>
                    <div className="flex gap-3 items-center flex-row-reverse">
                         <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs">AI</div>
                         <div className="bg-indigo-600 rounded-lg px-3 py-2 text-xs text-white w-full">It's ₹999 + Free Shipping! 🚚</div>
                    </div>
                 </div>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-gradient-to-br from-gray-900 to-black border-white/10 hover:border-pink-500/50 transition-colors duration-500">
              <CardHeader>
                 <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 mb-4">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl text-white">Commerce First</CardTitle>
                <CardDescription>
                  Templates designed to sell.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 4 */}
            <Card className="bg-gradient-to-br from-gray-900 to-black border-white/10 hover:border-blue-500/50 transition-colors duration-500">
              <CardHeader>
                 <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  <Zap className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl text-white">Instant Setup</CardTitle>
                <CardDescription>
                  Live in 2 minutes.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative">
         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight mb-4">Simple Pricing</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Start for free, scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {/* Free Tier */}
            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-white">Starter</CardTitle>
                <CardDescription>For new brands.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">Free</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> 1 Workspace</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> 5 AI Posts/mo</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Basic Inbox</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/onboarding" className="w-full">
                    <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 hover:text-white">Get Started</Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Pro Tier - Highlighted */}
            <Card className="relative bg-gradient-to-b from-gray-900 to-black border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.15)] scale-110 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-lg">
                Most Popular
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-white">Pro</CardTitle>
                <CardDescription>For growing brands.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">$20</span><span className="text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Everything in Starter</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> 50 AI Posts/mo</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> WhatsApp Automation</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Advanced Insights</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/onboarding" className="w-full">
                    <Button className="w-full bg-white text-black hover:bg-gray-200">Start Free Trial</Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Unlimited Tier */}
            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-all backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-white">Unlimited</CardTitle>
                <CardDescription>For agencies.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">$100</span><span className="text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Everything in Pro</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Unlimited Content</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Priority Support</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/onboarding" className="w-full">
                    <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 hover:text-white">Contact Sales</Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold font-display tracking-tight mb-6 text-white">Ready to 10x your growth?</h2>
            <p className="text-muted-foreground text-lg mb-10">Join thousands of Indian brands scaling with LaunchPadia today.</p>
            <Link href="/onboarding">
              <Button size="lg" className="h-14 px-10 text-lg rounded-full bg-white text-black hover:bg-gray-200 hover:scale-105 transition-transform shadow-2xl">
                Get Started Now
              </Button>
            </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black/40 text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
            <div className="col-span-1">
                <div className="flex items-center gap-2 font-display font-bold text-lg text-white mb-4">
                    <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xs">
                    L
                    </div>
                    LaunchPadia
                </div>
                <p>The growth OS for Indian D2C.</p>
            </div>
            <div>
                <h4 className="text-white font-medium mb-4">Product</h4>
                <ul className="space-y-2">
                    <li><a href="#" className="hover:text-white">Features</a></li>
                    <li><a href="#" className="hover:text-white">Pricing</a></li>
                    <li><a href="#" className="hover:text-white">Case Studies</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-medium mb-4">Company</h4>
                <ul className="space-y-2">
                    <li><a href="#" className="hover:text-white">About</a></li>
                    <li><a href="#" className="hover:text-white">Blog</a></li>
                    <li><a href="#" className="hover:text-white">Careers</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-medium mb-4">Legal</h4>
                <ul className="space-y-2">
                    <li><a href="#" className="hover:text-white">Privacy</a></li>
                    <li><a href="#" className="hover:text-white">Terms</a></li>
                </ul>
            </div>
        </div>
      </footer>
    </div>
  );
}
