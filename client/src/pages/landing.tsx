import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, Sparkles, Globe, Users, Calendar, BarChart3, MessageSquare } from "lucide-react";
import { useState } from "react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const skillTags = [
    { icon: Sparkles, label: "AI Content" },
    { icon: Globe, label: "Multilingual" },
    { icon: Users, label: "Lead Capture" },
    { icon: Calendar, label: "Scheduler" },
    { icon: BarChart3, label: "Analytics" },
    { icon: MessageSquare, label: "Commerce" },
  ];

  const showcaseImages = [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=400&fit=crop&q=80",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop&q=80",
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=400&fit=crop&q=80",
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden selection:bg-purple-200">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              L
            </div>
            <span className="font-medium text-neutral-900">LaunchPadia</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            <a href="#features" className="hover:text-neutral-900 transition-colors" data-testid="link-features">Features</a>
            <a href="#pricing" className="hover:text-neutral-900 transition-colors" data-testid="link-pricing">Pricing</a>
            <a href="#about" className="hover:text-neutral-900 transition-colors" data-testid="link-about">About</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900" data-testid="button-login">Log in</Button>
            </Link>
            <Link href="/onboarding">
              <Button 
                className="bg-neutral-900 text-white hover:bg-neutral-800 rounded-full px-6 font-semibold shadow-lg hover:-translate-y-0.5 transition-all" 
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            </Link>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-neutral-900" data-testid="button-mobile-menu">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 bg-white/95 backdrop-blur-xl px-4 py-4 space-y-3" data-testid="mobile-menu">
            <a href="#features" className="block text-neutral-600 hover:text-neutral-900 py-2" data-testid="link-mobile-features">Features</a>
            <a href="#pricing" className="block text-neutral-600 hover:text-neutral-900 py-2" data-testid="link-mobile-pricing">Pricing</a>
            <a href="#about" className="block text-neutral-600 hover:text-neutral-900 py-2" data-testid="link-mobile-about">About</a>
            <Link href="/onboarding">
              <Button className="w-full bg-neutral-900 text-white rounded-full mt-2" data-testid="button-mobile-get-started">Get Started</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Content */}
          <div className="text-center max-w-5xl mx-auto">
            
            {/* Headline with Inline Images */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] font-medium tracking-tight text-neutral-900 mb-8">
              <span className="inline-flex items-center flex-wrap justify-center gap-2 sm:gap-4">
                Designing digital
                <span className="inline-block w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-2xl overflow-hidden shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] -rotate-3 hover:rotate-0 transition-transform duration-300">
                  <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=200&fit=crop&q=80" alt="Digital workspace" className="w-full h-full object-cover" />
                </span>
              </span>
              <br />
              <span className="inline-flex items-center flex-wrap justify-center gap-2 sm:gap-4">
                experiences that
                <span className="inline-block w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-2xl overflow-hidden shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] rotate-3 hover:rotate-0 transition-transform duration-300">
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop&q=80" alt="Team collaboration" className="w-full h-full object-cover" />
                </span>
                users
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                love
              </span>
            </h1>

            {/* Skill Tags */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {skillTags.map((tag, index) => (
                <div 
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-700 text-sm font-medium hover:bg-neutral-200 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                  data-testid={`tag-${tag.label.toLowerCase().replace(' ', '-')}`}
                >
                  <tag.icon className="w-4 h-4 text-purple-600" />
                  {tag.label}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link href="/onboarding">
                <button 
                  className="group relative inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold rounded-full text-neutral-800 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(-75deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05))',
                    boxShadow: 'inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05), inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5), 0 0.25em 0.125em -0.125em rgba(0, 0, 0, 0.2)',
                    backdropFilter: 'blur(4px)',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                  }}
                  data-testid="button-start-free"
                >
                  <span>Start Growing Free</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>

              <Link href="#about">
                <Button 
                  variant="outline" 
                  className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium text-neutral-700 border-neutral-300 bg-transparent hover:bg-neutral-100 hover:text-neutral-900 rounded-full transition-all duration-300"
                  data-testid="button-contact"
                >
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Showcase Image Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
              {showcaseImages.map((src, index) => (
                <div 
                  key={index}
                  className="aspect-square rounded-2xl overflow-hidden shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] hover:scale-105 transition-transform duration-300"
                  data-testid={`showcase-image-${index}`}
                >
                  <img 
                    src={src} 
                    alt={`Showcase ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Complete growth toolkit
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-neutral-900 mb-4">
              Powering Indian commerce
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto text-lg">
              LaunchPadia helps ambitious brands prototype, launch, and scale with AI-powered content in 10+ Indian languages.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">AI Content Generation</h3>
              <p className="text-neutral-600">Create commerce-focused content in Hindi, Hinglish, Tamil, Telugu, and more. Powered by advanced AI.</p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Smart Scheduler</h3>
              <p className="text-neutral-600">Plan and schedule posts across Instagram, WhatsApp, and more. Optimize posting times automatically.</p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Lead Capture</h3>
              <p className="text-neutral-600">Capture, triage, and manage leads with smart forms. Convert inquiries into customers efficiently.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-neutral-900 mb-4">Simple Pricing</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto text-lg">Start for free, scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            
            {/* Free Tier */}
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 hover:border-neutral-300 transition-all">
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">Free</h3>
              <p className="text-neutral-600 text-sm mb-6">Perfect for getting started</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-neutral-900">₹0</span>
                <span className="text-neutral-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-neutral-700">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs">✓</span>
                  1 brand profile
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs">✓</span>
                  50 AI generations/month
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs">✓</span>
                  Basic analytics
                </li>
              </ul>
              <Link href="/onboarding">
                <Button variant="outline" className="w-full rounded-full border-neutral-300" data-testid="button-free-tier">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="bg-neutral-900 text-white rounded-2xl p-8 shadow-2xl transform md:scale-105 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-purple-600 text-white text-xs font-medium rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <p className="text-neutral-400 text-sm mb-6">For growing businesses</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">₹999</span>
                <span className="text-neutral-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-neutral-300">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs">✓</span>
                  5 brand profiles
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs">✓</span>
                  Unlimited AI generations
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs">✓</span>
                  Advanced analytics
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs">✓</span>
                  Priority support
                </li>
              </ul>
              <Link href="/onboarding">
                <Button className="w-full bg-white text-neutral-900 hover:bg-neutral-100 rounded-full" data-testid="button-pro-tier">
                  Start Pro Trial
                </Button>
              </Link>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 hover:border-neutral-300 transition-all">
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">Enterprise</h3>
              <p className="text-neutral-600 text-sm mb-6">For agencies & teams</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-neutral-900">Custom</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-neutral-700">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs">✓</span>
                  Unlimited brand profiles
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs">✓</span>
                  Custom AI training
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xs">✓</span>
                  Dedicated support
                </li>
              </ul>
              <Button variant="outline" className="w-full rounded-full border-neutral-300" data-testid="button-enterprise-tier">
                Contact Sales
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-neutral-900 mb-6">
            Ready to grow your brand?
          </h2>
          <p className="text-neutral-600 text-lg mb-10 max-w-2xl mx-auto">
            Join 150+ Indian founders, SMBs, creators, and agencies who are scaling their business with LaunchPadia.
          </p>
          <Link href="/onboarding">
            <Button 
              size="lg" 
              className="bg-neutral-900 text-white hover:bg-neutral-800 rounded-full px-8 py-4 text-base font-semibold shadow-lg hover:-translate-y-0.5 transition-all"
              data-testid="button-cta-start"
            >
              Start Growing Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-neutral-100 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white">
                L
              </div>
              <span className="font-medium text-neutral-900">LaunchPadia</span>
            </div>
            <div className="flex gap-8 text-sm text-neutral-600">
              <a href="#features" className="hover:text-neutral-900 transition-colors">Features</a>
              <a href="#pricing" className="hover:text-neutral-900 transition-colors">Pricing</a>
              <a href="#about" className="hover:text-neutral-900 transition-colors">About</a>
            </div>
            <p className="text-sm text-neutral-500">© 2024 LaunchPadia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
