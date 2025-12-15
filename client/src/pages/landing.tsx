import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, Sparkles, Globe, Users, Calendar, BarChart3, Zap, CheckCircle, Play, Building2, Megaphone, Palette, Briefcase } from "lucide-react";
import { useState } from "react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-950 text-white overflow-x-hidden selection:bg-purple-500/30">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              L
            </div>
            <span className="font-medium">LaunchPadia</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#features" className="hover:text-white transition-colors" data-testid="link-features">Features</a>
            <a href="#who-can-use" className="hover:text-white transition-colors" data-testid="link-who">Who It's For</a>
            <a href="#pricing" className="hover:text-white transition-colors" data-testid="link-pricing">Pricing</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-white/80 hover:bg-white/5 hover:text-white" data-testid="button-login">Log in</Button>
            </Link>
            <Link href="/onboarding">
              <Button className="bg-white text-neutral-900 hover:bg-zinc-200 rounded-full px-6 font-semibold shadow-lg hover:-translate-y-0.5 transition-all" data-testid="button-get-started">
                Get Started
              </Button>
            </Link>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white" data-testid="button-mobile-menu">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-neutral-950/95 backdrop-blur-xl px-4 py-4 space-y-3" data-testid="mobile-menu">
            <a href="#features" className="block text-white/70 hover:text-white py-2">Features</a>
            <a href="#who-can-use" className="block text-white/70 hover:text-white py-2">Who It's For</a>
            <a href="#pricing" className="block text-white/70 hover:text-white py-2">Pricing</a>
            <Link href="/onboarding">
              <Button className="w-full bg-white text-neutral-900 rounded-full mt-2">Get Started</Button>
            </Link>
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
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/70 to-neutral-950"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
          <div className="flex flex-col text-center mx-auto space-y-6 items-center">
            
            {/* Badge */}
            <div className="mb-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                AI-Powered Growth for Indian Brands
              </span>
            </div>

            {/* Headline */}
            <h1 className="sm:text-6xl md:text-7xl text-4xl font-light text-white tracking-tighter max-w-4xl">
              Grow your brand in every Indian language
            </h1>
            
            {/* Subheadline */}
            <p className="max-w-2xl sm:text-lg text-base text-zinc-300">
              Generate commerce-focused content in Hindi, Hinglish, Tamil & more. Schedule posts, capture leads, and track performance—all from one workspace.
            </p>

            {/* CTA Buttons */}
            <div className="flex gap-4 mt-8 items-center flex-col sm:flex-row">
              <Link href="/onboarding">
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
              </Link>
              
              <a 
                href="#how-it-works"
                className="inline-flex items-center gap-2 hover:bg-white/5 text-sm font-medium text-zinc-200 border-white/10 border rounded-full py-3 px-6 backdrop-blur-lg transition-colors"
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
                  className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Features */}
      <section id="features" className="py-24 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Complete Growth Toolkit
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4">
              Everything you need to grow
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              One workspace to onboard your brand, create content, schedule posts, and convert leads.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 group-hover:bg-purple-500/30 transition-colors">
                <Sparkles className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AI Content Generation</h3>
              <p className="text-zinc-400 text-sm">Create product descriptions, social posts, and ad copy in 10+ Indian languages.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Content Scheduler</h3>
              <p className="text-zinc-400 text-sm">Plan and schedule posts across Instagram, WhatsApp, and more.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-green-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:bg-green-500/30 transition-colors">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Lead Capture</h3>
              <p className="text-zinc-400 text-sm">Smart forms to capture, triage, and convert customer inquiries.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4 group-hover:bg-orange-500/30 transition-colors">
                <BarChart3 className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Performance Insights</h3>
              <p className="text-zinc-400 text-sm">Track content performance and optimize your growth strategy.</p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Who Can Use */}
      <section id="who-can-use" className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-6">
              <Globe className="w-4 h-4" />
              Built for India
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4">
              Who is LaunchPadia for?
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              Whether you're just starting out or scaling up, LaunchPadia adapts to your needs.
            </p>
          </div>

          {/* User Type Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-gradient-to-br from-purple-900/30 to-purple-900/10 rounded-2xl p-6 border border-purple-500/20">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4">
                <Building2 className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Founders & Startups</h3>
              <p className="text-zinc-400 text-sm mb-4">Launch your brand with AI-powered content that resonates with Indian customers.</p>
              <ul className="space-y-2 text-sm text-zinc-300">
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
              <h3 className="text-xl font-semibold text-white mb-2">SMBs & D2C Brands</h3>
              <p className="text-zinc-400 text-sm mb-4">Scale your commerce with multilingual content across all channels.</p>
              <ul className="space-y-2 text-sm text-zinc-300">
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
              <h3 className="text-xl font-semibold text-white mb-2">Creators & Influencers</h3>
              <p className="text-zinc-400 text-sm mb-4">Create engaging content faster and grow your personal brand.</p>
              <ul className="space-y-2 text-sm text-zinc-300">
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
              <h3 className="text-xl font-semibold text-white mb-2">Marketing Agencies</h3>
              <p className="text-zinc-400 text-sm mb-4">Manage multiple client brands from one powerful workspace.</p>
              <ul className="space-y-2 text-sm text-zinc-300">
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
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4">
              Get started in 3 steps
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              From zero to growth in minutes—no technical skills needed.
            </p>
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Onboard Your Brand</h3>
              <p className="text-zinc-400">Add your brand details, tone, and target languages. LaunchPadia learns your style.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Generate Content</h3>
              <p className="text-zinc-400">Create product descriptions, social posts, and ads in Hindi, Hinglish, or any Indian language.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Launch & Grow</h3>
              <p className="text-zinc-400">Schedule posts, capture leads, and track performance—all from one dashboard.</p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: Pricing */}
      <section id="pricing" className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4">Simple Pricing</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Start free. Scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            
            {/* Free Tier */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white mb-2">Free</h3>
              <p className="text-zinc-400 text-sm mb-6">Perfect for getting started</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">₹0</span>
                <span className="text-zinc-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  1 brand profile
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  50 AI generations/month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Basic analytics
                </li>
              </ul>
              <Link href="/onboarding">
                <Button variant="outline" className="w-full rounded-full border-white/20 text-white hover:bg-white/10" data-testid="button-free-tier">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 border border-purple-500/30 rounded-2xl p-8 shadow-2xl transform md:scale-105 relative backdrop-blur-sm">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-purple-500 text-white text-xs font-medium rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Pro</h3>
              <p className="text-zinc-300 text-sm mb-6">For growing businesses</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">₹999</span>
                <span className="text-zinc-300">/month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-zinc-200">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  5 brand profiles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                  Unlimited AI generations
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
              <Link href="/onboarding">
                <Button className="w-full bg-white text-neutral-900 hover:bg-zinc-200 rounded-full" data-testid="button-pro-tier">
                  Start Pro Trial
                </Button>
              </Link>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white mb-2">Agency</h3>
              <p className="text-zinc-400 text-sm mb-6">For teams & agencies</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">Custom</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Unlimited brand profiles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Custom AI training
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Dedicated support
                </li>
              </ul>
              <Button variant="outline" className="w-full rounded-full border-white/20 text-white hover:bg-white/10" data-testid="button-enterprise-tier">
                Contact Sales
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: CTA + Footer */}
      <section className="py-24 bg-gradient-to-br from-purple-900/30 via-neutral-950 to-indigo-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-6">
            Ready to grow your brand in India?
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
            Join 150+ founders, SMBs, creators, and agencies scaling with LaunchPadia.
          </p>
          <Link href="/onboarding">
            <Button 
              size="lg" 
              className="bg-white text-neutral-900 hover:bg-zinc-200 rounded-full px-8 py-4 text-base font-semibold shadow-lg hover:-translate-y-0.5 transition-all"
              data-testid="button-cta-start"
            >
              Start Growing Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-neutral-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white">
                L
              </div>
              <span className="font-medium text-white">LaunchPadia</span>
            </div>
            <div className="flex gap-8 text-sm text-zinc-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#who-can-use" className="hover:text-white transition-colors">Who It's For</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            </div>
            <p className="text-sm text-zinc-500">© 2024 LaunchPadia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
