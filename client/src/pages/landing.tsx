import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Check, Sparkles, Zap, MessageSquare, Quote, Layout, Clock, Instagram, Users, TrendingUp, Image } from "lucide-react";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [isIndia, setIsIndia] = useState(true);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.34/dist/unicornStudio.umd.js";
    script.onload = () => {
      // @ts-ignore
      if (window.UnicornStudio) window.UnicornStudio.init();
    };
    document.body.appendChild(script);

    // Detect region for pricing
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        setIsIndia(data.country_code === 'IN');
      })
      .catch(() => {
        setIsIndia(true); // Default to India pricing
      });

    return () => { document.body.removeChild(script); }
  }, []);

  const proPrice = isIndia ? "₹999" : "$15";
  const proCurrency = isIndia ? "/month" : "/month";

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans selection:bg-purple-500/30">

      <div data-us-project="bmaMERjX2VZDtPrh4Zwx" className="fixed w-full h-full left-0 top-0 -z-10 opacity-40 pointer-events-none"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold text-xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold">L</div>
            LaunchPadia
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition-colors" data-testid="link-features">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors" data-testid="link-how-it-works">How it Works</a>
            <a href="#pricing" className="hover:text-white transition-colors" data-testid="link-pricing">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block" data-testid="link-login">Log in</Link>
            <Link href="/signup">
              <Button size="sm" className="rounded-full bg-white text-black hover:bg-gray-200 font-medium px-5" data-testid="button-start-free">Start Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 sm:p-8 animate-scaleIn animation-delay-200 bg-neutral-900/60 w-full max-w-7xl bg-cover border-white/10 border rounded-3xl mt-32 mx-auto pt-10 sm:pt-20 pb-20 px-6 sm:px-12 backdrop-blur-xl overflow-hidden">

        <div className="absolute inset-0 overflow-hidden -z-10 rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950 via-slate-900/80 to-neutral-950"></div>
          <div className="absolute -left-20 -top-24 bg-purple-500/20 w-[60%] h-[60%] blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute top-1/2 right-0 bg-indigo-500/10 w-[50%] h-[50%] blur-[100px] rounded-full pointer-events-none"></div>

          <div aria-hidden="true" className="pointer-events-none select-none absolute bottom-[-10%] left-[-5%] z-0 opacity-10">
            <span className="block leading-none font-bold text-[15vw] text-white">GROWTH</span>
          </div>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300 backdrop-blur-sm animate-fadeIn" style={{ animationDelay: '0.1s' }}>
              <Sparkles className="mr-2 h-3 w-3" /> AI Growth Workspace
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-light text-white tracking-tighter leading-[1.05] animate-fadeInLeft animation-delay-300" data-testid="text-hero-title">
              Grow faster than <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-normal">your competitors.</span>
            </h1>
            <p className="text-lg text-neutral-400 max-w-[48ch] leading-relaxed animate-fadeInRight animation-delay-400" data-testid="text-hero-subtitle">
              LaunchPadia is an AI growth workspace for D2C brands and creators. Generate content, track what competitors are posting, and convert leads on WhatsApp - all in one place.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 animate-fadeInUp animation-delay-500">
              <Link href="/signup">
                <button className="group relative inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black" data-testid="button-hero-start-free">
                  Start Free
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
              <a href="#how-it-works" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/30 backdrop-blur-sm" data-testid="button-hero-how-it-works">
                See How It Works
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-scaleIn animation-delay-600 hidden lg:block">
            <div className="relative rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop"
                alt="Dashboard Preview"
                className="rounded-xl w-full h-auto object-cover opacity-90"
              />
              <div className="absolute -bottom-6 -left-6 rounded-xl border border-white/10 bg-black/80 p-4 shadow-xl backdrop-blur-md flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Content Generated</div>
                  <div className="text-sm font-bold text-white">124 Posts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO IS THIS FOR */}
      <section className="max-w-7xl mx-auto px-6 mt-20 sm:mt-32">
        <div className="ring-1 ring-white/10 overflow-hidden bg-white/5 rounded-3xl backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row items-end justify-between p-8 border-b border-white/10 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-white" data-testid="text-who-title">D2C Brands & Creators</h2>
              <p className="text-neutral-400 mt-2 max-w-md">If you sell products, build an audience, or run a brand - you belong here.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="p-8 hover:bg-white/[0.02] transition-colors">
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Small & Growing D2C Brands</h3>
              <p className="text-sm text-neutral-400">Solo founders matching competitor posts without hiring a team.</p>
            </div>
            <div className="p-8 hover:bg-white/[0.02] transition-colors">
              <div className="w-12 h-12 bg-pink-500/10 rounded-lg flex items-center justify-center mb-4">
                <Instagram className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Instagram & WhatsApp-first</h3>
              <p className="text-sm text-neutral-400">Businesses that live on social and messaging platforms.</p>
            </div>
            <div className="p-8 hover:bg-white/[0.02] transition-colors">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Creators with Products</h3>
              <p className="text-sm text-neutral-400">Creators running their own product brands and merch.</p>
            </div>
            <div className="p-8 hover:bg-white/[0.02] transition-colors">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Founders Doing Marketing</h3>
              <p className="text-sm text-neutral-400">Founders handling their own marketing themselves.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-tight" data-testid="text-problem-title">Stop guessing what to post.<br/>Stop missing leads.</h2>
          <p className="text-lg text-neutral-400 leading-relaxed max-w-2xl mx-auto">
            Brands post randomly without knowing what works. Competitors get engagement while you struggle. WhatsApp & DMs go unanswered. Content creation feels expensive & slow.
          </p>
          <p className="text-xl text-purple-400 font-medium pt-4">LaunchPadia fixes this.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mt-16">
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-red-500/20 transition-colors">
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center text-red-500 mb-6 font-bold text-xl">!</div>
            <h3 className="text-lg font-semibold text-white mb-3">Random Posting</h3>
            <p className="text-neutral-400 text-sm">No strategy, no consistency, no results.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-orange-500/20 transition-colors">
            <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center text-orange-500 mb-6">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-3">Missed Leads</h3>
            <p className="text-neutral-400 text-sm">DMs sitting unread, losing sales to competitors.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-yellow-500/20 transition-colors">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center text-yellow-500 mb-6">
              <Layout className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-3">Creative Block</h3>
            <p className="text-neutral-400 text-sm">"What should I post today?" every single day.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-purple-500/20 transition-colors">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500 mb-6">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-3">Competitors Win</h3>
            <p className="text-neutral-400 text-sm">They get engagement while you're still figuring it out.</p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-20 relative overflow-hidden bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Features</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white" data-testid="text-features-title">What LaunchPadia Does</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-6">
          {/* Live Features */}
          <FeatureCard 
            icon={<Sparkles className="w-6 h-6 text-purple-400" />}
            title="AI Content Generation"
            description="Generate posts, captions & ideas using your brand voice."
            status="live"
          />
          <FeatureCard 
            icon={<TrendingUp className="w-6 h-6 text-blue-400" />}
            title="Competitor Insights"
            description="See what similar brands are posting and what's getting engagement."
            status="live"
          />
          <FeatureCard 
            icon={<MessageSquare className="w-6 h-6 text-green-400" />}
            title="WhatsApp Lead Replies"
            description="Reply faster using AI-suggested responses."
            status="live"
          />
          
          {/* Coming Soon Features */}
          <FeatureCard 
            icon={<Image className="w-6 h-6 text-pink-400" />}
            title="Post Image Generation"
            description="AI-generated visuals for your social posts."
            status="coming-soon"
          />
          <FeatureCard 
            icon={<Layout className="w-6 h-6 text-orange-400" />}
            title="Image Separation for Reels"
            description="Automatically resize and format for different platforms."
            status="coming-soon"
          />
          <FeatureCard 
            icon={<Instagram className="w-6 h-6 text-pink-400" />}
            title="Auto-posting to Instagram"
            description="Schedule and auto-post directly to Instagram & WhatsApp."
            status="coming-soon"
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white" data-testid="text-how-it-works-title">How It Works</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <StepCard number="01" title="Tell us about your brand" desc="Share your products, audience, and brand voice." />
            <StepCard number="02" title="See competitor posts" desc="Discover what's performing well in your industry." />
            <StepCard number="03" title="Generate content using AI" desc="Create posts and captions in your brand's tone." />
            <StepCard number="04" title="Convert leads & grow" desc="Reply to inquiries and track your growth." />
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white" data-testid="text-pricing-title">Simple, Transparent Pricing</h2>
            <p className="text-neutral-400 mt-4">No confusion. One Pro plan. Clear value.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="bg-neutral-900/50 border border-white/10 p-8 rounded-2xl">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-white">Free</h3>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-white">₹0</span>
                  <span className="text-neutral-400 ml-2">/ $0</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  30 AI generations / month
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  Content generation
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  Basic insights
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  1 brand profile
                </li>
              </ul>
              <Link href="/signup">
                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 rounded-full h-12" data-testid="button-pricing-free">
                  Get Started Free
                </Button>
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="relative bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-500/30 p-8 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.1)]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                Recommended
              </div>
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-white flex items-center gap-2">
                  Pro <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                </h3>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-white">{proPrice}</span>
                  <span className="text-neutral-400 ml-2">{proCurrency}</span>
                </div>
                {!isIndia && <p className="text-xs text-neutral-500 mt-1">₹999/month for India</p>}
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  90 AI generations / month
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  Competitor insights
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  WhatsApp lead replies
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  5 brand profiles
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  Priority access to new features
                </li>
              </ul>
              <Link href="/signup">
                <Button className="w-full bg-white text-black hover:bg-gray-200 rounded-full h-12 font-semibold" data-testid="button-pricing-pro">
                  Upgrade to Pro
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6">
        <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-purple-900/50 to-indigo-900/50 border border-purple-500/30 p-12 text-center">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight" data-testid="text-cta-title">Ready to grow faster?</h2>
            <p className="text-lg text-purple-200 max-w-xl mx-auto">Join D2C brands and creators growing with LaunchPadia today.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/signup">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 rounded-full px-8 h-12 text-base" data-testid="button-cta-get-started">Start Free</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-12 bg-black">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-sm">
          <div className="col-span-1 space-y-4">
            <div className="flex items-center gap-2 font-bold text-white text-lg">
              <div className="w-6 h-6 rounded bg-purple-600 flex items-center justify-center text-xs">L</div>
              LaunchPadia
            </div>
            <p className="text-neutral-500">AI Growth OS for D2C brands and creators.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-neutral-500">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="#how-it-works" className="hover:text-white">How it Works</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-neutral-500">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-neutral-500">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, status }: { icon: React.ReactNode, title: string, description: string, status: 'live' | 'coming-soon' }) {
  return (
    <div className={`p-6 rounded-2xl border transition-colors ${status === 'coming-soon' ? 'bg-neutral-900/30 border-white/5 opacity-80' : 'bg-neutral-900/50 border-white/10 hover:border-purple-500/30'}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        {status === 'coming-soon' && (
          <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium text-yellow-400 bg-yellow-500/10 border border-yellow-500/20">
            <Clock className="w-3 h-3" />
            Coming Soon
          </span>
        )}
        {status === 'live' && (
          <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium text-green-400 bg-green-500/10 border border-green-500/20">
            <Check className="w-3 h-3" />
            Live
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-neutral-400">{description}</p>
    </div>
  )
}

function StepCard({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 font-bold text-4xl text-white group-hover:scale-110 transition-transform">{number}</div>
      <h3 className="text-xl font-semibold text-white mb-2 relative z-10">{title}</h3>
      <p className="text-sm text-neutral-400 relative z-10">{desc}</p>
    </div>
  )
}
