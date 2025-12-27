import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Check, Sparkles, Zap, MessageSquare, Quote, Layout, Clock, Instagram, Users, TrendingUp, Image, X, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [isIndia, setIsIndia] = useState(true);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js";
    script.onload = () => {
      // @ts-ignore
      if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
        // @ts-ignore
        window.UnicornStudio.init();
        // @ts-ignore
        window.UnicornStudio.isInitialized = true;
      }
    };
    document.head.appendChild(script);

    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        setIsIndia(data.country_code === 'IN');
      })
      .catch(() => {
        setIsIndia(true);
      });

    return () => {};
  }, []);

  const proPrice = isIndia ? "₹999" : "$15";
  const proCurrency = isIndia ? "/month" : "/month";

  return (
    <div className="min-h-screen text-white overflow-x-hidden font-sans selection:bg-purple-500/30">

      <div data-us-project="p7Ff6pfTrb5Gs59C7nLC" className="fixed w-full h-full left-0 top-0 -z-10 opacity-40 pointer-events-none"></div>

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
            <a href="#faq" className="hover:text-white transition-colors" data-testid="link-faq">FAQ</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block" data-testid="link-login">Sign In</Link>
            <Link href="/signup">
              <Button size="sm" className="rounded-full bg-white text-black hover:bg-gray-200 font-medium px-5" data-testid="button-start-trial">Start Trial</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 mx-4 sm:mx-6 lg:mx-auto sm:p-8 bg-neutral-900/60 w-auto max-w-7xl bg-cover border-white/10 border rounded-3xl mt-24 pt-8 sm:pt-16 pb-12 sm:pb-20 px-6 sm:px-12 backdrop-blur-xl overflow-hidden">

        <div className="absolute inset-0 overflow-hidden -z-10 rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950 via-slate-900/80 to-neutral-950"></div>
          <div className="absolute -left-20 -top-24 bg-purple-500/20 w-[60%] h-[60%] blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute top-1/2 right-0 bg-indigo-500/10 w-[50%] h-[50%] blur-[100px] rounded-full pointer-events-none"></div>

          <div aria-hidden="true" className="pointer-events-none select-none absolute bottom-[-10%] left-[-5%] z-0 opacity-10">
            <span className="block leading-none font-bold text-[15vw] text-white">GROWTH</span>
          </div>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300 backdrop-blur-sm">
              <span className="text-yellow-400 mr-2">★★★★★</span> AI decision engine for Social-first D2C founders
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold text-white tracking-tight leading-[1.1]" data-testid="text-hero-title">
              Know what to post <br />
              <span className="italic font-serif">before you post.</span>
            </h1>
            <p className="text-base sm:text-lg text-neutral-400 max-w-[45ch] leading-relaxed" data-testid="text-hero-subtitle">
              LaunchPadia shows you what's already working for D2C brands in your niche, then turns those insights into ready-to-post content in your brand voice.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/signup">
                <button className="group relative inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black" data-testid="button-hero-start-trial">
                  Start Trial
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
              <a href="#features" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/30 backdrop-blur-sm" data-testid="button-hero-see-examples">
                See real examples
              </a>
            </div>

            <p className="text-xs text-neutral-500 pt-2">
              Post consistently. Convert attention into sales. No credit card required.
            </p>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop"
                alt="LaunchPadia Dashboard Preview for Indian D2C brands"
                className="rounded-xl w-full h-auto object-cover opacity-90"
                width="600"
                height="400"
              />
              <div className="absolute -bottom-6 -left-6 rounded-xl border border-white/10 bg-black/80 p-4 shadow-xl backdrop-blur-md flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Weekly Direction</div>
                  <div className="text-sm font-bold text-white">7 Posts Ready</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE LAUNCHPADIA */}
      <section className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Why LaunchPadia</span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight" data-testid="text-why-choose-title">
            Most tools help you write.<br />
            <span className="text-purple-400">LaunchPadia helps you decide.</span>
          </h2>
          <p className="text-lg text-neutral-400 leading-relaxed max-w-2xl mx-auto">
            Instead of staring at a blank screen, see proven patterns from brands like yours. 
            Know what's working, why it's working, and get ready-to-post content in seconds.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-16">
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-purple-500/30 transition-colors">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-400 mb-6">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">See What Works</h3>
            <p className="text-neutral-400 text-sm">Real-time competitor insights from Indian D2C brands. Stop guessing, start knowing.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-blue-500/30 transition-colors">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Ready-to-Post Drafts</h3>
            <p className="text-neutral-400 text-sm">AI creates posts in your brand voice. Instagram captions, WhatsApp messages, stories - all done.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-green-500/30 transition-colors">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center text-green-400 mb-6">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Weekly Direction</h3>
            <p className="text-neutral-400 text-sm">Get a clear content plan every week. No more decision fatigue or blank screen anxiety.</p>
          </div>
        </div>
      </section>

      {/* WHO IS THIS FOR */}
      <section className="mx-4 sm:mx-6 lg:mx-auto max-w-7xl px-0 mt-8 sm:mt-16">
        <div className="ring-1 ring-white/10 overflow-hidden bg-white/5 rounded-3xl backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row items-end justify-between p-8 border-b border-white/10 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-white" data-testid="text-who-title">Who is this for?</h2>
              <p className="text-neutral-400 mt-2 max-w-md">Built for Indian D2C founders and creators who sell on Instagram and WhatsApp.</p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium tracking-tight text-white bg-white/10 border border-white/5">
                <Zap className="w-3.5 h-3.5 text-yellow-400" />
                <span>Built for Speed</span>
              </span>
            </div>
          </div>

          {/* For You */}
          <div className="p-8 border-b border-white/10 hover:bg-white/[0.02] transition-colors">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-1">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
              </div>
              <div className="md:col-span-8">
                <h3 className="text-xl font-semibold text-white mb-4">This is FOR you if...</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-green-400 shrink-0" />
                    <span>You run a D2C brand selling skincare, fashion, food, or handmade products in India</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-green-400 shrink-0" />
                    <span>You use Instagram and WhatsApp as your primary sales channels</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-green-400 shrink-0" />
                    <span>You want content in Hinglish or regional Indian languages that connects with your audience</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-green-400 shrink-0" />
                    <span>You're tired of guessing what to post and want data-driven content decisions</span>
                  </li>
                </ul>
              </div>
              <div className="md:col-span-3 md:text-right hidden md:block">
                <h3 className="text-xl tracking-tight font-semibold text-green-400">Perfect Fit</h3>
                <p className="text-sm text-neutral-500 mt-1">D2C Founders & Creators</p>
              </div>
            </div>
          </div>

          {/* Not For You */}
          <div className="p-8 hover:bg-white/[0.02] transition-colors">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-1">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                  <X className="w-5 h-5 text-red-400" />
                </div>
              </div>
              <div className="md:col-span-8">
                <h3 className="text-xl font-semibold text-white mb-4">This is NOT for you if...</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <X className="w-5 h-5 mt-0.5 text-red-400 shrink-0" />
                    <span>You're a large enterprise with a dedicated content team and agency</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <X className="w-5 h-5 mt-0.5 text-red-400 shrink-0" />
                    <span>You sell B2B services or professional consulting (not product-based)</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <X className="w-5 h-5 mt-0.5 text-red-400 shrink-0" />
                    <span>You want a generic AI writing tool without industry-specific insights</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <X className="w-5 h-5 mt-0.5 text-red-400 shrink-0" />
                    <span>You don't sell on social media platforms</span>
                  </li>
                </ul>
              </div>
              <div className="md:col-span-3 md:text-right hidden md:block">
                <h3 className="text-xl tracking-tight font-semibold text-red-400">Not a Fit</h3>
                <p className="text-sm text-neutral-500 mt-1">Enterprise & B2B</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-tight" data-testid="text-problem-title">Stop Guessing. Start Winning.</h2>
          <p className="text-lg text-neutral-400 leading-relaxed">
            Bad content wastes time. Uncertain content kills momentum.<br />
            Here's what's really holding you back:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-16">
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-red-500/20 transition-colors">
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center text-red-500 mb-6 font-bold text-xl">!</div>
            <h3 className="text-xl font-semibold text-white mb-3">Decision Fatigue</h3>
            <p className="text-neutral-400 text-sm">You stare at a blank screen every day, wondering "What should I post today?" while competitors steal your customers.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-orange-500/20 transition-colors">
            <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center text-orange-500 mb-6">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Copying Competitors</h3>
            <p className="text-neutral-400 text-sm">You see what others post and try to copy it, but it never feels authentic or gets the same engagement.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-yellow-500/20 transition-colors">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center text-yellow-500 mb-6">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Wasted Posts</h3>
            <p className="text-neutral-400 text-sm">Hours spent creating content that gets 12 likes. Meanwhile, your product sits unsold and customers go elsewhere.</p>
          </div>
        </div>
      </section>

      {/* CHATGPT COMPARISON */}
      <section className="py-20 px-6 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Not Just Another AI</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white" data-testid="text-comparison-title">LaunchPadia vs ChatGPT</h2>
            <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">ChatGPT is a general AI that can write anything. LaunchPadia is a focused decision system for D2C content that converts.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* ChatGPT */}
            <div className="bg-neutral-900/30 border border-white/10 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-neutral-700 flex items-center justify-center text-white font-bold text-sm">GPT</div>
                <h3 className="text-xl font-semibold text-white">ChatGPT</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-neutral-400">
                  <X className="w-5 h-5 mt-0.5 text-neutral-500 shrink-0" />
                  <span>Generic AI - writes about anything for anyone</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-400">
                  <X className="w-5 h-5 mt-0.5 text-neutral-500 shrink-0" />
                  <span>You need to prompt it correctly every time</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-400">
                  <X className="w-5 h-5 mt-0.5 text-neutral-500 shrink-0" />
                  <span>No competitor insights or trend analysis</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-400">
                  <X className="w-5 h-5 mt-0.5 text-neutral-500 shrink-0" />
                  <span>Doesn't understand Indian D2C context</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-400">
                  <X className="w-5 h-5 mt-0.5 text-neutral-500 shrink-0" />
                  <span>Copy-paste workflow, no content planning</span>
                </li>
              </ul>
            </div>

            {/* LaunchPadia */}
            <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-500/30 p-8 rounded-2xl relative">
              <div className="absolute -top-3 right-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                Built for D2C
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold">L</div>
                <h3 className="text-xl font-semibold text-white">LaunchPadia</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-neutral-200">
                  <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                  <span>Purpose-built for Indian D2C brands</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-200">
                  <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                  <span>Knows your brand voice, products, and audience</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-200">
                  <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                  <span>Shows what competitors are doing and what works</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-200">
                  <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                  <span>Generates in 18 Indian languages including Hinglish</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-200">
                  <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                  <span>Full workflow: ideas → content → calendar → leads</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-center text-neutral-400 mt-8 text-sm">
            ChatGPT is a general AI that can help with anything. <span className="text-purple-400">LaunchPadia is a focused decision system built specifically for social-first D2C founders who want to convert attention into sales.</span>
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-20 relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Outcomes, Not Features</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white" data-testid="text-features-title">Consistency Without Mental Effort</h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">Everything you need to go from "what do I post?" to "my content is ready for the week."</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-6">
          <FeatureCard 
            icon={<Sparkles className="w-6 h-6 text-purple-400" />}
            title="AI Content in Your Voice"
            description="Generate posts, captions & ideas using your brand voice in 18 Indian languages including Hinglish."
            status="live"
          />
          <FeatureCard 
            icon={<TrendingUp className="w-6 h-6 text-blue-400" />}
            title="Competitor Trend Insights"
            description="See what similar Indian D2C brands are posting and what's getting real engagement."
            status="live"
          />
          <FeatureCard 
            icon={<MessageSquare className="w-6 h-6 text-green-400" />}
            title="WhatsApp Lead Replies"
            description="Manage WhatsApp & DM inquiries with AI-suggested responses that close sales."
            status="live"
          />
          <FeatureCard 
            icon={<Image className="w-6 h-6 text-pink-400" />}
            title="Post Image Generation"
            description="AI-generated visuals for your social posts that match your brand."
            status="coming-soon"
          />
          <FeatureCard 
            icon={<Layout className="w-6 h-6 text-orange-400" />}
            title="Multi-Platform Resize"
            description="Automatically resize and format for Instagram, Stories, and Reels."
            status="coming-soon"
          />
          <FeatureCard 
            icon={<Instagram className="w-6 h-6 text-pink-400" />}
            title="Auto-posting"
            description="Schedule and auto-post directly to Instagram & WhatsApp."
            status="coming-soon"
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Process</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white" data-testid="text-how-it-works-title">From Insight to Impact in 4 Steps</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <StepCard number="01" title="Onboard Your Brand" desc="Tell us about your products, audience, and voice. Takes 5 minutes." />
            <StepCard number="02" title="Discover What Works" desc="See trending content from brands in your niche and industry." />
            <StepCard number="03" title="Generate & Plan" desc="AI creates ready-to-post content. Schedule for the week ahead." />
            <StepCard number="04" title="Convert & Grow" desc="Reply to leads, track engagement, and watch your sales grow." />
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
                <h3 className="text-2xl font-semibold text-white">Free Trial</h3>
                <p className="text-neutral-500 text-sm mt-1">7 days to explore</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">₹0</span>
                  <span className="text-neutral-400 ml-2">/ forever</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  30 AI generations / month
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  Content in 18 Indian languages
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  Basic competitor insights
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  1 brand profile
                </li>
              </ul>
              <Link href="/signup">
                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 rounded-full h-12" data-testid="button-pricing-start-trial">
                  Start Trial
                </Button>
              </Link>
              <p className="text-xs text-neutral-500 text-center mt-3">No credit card required</p>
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
                <p className="text-neutral-500 text-sm mt-1">For serious founders</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">{proPrice}</span>
                  <span className="text-neutral-400 ml-2">{proCurrency}</span>
                </div>
                {!isIndia && <p className="text-xs text-neutral-500 mt-1">₹999/month for India</p>}
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  240 AI generations / month
                </li>
                <li className="flex items-center gap-3 text-neutral-300">
                  <Check className="w-5 h-5 text-purple-400" />
                  Full competitor insights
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
                <Button className="w-full bg-white text-black hover:bg-gray-200 rounded-full h-12 font-semibold" data-testid="button-pricing-go-pro">
                  Go Pro
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Real Results</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white">What Indian D2C Founders Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-6">
          <div className="space-y-6">
            <TestimonialCard 
              quote="Saved me ~6 hours/week on content creation. Now I post 5x/week consistently." 
              author="P.S." 
              role="Skincare D2C" 
              metric="6 hrs saved/week"
            />
            <TestimonialCard 
              quote="The Hinglish content connects so much better with my audience. Engagement doubled." 
              author="R.M." 
              role="Fitness Coach" 
              metric="2x engagement"
            />
            <TestimonialCard 
              quote="WhatsApp reply templates helped me respond to 50+ leads daily without burnout." 
              author="S.K." 
              role="Home Decor" 
              metric="50+ leads/day"
            />
          </div>
          <div className="space-y-6">
            <TestimonialCard 
              quote="I can now see what my competitors are doing and create better content." 
              author="A.R." 
              role="D2C Snacks" 
              metric="Competitor insights"
            />
            <TestimonialCard 
              quote="Finally posting regularly. My followers went from 2K to 8K in 3 months." 
              author="M.P." 
              role="Skincare Founder" 
              metric="4x followers"
            />
            <TestimonialCard 
              quote="No more agency fees. I handle all my content myself now." 
              author="V.S." 
              role="Apparel Brand" 
              metric="₹0 agency cost"
            />
          </div>
          <div className="space-y-6">
            <TestimonialCard 
              quote="The AI understands the Indian market context. My sales increased 40%." 
              author="A.G." 
              role="Organic Food" 
              metric="40% more sales"
            />
            <TestimonialCard 
              quote="Generate a month's content in under 30 minutes. Game changer." 
              author="K.B." 
              role="Footwear" 
              metric="30 min/month"
            />
            <TestimonialCard 
              quote="Best investment for my brand growth. ROI was clear in the first week." 
              author="R.J." 
              role="Handmade Gifts" 
              metric="Week 1 ROI"
            />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 px-6 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">FAQ</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white" data-testid="text-faq-title">Frequently Asked Questions</h2>
            <p className="text-neutral-400 mt-4">Common questions from Indian D2C founders</p>
          </div>

          <div className="space-y-4">
            <FAQItem 
              question="Is LaunchPadia specifically for Indian D2C brands?"
              answer="Yes! LaunchPadia is built specifically for Indian D2C founders, creators, and small businesses. We understand the Indian market context, support 18 Indian languages including Hinglish, and our competitor insights focus on what's working for brands selling on Instagram and WhatsApp in India."
            />
            <FAQItem 
              question="Does it support WhatsApp-first selling?"
              answer="Absolutely. LaunchPadia helps you create WhatsApp broadcast messages, catalog descriptions, and reply templates. Our Lead Inbox feature helps you manage WhatsApp inquiries with AI-suggested responses that help close sales faster."
            />
            <FAQItem 
              question="Which Indian languages are supported?"
              answer="We support 18 Indian languages: English, Hindi, Hinglish (code-mixed), Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu, Bhojpuri, Rajasthani, Maithili, and Konkani. Content is generated natively in your chosen language."
            />
            <FAQItem 
              question="How is LaunchPadia different from ChatGPT?"
              answer="ChatGPT is a general AI that can write about anything. LaunchPadia is a focused decision system built for D2C content. We show you what competitors are doing, what's trending in your niche, and generate content in your brand voice - all in one workflow. You don't need to prompt it correctly every time; it already knows your brand."
            />
            <FAQItem 
              question="What results can I expect in the first week?"
              answer="In your first week, you'll: (1) Set up your brand profile in 5 minutes, (2) See what competitors are posting and what's working, (3) Generate 10-15 ready-to-post pieces of content, (4) Have a clear content plan for the week. Most founders save 4-6 hours in the first week alone."
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6">
        <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-purple-900/50 to-indigo-900/50 border border-purple-500/30 p-12 text-center">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight" data-testid="text-cta-title">Ready to know what to post?</h2>
            <p className="text-lg text-purple-200 max-w-xl mx-auto">Join hundreds of Indian D2C founders growing their brands with LaunchPadia.</p>
            <div className="pt-4 flex flex-wrap gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 rounded-full px-8 h-12 text-base" data-testid="button-cta-start-trial">
                  Start Trial <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="#pricing">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 h-12 text-base" data-testid="button-cta-go-pro">
                  Go Pro
                </Button>
              </a>
            </div>
            <p className="text-xs text-purple-300/70">No credit card required for trial</p>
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
            <p className="text-neutral-500">AI decision engine for Indian D2C founders. Know what to post before you post.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-neutral-500">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="#how-it-works" className="hover:text-white">How it Works</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-neutral-500">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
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
        <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-white/5 text-center text-xs text-neutral-600">
          © 2025 LaunchPadia. Made with ❤️ in India for Indian D2C founders.
        </div>
      </footer>
    </div>
  );
}

