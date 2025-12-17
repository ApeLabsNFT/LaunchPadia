import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, Sparkles, Globe, Users, Calendar, BarChart3, Zap, CheckCircle, Play, Building2, Megaphone, Palette, Briefcase, X, MessageSquare, Clock, TrendingUp, AlertCircle, ChevronDown, ChevronUp, Sun, Moon, ImageIcon } from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-purple-500/30">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              L
            </div>
            <span className="font-medium text-foreground">LaunchPadia</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors" data-testid="link-features">Features</a>
            <a href="#who-can-use" className="hover:text-foreground transition-colors" data-testid="link-who">Who It's For</a>
            <a href="#pricing" className="hover:text-foreground transition-colors" data-testid="link-pricing">Pricing</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
              data-testid="button-theme-toggle"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
            <a href="/api/login">
              <Button variant="ghost" className="text-muted-foreground hover:bg-accent hover:text-foreground" data-testid="button-login">Log in</Button>
            </a>
            <a href="/api/login">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 font-semibold shadow-lg hover:-translate-y-0.5 transition-all" data-testid="button-get-started">
                Get Started
              </Button>
            </a>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-foreground" data-testid="button-mobile-menu">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl px-4 py-4 space-y-3" data-testid="mobile-menu">
            <a href="#features" className="block text-muted-foreground hover:text-foreground py-2">Features</a>
            <a href="#who-can-use" className="block text-muted-foreground hover:text-foreground py-2">Who It's For</a>
            <a href="#pricing" className="block text-muted-foreground hover:text-foreground py-2">Pricing</a>
            <a href="/api/login">
              <Button className="w-full bg-primary text-primary-foreground rounded-full mt-2">Get Started</Button>
            </a>
          </div>
        )}
      </nav>

      {/* SECTION 1: Hero */}
      <section 
        className="relative z-10 bg-center bg-cover"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522745078452-5b62b553a3ea?q=80&w=1920&auto=format&fit=crop)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background dark:from-neutral-950/80 dark:via-neutral-950/70 dark:to-neutral-950"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
          <div className="flex flex-col text-center mx-auto space-y-6 items-center">
            
            {/* Badge */}
            <div className="mb-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-purple-500" />
                AI-Powered Growth for Indian Brands
              </span>
            </div>

            {/* Headline */}
            <h1 className="sm:text-6xl md:text-7xl text-4xl font-light text-foreground tracking-tighter max-w-4xl" data-testid="text-headline">
              Grow your D2C brand with content, conversations, and clarity
            </h1>
            
            {/* Subheadline */}
            <p className="max-w-2xl sm:text-lg text-base text-muted-foreground" data-testid="text-subheadline">
              LaunchPadia helps Indian D2C brands generate high-converting content, manage customer inquiries, and plan growth without juggling 10 tools.
            </p>

            {/* Trust Signals */}
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Built for Indian brands
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Works with WhatsApp, Instagram, LinkedIn
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                No credit card required
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 mt-8 items-center flex-col sm:flex-row">
              <a href="/api/login">
                <button type="button" className="animated-cta-button" data-testid="button-signup">
                  <div className="points-wrapper">
                    <i className="point"></i>
                    <i className="point"></i>
                    <i className="point"></i>
                    <i className="point"></i>
                    <i className="point"></i>
                    <i className="point"></i>
                    <i className="point"></i>
                    <i className="point"></i>
                    <i className="point"></i>
                    <i className="point"></i>
                  </div>
                  <span className="animated-cta-inner">
                    Start Free
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </a>
              
              <a 
                href="#how-it-works"
                className="inline-flex items-center gap-2 hover:bg-muted/50 text-sm font-medium text-foreground/80 border-border border rounded-full py-3 px-6 backdrop-blur-lg transition-colors"
                data-testid="button-how-it-works"
              >
                <Play className="h-4 w-4" />
                See How It Works
              </a>
            </div>

            {/* Language Tags */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {['Hindi', 'English', 'Hinglish', 'Tamil', 'Telugu', 'Marathi', 'Bengali'].map((lang) => (
                <span 
                  key={lang}
                  className="text-xs px-3 py-1 rounded-full bg-muted/50 border border-border text-muted-foreground"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: The Problem */}
      <section id="problem" className="py-24 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-300 text-sm font-medium mb-6">
              <AlertCircle className="w-4 h-4" />
              Sound Familiar?
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground mb-4">
              Growing a D2C brand is hard
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              You're juggling content, leads, and analytics across too many tools.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-muted/50 rounded-xl p-6 border border-border flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-1">Content takes too long</h3>
                <p className="text-sm text-muted-foreground">Hours spent creating posts that don't convert.</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-6 border border-border flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-1">Leads slip through</h3>
                <p className="text-sm text-muted-foreground">Messages from WhatsApp, Instagram, Facebook—everywhere.</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-6 border border-border flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center shrink-0">
                <X className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-1">Replies are slow</h3>
                <p className="text-sm text-muted-foreground">Customers move on before you can respond.</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-6 border border-border flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-1">No clarity on what works</h3>
                <p className="text-sm text-muted-foreground">Analytics scattered across platforms.</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-6 border border-border flex items-start gap-4 md:col-span-2 lg:col-span-2">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-1">Too many tools, no single system</h3>
                <p className="text-sm text-muted-foreground">Content tools + inbox tools + schedulers + analytics = chaos.</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-muted-foreground">
              <span className="text-purple-400 font-medium">LaunchPadia fixes this</span> by bringing everything together.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Features */}
      <section id="features" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Complete Growth Toolkit
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground mb-4">
              Everything you need to grow
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              One workspace to onboard your brand, create content, schedule posts, and convert leads.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            
            <div className="bg-gradient-to-br from-yellow-900/30 to-yellow-900/10 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/30 hover:border-yellow-500/50 transition-colors group relative">
              <div className="absolute -top-2 right-4 px-2 py-0.5 bg-yellow-500 text-black text-[10px] font-bold rounded-full">
                NEW
              </div>
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-4 group-hover:bg-yellow-500/30 transition-colors">
                <TrendingUp className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Competitor Intelligence</h3>
              <p className="text-muted-foreground text-sm">Discover what's working for top D2C brands and generate similar content instantly.</p>
            </div>

            <div className="bg-muted/50 backdrop-blur-sm rounded-2xl p-6 border border-border hover:border-purple-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 group-hover:bg-purple-500/30 transition-colors">
                <Sparkles className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">AI Content Generation</h3>
              <p className="text-muted-foreground text-sm">Create product descriptions, social posts, and ad copy in 10+ Indian languages.</p>
            </div>

            <div className="bg-muted/50 backdrop-blur-sm rounded-2xl p-6 border border-border hover:border-blue-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Content Scheduler</h3>
              <p className="text-muted-foreground text-sm">Plan and schedule posts across Instagram, WhatsApp, and more.</p>
            </div>

            <div className="bg-muted/50 backdrop-blur-sm rounded-2xl p-6 border border-border hover:border-green-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:bg-green-500/30 transition-colors">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Lead Capture</h3>
              <p className="text-muted-foreground text-sm">Smart forms to capture, triage, and convert customer inquiries.</p>
            </div>

            <div className="bg-muted/50 backdrop-blur-sm rounded-2xl p-6 border border-border hover:border-orange-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4 group-hover:bg-orange-500/30 transition-colors">
                <BarChart3 className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Performance Insights</h3>
              <p className="text-muted-foreground text-sm">Track content performance and optimize your growth strategy.</p>
            </div>

          </div>

          {/* Coming Soon Feature */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-muted/50 border border-dashed border-purple-500/30">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <ImageIcon className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-left">
                <span className="text-sm font-medium text-foreground">AI Image Generation</span>
                <span className="ml-2 px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium">Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Who Can Use */}
      <section id="who-can-use" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-6">
              <Globe className="w-4 h-4" />
              Built for India
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground mb-4">
              Who is LaunchPadia for?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Whether you're just starting out or scaling up, LaunchPadia adapts to your needs.
            </p>
          </div>

          {/* User Type Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-gradient-to-br from-purple-900/30 to-purple-900/10 rounded-2xl p-6 border border-purple-500/20">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4">
                <Building2 className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Founders & Startups</h3>
              <p className="text-muted-foreground text-sm mb-4">Launch your brand with AI-powered content that resonates with Indian customers.</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  Quick brand onboarding
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  Product launch content
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-900/30 to-blue-900/10 rounded-2xl p-6 border border-blue-500/20">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-4">
                <Briefcase className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">SMBs & D2C Brands</h3>
              <p className="text-muted-foreground text-sm mb-4">Scale your commerce with multilingual content across all channels.</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-400" />
                  Multi-channel scheduling
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-400" />
                  Lead management
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-pink-900/30 to-pink-900/10 rounded-2xl p-6 border border-pink-500/20">
              <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-4">
                <Palette className="w-7 h-7 text-pink-400" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Creators & Influencers</h3>
              <p className="text-muted-foreground text-sm mb-4">Create engaging content faster and grow your personal brand.</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-pink-400" />
                  Content ideas on demand
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-pink-400" />
                  Hinglish & regional content
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-900/30 to-green-900/10 rounded-2xl p-6 border border-green-500/20">
              <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center mb-4">
                <Megaphone className="w-7 h-7 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Marketing Agencies</h3>
              <p className="text-muted-foreground text-sm mb-4">Manage multiple client brands from one powerful workspace.</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Multi-brand management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Client analytics
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: How It Works */}
      <section id="how-it-works" className="py-24 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Simple Setup
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground mb-4">
              Get started in 3 steps
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              From zero to growth in minutes—no technical skills needed.
            </p>
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Onboard Your Brand</h3>
              <p className="text-muted-foreground">Add your brand details, tone, and target languages. LaunchPadia learns your style.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Generate Content</h3>
              <p className="text-muted-foreground">Create product descriptions, social posts, and ads in Hindi, Hinglish, or any Indian language.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Launch & Grow</h3>
              <p className="text-muted-foreground">Schedule posts, capture leads, and track performance—all from one dashboard.</p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: Pricing */}
      <section id="pricing" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground mb-4">Simple Pricing</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Start free. Scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            
            {/* Free Tier */}
            <div className="bg-muted/50 border border-border rounded-2xl p-8 hover:border-border transition-all backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-foreground mb-2">Free</h3>
              <p className="text-muted-foreground text-sm mb-6">Perfect for getting started</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">₹0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  1 brand profile
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong className="text-foreground">30 AI credits</strong>/month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Competitor Intelligence (view only)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  100 saved content pieces
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Basic analytics
                </li>
              </ul>
              <a href="/api/login">
                <Button variant="outline" className="w-full rounded-full border-border text-foreground hover:bg-white/10" data-testid="button-free-tier">
                  Get Started Free
                </Button>
              </a>
            </div>

            {/* Pro Tier */}
            <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 border border-purple-500/30 rounded-2xl p-8 shadow-2xl transform md:scale-105 relative backdrop-blur-sm">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-purple-500 text-foreground text-xs font-medium rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Pro</h3>
              <p className="text-muted-foreground text-sm mb-6">For growing D2C businesses</p>
              <div className="mb-2">
                <span className="text-4xl font-bold text-foreground">₹999</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-xs text-muted-foreground mb-6">or $9.99 USD</p>
              <ul className="space-y-3 mb-8 text-sm text-foreground/80">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  5 brand profiles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  <strong className="text-white">90 AI credits</strong>/month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  <strong className="text-white">Full Competitor Intelligence</strong>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  Unlimited saved content
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  Advanced analytics
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  Priority support
                </li>
              </ul>
              <a href="/api/login">
                <Button className="w-full bg-white text-neutral-900 hover:bg-zinc-200 rounded-full" data-testid="button-pro-tier">
                  Start Pro Now
                </Button>
              </a>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-muted/50 border border-border rounded-2xl p-8 hover:border-border transition-all backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-foreground mb-2">Agency</h3>
              <p className="text-muted-foreground text-sm mb-6">For teams & agencies</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">Custom</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Unlimited brand profiles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong className="text-foreground">Unlimited AI credits</strong>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Custom competitor tracking
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  API access
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Dedicated support
                </li>
              </ul>
              <Button variant="outline" className="w-full rounded-full border-border text-foreground hover:bg-white/10" data-testid="button-enterprise-tier">
                Contact Sales
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7: Why Not ChatGPT */}
      <section id="comparison" className="py-24 bg-neutral-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground mb-4">
              Why not just use ChatGPT?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Generic AI tools weren't built for selling. LaunchPadia was.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-muted/50 rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-semibold text-muted-foreground mb-6">ChatGPT / Generic AI</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-red-400 shrink-0" />
                  Generic responses every time
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-red-400 shrink-0" />
                  No brand memory or context
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-red-400 shrink-0" />
                  Copy-paste to every platform
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-red-400 shrink-0" />
                  No scheduling or planning
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-red-400 shrink-0" />
                  No lead management
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 rounded-2xl p-8 border border-purple-500/30">
              <h3 className="text-xl font-semibold text-foreground mb-6">LaunchPadia</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-foreground">
                  <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                  Brand + tone memory built-in
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                  Knows your products & offers
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                  Built-in content planner
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                  Lead inbox with suggested replies
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                  Designed for selling, not just posting
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section id="faq" className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Got questions? We've got answers.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-muted/50 border border-border rounded-xl px-6">
              <AccordionTrigger className="text-foreground hover:no-underline py-4">
                Do I need technical knowledge to use LaunchPadia?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                Not at all! LaunchPadia is designed for founders, marketers, and business owners. If you can use WhatsApp, you can use LaunchPadia. Just onboard your brand and start generating content.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-muted/50 border border-border rounded-xl px-6">
              <AccordionTrigger className="text-foreground hover:no-underline py-4">
                Does it work with WhatsApp?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                Yes! LaunchPadia helps you generate WhatsApp-ready messages, handle customer inquiries, and craft replies for price queries, COD questions, and order updates.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-muted/50 border border-border rounded-xl px-6">
              <AccordionTrigger className="text-foreground hover:no-underline py-4">
                Can I use Hinglish or regional languages?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                Absolutely! LaunchPadia supports Hindi, English, Hinglish (code-mixed), Tamil, Telugu, Marathi, Bengali, and more. Generate content in the language your customers speak.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-muted/50 border border-border rounded-xl px-6">
              <AccordionTrigger className="text-foreground hover:no-underline py-4">
                Is my data safe?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                Yes. We take data security seriously. Your brand data and content are encrypted and stored securely. We never share your information with third parties.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-muted/50 border border-border rounded-xl px-6">
              <AccordionTrigger className="text-foreground hover:no-underline py-4">
                Can I cancel anytime?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                Yes, you can cancel your subscription at any time. No long-term contracts, no hidden fees. Start free and upgrade only when you're ready.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* SECTION 9: Final CTA */}
      <section className="py-24 bg-gradient-to-br from-purple-900/30 via-neutral-950 to-indigo-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground mb-6">
            Start growing your D2C brand today
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Join founders, SMBs, creators, and agencies scaling with LaunchPadia.
          </p>
          <a href="/api/login">
            <Button 
              size="lg" 
              className="bg-white text-neutral-900 hover:bg-zinc-200 rounded-full px-8 py-4 text-base font-semibold shadow-lg hover:-translate-y-0.5 transition-all"
              data-testid="button-cta-start"
            >
              Start Growing Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-foreground">
                L
              </div>
              <span className="font-medium text-foreground">LaunchPadia</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#features" className="hover:text-foreground transition-colors">Features</a>
              <a href="#who-can-use" className="hover:text-foreground transition-colors">Who It's For</a>
              <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            </div>
            <p className="text-sm text-zinc-500">© 2024 LaunchPadia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
