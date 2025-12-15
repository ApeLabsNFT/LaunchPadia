import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Globe, ShoppingBag, MessageSquare, Zap, Play, Star, ChevronRight, Menu, Target, TrendingUp, Code, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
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
            <a href="#pricing" className="hover:text-white transition-colors" data-testid="link-pricing">Pricing</a>
            <a href="#about" className="hover:text-white transition-colors" data-testid="link-about">About</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-white/80 hover:bg-white/5 hover:text-white" data-testid="button-login">Log in</Button>
            </Link>
            <Link href="/onboarding">
              <Button className="bg-white text-neutral-900 hover:bg-zinc-200 rounded-full px-6 font-semibold shadow-[0_1px_0_0_rgba(255,255,255,0.4)_inset,0_1px_2px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 transition-all" data-testid="button-get-started">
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
            <a href="#features" className="block text-white/70 hover:text-white py-2" data-testid="link-mobile-features">Features</a>
            <a href="#pricing" className="block text-white/70 hover:text-white py-2" data-testid="link-mobile-pricing">Pricing</a>
            <a href="#about" className="block text-white/70 hover:text-white py-2" data-testid="link-mobile-about">About</a>
            <Link href="/onboarding">
              <Button className="w-full bg-white text-neutral-900 rounded-full mt-2" data-testid="button-mobile-get-started">Get Started</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        className="relative pt-24 pb-12 md:pt-32 md:pb-20 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80)`,
          maskImage: 'linear-gradient(180deg, transparent, black 0%, black 70%, transparent)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent, black 0%, black 70%, transparent)'
        }}
      >
        <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-[2px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-20 mb-20 md:mb-40 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              
              {/* Badge */}
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="inline-flex items-center gap-2 sm:gap-3 bg-white/5 border border-white/10 rounded-full px-3 sm:px-4 py-2 backdrop-blur-lg">
                  <span className="text-[10px] sm:text-xs tracking-wider uppercase flex items-center gap-1.5 sm:gap-2 text-zinc-300">
                    AI-Powered Growth Platform
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-yellow-400" />
                  </span>
                </div>
              </div>

              {/* Main Headline */}
              <h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] font-medium tracking-tighter drop-shadow-lg animate-in fade-in slide-in-from-bottom-8 duration-1000"
                style={{
                  maskImage: 'linear-gradient(150deg, transparent, black 0%, black 40%, transparent)',
                  WebkitMaskImage: 'linear-gradient(150deg, transparent, black 0%, black 40%, transparent)'
                }}
              >
                Crafting Growth<br/>
                <span className="bg-clip-text font-medium text-transparent tracking-tighter bg-gradient-to-br from-white to-[#b794f4] pr-1">
                  Experiences
                </span><br/>
                That Convert
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-white/70 max-w-xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                Onboard your brand, generate commerce-focused content in Indian languages, plan and schedule posts, capture leads, and track performance. All powered by AI.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                <Link href="/onboarding">
                  <Button 
                    className="group inline-flex items-center gap-2 bg-white text-zinc-900 hover:bg-zinc-200 rounded-full px-6 sm:px-8 py-3 sm:py-4 text-sm font-medium shadow-[5.7px_5.7px_8.6px_rgba(0,0,0,0.07),13.7px_13.7px_10.9px_rgba(0,0,0,0.099),25.7px_25.7px_20.5px_rgba(0,0,0,0.123)] hover:-translate-y-0.5 transition-all duration-300"
                    data-testid="button-start-free"
                  >
                    <span>Start Growing Free</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>

                <Button 
                  variant="outline" 
                  className="group inline-flex items-center gap-2 sm:gap-3 text-sm font-medium text-zinc-300 border-white/20 bg-transparent hover:text-white hover:border-white hover:bg-white/5 rounded-full px-6 sm:px-8 py-3 sm:py-4 transition-all duration-300"
                  data-testid="button-watch-demo"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Watch Demo</span>
                </Button>
              </div>
            </div>

            {/* Right Stats Card */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              
              {/* Main Stats Card */}
              <div 
                className="overflow-hidden bg-gradient-to-br from-white/10 via-white/0 to-white/10 rounded-2xl sm:rounded-3xl border border-white/10 shadow-[2.8px_2.8px_2.2px_rgba(0,0,0,0.034),6.7px_6.7px_5.3px_rgba(0,0,0,0.048),12.5px_12.5px_10px_rgba(0,0,0,0.06),22.3px_22.3px_17.9px_rgba(0,0,0,0.072),41.8px_41.8px_33.4px_rgba(0,0,0,0.086),100px_100px_80px_rgba(0,0,0,0.12)]"
                style={{ backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
              >
                <div className="p-6 sm:p-8 animate-in fade-in slide-in-from-right-8 duration-1000 delay-400">
                  
                  {/* Header */}
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl ring-1 flex items-center justify-center bg-white/10 ring-white/20">
                      <Target className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl tracking-tighter font-medium" data-testid="stat-brands">150+</div>
                      <div className="text-xs sm:text-sm text-white/70">Brands Onboarded</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm text-white/70">Content Performance</span>
                      <span className="text-xs sm:text-sm">98%</span>
                    </div>
                    <div className="h-1.5 sm:h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r rounded-full from-white to-white/70" style={{ width: '98%' }}></div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent my-3 sm:my-4"></div>

                  {/* Mini Stats */}
                  <div className="flex justify-between mb-3 sm:mb-4 gap-2">
                    <div className="text-center px-1 sm:px-2 flex-1 hover:bg-white/5 rounded-xl sm:rounded-2xl transition-all duration-300 cursor-pointer hover:-translate-y-0.5 py-2">
                      <div className="text-xl sm:text-2xl leading-tight bg-gradient-to-r from-white/95 to-neutral-200/80 bg-clip-text text-transparent font-medium" data-testid="stat-languages">10+</div>
                      <div className="text-[10px] sm:text-xs opacity-70 uppercase tracking-wide">Languages</div>
                    </div>
                    <div className="w-px h-10 sm:h-12 my-auto bg-gradient-to-b from-transparent via-white/40 to-transparent"></div>
                    <div className="text-center px-1 sm:px-2 flex-1 hover:bg-white/5 rounded-xl sm:rounded-2xl transition-all duration-300 cursor-pointer hover:-translate-y-0.5 py-2">
                      <div className="text-xl sm:text-2xl leading-tight bg-gradient-to-r from-white/95 to-neutral-200/80 bg-clip-text text-transparent font-medium" data-testid="stat-support">24/7</div>
                      <div className="text-[10px] sm:text-xs opacity-70 uppercase tracking-wide">AI Support</div>
                    </div>
                    <div className="w-px h-10 sm:h-12 my-auto bg-gradient-to-b from-transparent via-white/40 to-transparent"></div>
                    <div className="text-center px-1 sm:px-2 flex-1 hover:bg-white/5 rounded-xl sm:rounded-2xl transition-all duration-300 cursor-pointer hover:-translate-y-0.5 py-2">
                      <div className="text-xl sm:text-2xl leading-tight bg-gradient-to-r from-white/95 to-neutral-200/80 bg-clip-text text-transparent font-medium" data-testid="stat-secure">100%</div>
                      <div className="text-[10px] sm:text-xs opacity-70 uppercase tracking-wide">Secure</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs px-2 py-1 rounded-full bg-white/10 border border-white/20 text-zinc-300 hover:-translate-y-px transition-all duration-300 cursor-pointer">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 animate-pulse"></div>
                      ACTIVE
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs px-2 py-1 rounded-full bg-white/10 border border-white/20 text-zinc-300 hover:-translate-y-px transition-all duration-300 cursor-pointer">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-yellow-400 fill-yellow-400" />
                      PREMIUM
                    </span>
                  </div>
                </div>
              </div>

              {/* Secondary Card - Clients */}
              <div 
                className="overflow-hidden bg-gradient-to-br from-white/10 via-white/0 to-white/10 rounded-2xl sm:rounded-3xl border border-white/10 shadow-[4px_4px_6px_rgba(0,0,0,0.049),9.6px_9.6px_7.6px_rgba(0,0,0,0.069)]"
                style={{ backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
              >
                <div className="p-6 sm:p-8 animate-in fade-in slide-in-from-right-8 duration-1000 delay-500">
                  <h3 className="text-base sm:text-lg mb-3 sm:mb-4">Trusted by Leading Brands</h3>
                  <div className="flex flex-wrap gap-3 sm:gap-4 opacity-60">
                    <span className="text-sm font-semibold">LENSKART</span>
                    <span className="text-sm font-semibold">MAMAEARTH</span>
                    <span className="text-sm font-semibold">BOAT</span>
                    <span className="text-sm font-semibold">SUGAR</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 md:pb-24 lg:pt-24">
        
        {/* Section Header */}
        <div className="mx-auto w-fit mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-neutral-300">
            <span className="inline-flex items-center justify-center rounded-full bg-purple-400/20 text-purple-300 px-2 py-0.5">
              New
            </span>
            <span className="font-medium">Complete growth toolkit</span>
            <Zap className="w-3.5 h-3.5 text-purple-400" />
          </div>
        </div>

        <div className="text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h2 className="mx-auto max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter font-medium">
            Powering the next wave of Indian commerce
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-neutral-300">
            LaunchPadia helps ambitious brands prototype, launch, and scale with AI-powered content and human-centered design.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8 items-center justify-center">
            <Link href="/onboarding">
              <Button className="inline-flex items-center gap-2 rounded-full bg-white text-neutral-900 px-6 py-3 text-sm font-semibold shadow-[0_1px_0_0_rgba(255,255,255,0.4)_inset,0_1px_2px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 transition-all">
                Start Free
              </Button>
            </Link>

            <div className="inline-block group relative">
              <Button variant="outline" className="inline-flex gap-2 hover:text-white transition-all hover:-translate-y-0.5 text-sm font-medium text-white/80 bg-white/5 border-white/10 rounded-full px-5 py-3 backdrop-blur-xl">
                <Play className="w-4 h-4 fill-current" />
                Watch demo
              </Button>
              <span className="pointer-events-none absolute -bottom-3 left-1/2 z-0 h-6 w-44 -translate-x-1/2 rounded-full opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100" style={{ background: 'radial-gradient(60% 100% at 50% 50%, rgba(147,51,234,.55), rgba(147,51,234,.28) 35%, transparent 70%)', filter: 'blur(10px) saturate(120%)' }}></span>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div 
          className="grid grid-cols-1 auto-rows-[200px] md:mt-16 md:grid-cols-6 md:gap-6 lg:grid-cols-12 lg:mt-32 overflow-hidden mt-16 gap-4"
          style={{
            maskImage: 'linear-gradient(180deg, transparent, black 0%, black 60%, transparent)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent, black 0%, black 60%, transparent)',
            height: '800px'
          }}
        >
          
          {/* Large Feature Card - AI Content */}
          <div 
            className="relative overflow-hidden rounded-3xl md:col-span-3 lg:col-span-6 md:row-span-2 border border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-1000"
            style={{ background: 'linear-gradient(225deg,rgba(255,255,255,0.0) 0%,rgba(255,255,255,0.05) 50%,rgba(255,255,255,0.0) 100%)' }}
          >
            <img 
              className="h-full w-full object-cover opacity-90" 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
              alt="Team collaboration"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent"></div>
            <div className="absolute left-4 top-4">
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-300 bg-white/5 border border-white/10 rounded-full px-2.5 py-1 backdrop-blur">
                AI Content Studio
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-lg font-semibold tracking-tight text-white/95 mb-1">Generate in 10+ Languages</h3>
              <p className="text-sm text-white/70">Create commerce-focused content in Hindi, Hinglish, Tamil, and more.</p>
            </div>
          </div>

          {/* Stat Card */}
          <div 
            className="rounded-3xl bg-white text-neutral-900 p-6 md:col-span-3 lg:col-span-3 border border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100"
            style={{ background: 'linear-gradient(225deg,rgba(255,255,255,0.95) 0%,rgba(255,255,255,1) 50%,rgba(255,255,255,0.95) 100%)' }}
          >
            <p className="text-4xl tracking-tighter font-medium">500+</p>
            <p className="mt-2 text-sm text-neutral-600 font-medium">Posts Generated Daily</p>
            <div className="mt-4 flex items-center gap-2 text-purple-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-medium">+89% this month</span>
            </div>
          </div>

          {/* Code/Config Card */}
          <article 
            className="overflow-hidden rounded-3xl md:col-span-3 lg:col-span-3 md:row-span-2 border border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200"
            style={{ background: 'linear-gradient(225deg,rgba(255,255,255,0.0) 0%,rgba(255,255,255,0.05) 50%,rgba(255,255,255,0.0) 100%)' }}
          >
            <div className="h-full p-6 relative flex flex-col">
              <div className="relative mx-auto h-full w-full flex items-center justify-center flex-1">
                <div className="scale-[0.75] w-full">
                  <div className="backdrop-blur-[2px] bg-white/[0.03] border border-white/10 rounded-2xl">
                    <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
                      <Code className="w-4 h-4 text-white/70" />
                      <span className="text-[11px] font-medium text-white/80">brand-config.ts</span>
                      <span className="ml-auto text-[10px] text-white/50">synced</span>
                    </div>
                    <pre className="text-[11px] leading-relaxed text-white/80 p-4 font-mono">{`export const brandConfig = {
  name: "Your Brand",
  languages: ["hi", "en", "ta"],
  tone: "friendly",
  channels: ["instagram", "whatsapp"],
  aiModel: "deepseek-chat"
}

launchpadia.init(brandConfig)`}</pre>
                  </div>
                </div>
              </div>
              <div className="relative pt-2">
                <h3 className="text-lg font-semibold tracking-tight text-white/95">Setup in 2 minutes</h3>
                <p className="mt-2 text-sm text-white/70">Onboard your brand and start generating instantly.</p>
              </div>
            </div>
          </article>

          {/* Performance Card */}
          <div 
            className="rounded-3xl p-6 md:col-span-3 lg:col-span-3 md:row-span-2 border border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300"
            style={{ background: 'linear-gradient(225deg,rgba(255,255,255,0.0) 0%,rgba(255,255,255,0.05) 50%,rgba(255,255,255,0.0) 100%)' }}
          >
            <h3 className="text-base font-semibold tracking-tight">Lead Conversion</h3>
            <p className="mt-1 text-sm text-neutral-300">Last 30 days</p>
            <div className="mt-4 rounded-xl bg-black/30 p-3 border border-white/10">
              <div className="relative w-full h-28 flex items-end gap-1">
                {[35, 55, 45, 65, 90, 50, 60, 75, 85, 95].map((height, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t opacity-70 hover:opacity-100 transition-opacity"
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-purple-400">
                <span className="h-2 w-2 rounded-full bg-purple-400"></span>
                <span className="text-sm font-semibold tracking-tight">97.8%</span>
              </div>
              <span className="text-xs text-neutral-300 font-medium">Response rate</span>
            </div>
          </div>

          {/* Global/Languages Card */}
          <div 
            className="relative overflow-hidden rounded-3xl md:col-span-3 lg:col-span-3 md:row-span-2 border border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-400"
            style={{ background: 'linear-gradient(225deg,rgba(255,255,255,0.0) 0%,rgba(255,255,255,0.05) 50%,rgba(255,255,255,0.0) 100%)' }}
          >
            <div className="p-6">
              <p className="text-3xl tracking-tighter font-medium">10+</p>
              <p className="mt-1 text-sm text-neutral-300">Indian languages supported</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Hindi', 'English', 'Hinglish', 'Tamil', 'Telugu', 'Marathi', 'Bengali'].map((lang) => (
                  <span 
                    key={lang}
                    className="text-[10px] sm:text-xs px-2 py-1 rounded-full bg-white/10 border border-white/20 text-zinc-300"
                  >
                    {lang}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2">
                <Globe className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-white/70">Localized for India</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tighter mb-4">Simple Pricing</h2>
            <p className="text-neutral-300 max-w-2xl mx-auto text-lg">Start for free, scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            
            {/* Free Tier */}
            <Card className="bg-white/5 border-white/10 hover:border-white/20 transition-all backdrop-blur-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-xl text-white">Starter</CardTitle>
                <CardDescription className="text-white/60">For new brands.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white tracking-tight">Free</span>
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
                  <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 hover:text-white rounded-full" data-testid="button-starter">Get Started</Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Pro Tier */}
            <Card className="relative bg-gradient-to-b from-neutral-900 to-black border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.15)] scale-105 z-10 rounded-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-lg">
                Most Popular
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-white">Pro</CardTitle>
                <CardDescription className="text-white/60">For growing brands.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white tracking-tight">$20</span><span className="text-neutral-400">/mo</span>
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
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-full" data-testid="button-pro">Get Started</Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Enterprise Tier */}
            <Card className="bg-white/5 border-white/10 hover:border-white/20 transition-all backdrop-blur-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-xl text-white">Enterprise</CardTitle>
                <CardDescription className="text-white/60">For agencies & teams.</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white tracking-tight">Custom</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Everything in Pro</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Unlimited Posts</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> White-label</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> Dedicated Support</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 hover:text-white rounded-full" data-testid="button-enterprise">Contact Sales</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tighter mb-6">
            Ready to grow your brand?
          </h2>
          <p className="text-lg text-neutral-300 mb-10 max-w-2xl mx-auto">
            Join 150+ Indian brands already using LaunchPadia to create content, capture leads, and scale their business.
          </p>
          <Link href="/onboarding">
            <Button 
              size="lg" 
              className="h-14 px-10 text-lg rounded-full bg-white text-neutral-900 hover:bg-zinc-200 font-semibold shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all hover:scale-105"
              data-testid="button-cta-final"
            >
              Start Growing Free <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-sm">
                L
              </div>
              <span>LaunchPadia</span>
            </div>
            <div className="flex items-center gap-8 text-sm text-neutral-400">
              <a href="#" className="hover:text-white transition-colors" data-testid="link-privacy">Privacy</a>
              <a href="#" className="hover:text-white transition-colors" data-testid="link-terms">Terms</a>
              <a href="#" className="hover:text-white transition-colors" data-testid="link-contact">Contact</a>
            </div>
            <p className="text-sm text-neutral-500">
              © 2024 LaunchPadia. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