function TestimonialCard({ quote, author, role, metric }: { quote: string, author: string, role: string, metric?: string }) {
  return (
    <div className="rounded-2xl border p-6 border-white/10 bg-neutral-900/40 backdrop-blur-sm">
      {metric && (
        <div className="inline-flex items-center rounded-full px-2 py-1 text-[10px] font-medium text-purple-400 bg-purple-500/10 border border-purple-500/20 mb-3">
          {metric}
        </div>
      )}
      <blockquote className="text-base text-neutral-200 mb-4">
        <span className="flex gap-2">
          <Quote className="w-4 h-4 text-purple-500/50 shrink-0" />
          "{quote}"
        </span>
      </blockquote>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
          {author.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-medium text-white">{author}</div>
          <div className="text-xs text-neutral-500">{role}</div>
        </div>
      </div>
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

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <details 
      className="group rounded-xl border border-white/10 bg-neutral-900/40 overflow-hidden"
      open={isOpen}
      onToggle={(e) => setIsOpen((e.target as HTMLDetailsElement).open)}
    >
      <summary className="flex cursor-pointer items-center justify-between p-6 text-white font-medium hover:bg-white/5 transition-colors list-none">
        <span>{question}</span>
        <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </summary>
      <div className="px-6 pb-6 text-neutral-400 text-sm leading-relaxed">
        {answer}
      </div>
    </details>
  )
}
