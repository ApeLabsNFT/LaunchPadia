import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, Sparkles, Home, Search, Users, Phone, Folder, Settings, HelpCircle, Play, MessageSquare, Send, Mic } from "lucide-react";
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
        className="relative z-10 bg-center bg-cover min-h-screen"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522745078452-5b62b553a3ea?q=80&w=1920&auto=format&fit=crop)'
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/60 to-neutral-950"></div>
        
        <div className="relative max-w-6xl mx-auto sm:px-6 lg:px-8 sm:pt-16 pt-0">
          <div className="flex flex-col text-center mx-auto space-y-6 items-center pt-[100px] px-4">
            
            {/* Badge */}
            <div className="mb-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                New: AI Recaps for threads
              </span>
            </div>

            {/* Headline */}
            <h1 className="sm:text-6xl md:text-7xl text-4xl font-light text-white tracking-tighter">
              Conversations that move work forward
            </h1>
            
            {/* Subheadline */}
            <p className="max-w-2xl sm:text-lg text-base text-zinc-300">
              Realtime messaging, channels, voice notes, and AI summaries—secure by default and lightning fast across devices.
            </p>

            {/* CTA Buttons */}
            <div className="flex gap-3 mt-6 mb-0 pb-[54px] items-center flex-col sm:flex-row">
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
                    Sign Up
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </span>
                </button>
              </Link>
              
              <a 
                href="#features"
                className="inline-flex items-center gap-2 hover:bg-white/5 text-sm font-medium text-zinc-200 border-white/10 border rounded-full py-2.5 px-5 backdrop-blur-lg transition-colors"
                data-testid="button-how-it-works"
              >
                <Play className="h-4 w-4" />
                See how it works
              </a>
            </div>
          </div>

          {/* App Preview / Dashboard */}
          <div className="relative sm:mt-16 mt-12 px-4">
            {/* Glow Effect */}
            <div className="absolute inset-0 -top-8 mx-auto h-56 max-w-5xl rounded-[28px] bg-gradient-to-r from-violet-500/30 via-fuchsia-500/20 to-indigo-500/30 blur-2xl"></div>

            <section className="relative ring-1 ring-white/10 supports-[backdrop-filter]:bg-white/5 overflow-hidden text-white bg-white/5 border-slate-50/10 border rounded-2xl backdrop-blur-xl max-w-5xl mx-auto">
              
              {/* Sidebar */}
              <nav className="hidden sm:flex flex-col absolute inset-y-0 left-0 w-14 z-10 pt-4 pr-2 pb-4 pl-2 backdrop-blur items-center justify-between" aria-label="Primary">
                <div className="flex flex-col gap-3 items-center">
                  <button type="button" className="h-10 w-10 ring-1 ring-white/20 flex bg-white/10 rounded-xl items-center justify-center" title="Home" aria-label="Home">
                    <Home className="w-5 h-5 text-white" />
                  </button>
                  <div className="h-px w-8 bg-white/10"></div>
                  <button type="button" className="h-10 w-10 rounded-xl text-slate-300 hover:bg-white/10 flex items-center justify-center" title="Search" aria-label="Search">
                    <Search className="w-5 h-5" />
                  </button>
                  <button type="button" className="h-10 w-10 rounded-xl text-slate-300 hover:bg-white/10 flex items-center justify-center" title="Contacts" aria-label="Contacts">
                    <Users className="w-5 h-5" />
                  </button>
                  <button type="button" className="h-10 w-10 rounded-xl text-slate-300 hover:bg-white/10 flex items-center justify-center" title="Calls" aria-label="Calls">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button type="button" className="h-10 w-10 rounded-xl text-slate-300 hover:bg-white/10 flex items-center justify-center" title="Files" aria-label="Files">
                    <Folder className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <button type="button" className="h-10 w-10 rounded-xl text-slate-300 hover:bg-white/10 flex items-center justify-center" title="Settings" aria-label="Settings">
                    <Settings className="w-5 h-5" />
                  </button>
                  <button type="button" className="h-10 w-10 rounded-xl text-slate-300 hover:bg-white/10 flex items-center justify-center" title="Help" aria-label="Help">
                    <HelpCircle className="w-5 h-5" />
                  </button>
                </div>
              </nav>

              {/* Main Dashboard Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 sm:pl-16">
                
                {/* Channel List */}
                <div className="border-r border-white/10 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-white/90">Channels</h3>
                    <button className="text-xs text-blue-400 hover:text-blue-300">+ New</button>
                  </div>
                  
                  <div className="space-y-2">
                    {[
                      { name: '#general', unread: 3, active: true },
                      { name: '#marketing', unread: 0, active: false },
                      { name: '#product-launch', unread: 12, active: false },
                      { name: '#support', unread: 0, active: false },
                    ].map((channel, i) => (
                      <div 
                        key={i}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                          channel.active ? 'bg-white/10' : 'hover:bg-white/5'
                        }`}
                      >
                        <span className="text-sm text-white/80">{channel.name}</span>
                        {channel.unread > 0 && (
                          <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">{channel.unread}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6">
                    <h3 className="text-sm font-medium text-white/90 mb-3">Direct Messages</h3>
                    <div className="space-y-2">
                      {[
                        { name: 'Sarah Chen', status: 'online' },
                        { name: 'Marcus Johnson', status: 'away' },
                        { name: 'Priya Sharma', status: 'online' },
                      ].map((dm, i) => (
                        <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 cursor-pointer">
                          <div className="relative">
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-xs font-medium">
                              {dm.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-neutral-900 ${
                              dm.status === 'online' ? 'bg-green-400' : 'bg-yellow-400'
                            }`}></div>
                          </div>
                          <span className="text-sm text-white/80">{dm.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Chat Area */}
                <div className="flex flex-col h-[400px]">
                  {/* Chat Header */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-white/70" />
                      <span className="font-medium">#general</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-white/50">24 members</span>
                    </div>
                  </div>
                  
                  {/* Messages */}
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {[
                      { user: 'Sarah Chen', time: '10:32 AM', message: 'Hey team! The new campaign is ready for review.' },
                      { user: 'Marcus Johnson', time: '10:35 AM', message: 'Looking great! I\'ll check the analytics dashboard.' },
                      { user: 'Priya Sharma', time: '10:38 AM', message: 'AI summary: Campaign metrics show 23% engagement increase. Ready for launch! 🚀' },
                    ].map((msg, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-medium">
                          {msg.user.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-white/90">{msg.user}</span>
                            <span className="text-xs text-white/40">{msg.time}</span>
                          </div>
                          <p className="text-sm text-white/70 mt-1">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Message Input */}
                  <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
                      <input 
                        type="text" 
                        placeholder="Type a message..." 
                        className="flex-1 bg-transparent text-sm text-white placeholder-white/40 outline-none"
                        readOnly
                      />
                      <button className="text-white/50 hover:text-white/80 transition-colors">
                        <Mic className="w-5 h-5" />
                      </button>
                      <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors">
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Complete growth toolkit
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4">
              Powering Indian commerce
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              LaunchPadia helps ambitious brands prototype, launch, and scale with AI-powered content in 10+ Indian languages.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">AI Content Generation</h3>
              <p className="text-zinc-400">Create commerce-focused content in Hindi, Hinglish, Tamil, Telugu, and more. Powered by advanced AI.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Smart Messaging</h3>
              <p className="text-zinc-400">Plan and schedule posts across Instagram, WhatsApp, and more. Optimize posting times automatically.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Lead Capture</h3>
              <p className="text-zinc-400">Capture, triage, and manage leads with smart forms. Convert inquiries into customers efficiently.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4">Simple Pricing</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Start for free, scale as you grow.</p>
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
                  <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">✓</span>
                  1 brand profile
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">✓</span>
                  50 AI generations/month
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">✓</span>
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
                  <span className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs">✓</span>
                  5 brand profiles
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs">✓</span>
                  Unlimited AI generations
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs">✓</span>
                  Advanced analytics
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs">✓</span>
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
              <h3 className="text-xl font-semibold text-white mb-2">Enterprise</h3>
              <p className="text-zinc-400 text-sm mb-6">For agencies & teams</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">Custom</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-zinc-300">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">✓</span>
                  Unlimited brand profiles
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">✓</span>
                  Custom AI training
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">✓</span>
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

      {/* CTA Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-purple-900/30 via-neutral-950 to-indigo-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-6">
            Ready to grow your brand?
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
            Join 150+ Indian founders, SMBs, creators, and agencies who are scaling their business with LaunchPadia.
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
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
            </div>
            <p className="text-sm text-zinc-500">© 2024 LaunchPadia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
