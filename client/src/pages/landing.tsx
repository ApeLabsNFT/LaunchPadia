import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Check, Sparkles, Zap, MessageSquare, Quote, Layout, Clock, Instagram, Users, TrendingUp, Image } from "lucide-react";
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
              <Sparkles className="mr-2 h-3 w-3" /> AI Insights & Content for D2C
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold text-white tracking-tight leading-[1.1]" data-testid="text-hero-title">
              Grow your D2C brand faster
            </h1>
            <p className="text-base sm:text-lg text-neutral-400 max-w-[40ch] leading-relaxed" data-testid="text-hero-subtitle">
              See what competitors are posting.<br />
              Generate content that actually converts.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/signup">
                <button className="group relative inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black" data-testid="button-hero-start-free">
                  Start Free
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
              <a href="#how-it-works" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/30 backdrop-blur-sm" data-testid="button-hero-how-it-works">
                How it Works
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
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
      <section className="mx-4 sm:mx-6 lg:mx-auto max-w-7xl px-0 mt-20 sm:mt-32">
        <div className="ring-1 ring-white/10 overflow-hidden bg-white/5 rounded-3xl backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row items-end justify-between p-8 border-b border-white/10 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-white" data-testid="text-who-title">Who is this for?</h2>
              <p className="text-neutral-400 mt-2 max-w-md">Built for modern business owners and creators who sell online.</p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium tracking-tight text-white bg-white/10 border border-white/5">
                <Zap className="w-3.5 h-3.5 text-yellow-400" />
                <span>Built for Speed</span>
              </span>
            </div>
          </div>

          {/* Row 1: Business Owners */}
          <div className="p-8 border-b border-white/10 hover:bg-white/[0.02] transition-colors">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-1">
                <div className="text-3xl font-medium tracking-tight text-white/30 tabular-nums">01</div>
              </div>
              <div className="md:col-span-8">
                <h3 className="text-xl font-semibold text-white mb-4 md:hidden">Business Owners</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                    <span>Founders running product-based businesses who want consistent, high-performing content without hiring an agency.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                    <span>Brands that need to understand what competitors are posting and replicate what actually works.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                    <span>Owners who want local, Hinglish or regional content that connects better with their audience.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-purple-400 shrink-0" />
                    <span>Businesses that rely on Instagram and WhatsApp to drive sales and inquiries.</span>
                  </li>
                </ul>
                <p className="mt-6 text-sm text-purple-300">
                  <span className="font-medium">Use LaunchPadia to</span> See competitor trends, generate content faster, and convert attention into sales.
                </p>
              </div>
              <div className="md:col-span-3 md:text-right hidden md:block">
                <h3 className="text-xl tracking-tight font-semibold text-white">Business Owners</h3>
                <p className="text-sm text-neutral-500 mt-1">Speed & Autonomy</p>
              </div>
            </div>
          </div>

          {/* Row 2: Creators Building Their Own Brands */}
          <div className="p-8 hover:bg-white/[0.02] transition-colors">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-1">
                <div className="text-3xl font-medium tracking-tight text-white/30 tabular-nums">02</div>
              </div>
              <div className="md:col-span-8">
                <h3 className="text-xl font-semibold text-white mb-4 md:hidden">Creators Building Their Own Brands</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-blue-400 shrink-0" />
                    <span>Creators selling products, services, or digital offerings under their own brand.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-blue-400 shrink-0" />
                    <span>Creators who want their content to look professional, on-brand, and consistent.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-blue-400 shrink-0" />
                    <span>Solo operators who manage everything themselves and need speed over complexity.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check className="w-5 h-5 mt-0.5 text-blue-400 shrink-0" />
                    <span>Creators who want ideas based on what's already performing in their niche.</span>
                  </li>
                </ul>
                <p className="mt-6 text-sm text-blue-300">
                  <span className="font-medium">Use LaunchPadia to</span> Turn content into a system, not a daily struggle.
                </p>
              </div>
              <div className="md:col-span-3 md:text-right hidden md:block">
                <h3 className="text-xl tracking-tight font-semibold text-white">Creators</h3>
                <p className="text-sm text-neutral-500 mt-1">Scale & Consistency</p>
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
            Running a D2C brand is hard. You're juggling inventory, logistics, and customers.<br />
            Social media often becomes a stressful afterthought.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-16">
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-red-500/20 transition-colors">
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center text-red-500 mb-6 font-bold text-xl">!</div>
            <h3 className="text-xl font-semibold text-white mb-3">Inconsistent Posting</h3>
            <p className="text-neutral-400 text-sm">Ghosting your audience for weeks because you're too busy packing orders.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-orange-500/20 transition-colors">
            <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center text-orange-500 mb-6">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Missed Leads</h3>
            <p className="text-neutral-400 text-sm">DMs sitting unread for days, losing potential sales to competitors.</p>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 p-8 rounded-2xl hover:border-yellow-500/20 transition-colors">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center text-yellow-500 mb-6">
              <Layout className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Creative Block</h3>
            <p className="text-neutral-400 text-sm">Staring at a blank screen wondering "What should I post today?". Wondering how competitors get all the likes? We'll show you.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 relative overflow-hidden bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Trust</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white">Why Founders choose LaunchPadia</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-6">
          <div className="space-y-6">
            <TestimonialCard quote="The AI writes just like me. My engagement doubled in a week." author="Priya S." role="Jewelry Brand" />
            <TestimonialCard quote="Finally organized my Instagram. The planner is a lifesaver." author="Rahul M." role="Fitness Coach" />
            <TestimonialCard quote="WhatsApp reply templates saved me 2 hours a day." author="Sneha K." role="Home Decor" />
            <TestimonialCard quote="I can generate a month's content in 10 minutes." author="Arjun R." role="D2C Snacks" />
          </div>
          <div className="space-y-6">
            <TestimonialCard quote="Simple, fast, and actually effective. Love it." author="Meera P." role="Skincare Founder" />
            <TestimonialCard quote="LaunchPadia understands the Indian market context." author="Vikram S." role="Apparel Brand" />
            <TestimonialCard quote="No more agency fees. I do it all myself now." author="Ananya G." role="Organic Food" />
            <TestimonialCard quote="The content ideas are endless and actually trendy." author="Karan B." role="Footwear" />
          </div>
          <div className="space-y-6">
            <TestimonialCard quote="Best investment for my small business growth." author="Riya J." role="Handmade Gifts" />
            <TestimonialCard quote="The AI is scary good at predicting what works." author="Amit D." role="Tech Gadgets" />
            <TestimonialCard quote="Support team is super responsive and helpful." author="Neha T." role="Fashion Accessories" />
            <TestimonialCard quote="A complete game changer for my marketing workflow." author="Sanjay L." role="Beverage Startup" />
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-20 relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Features</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white" data-testid="text-features-title">What LaunchPadia Does</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-6">
          <FeatureCard 
            icon={<Sparkles className="w-6 h-6 text-purple-400" />}
            title="AI Content Generation"
            description="Generate posts, captions & ideas using your brand voice in 18 Indian languages."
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
            title="Lead Inbox"
            description="Manage WhatsApp & DM inquiries with AI-suggested responses."
            status="live"
          />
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
            <h2 className="text-3xl sm:text-4xl font-semibold text-white" data-testid="text-how-it-works-title">From Idea to Revenue in 4 Steps</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <StepCard number="01" title="Onboard" desc="Tell us about your brand, products, and voice." />
            <StepCard number="02" title="Generate" desc="AI creates endless posts, captions, and stories." />
            <StepCard number="03" title="Plan" desc="Schedule your content across all channels." />
            <StepCard number="04" title="Grow" desc="Engage leads and track your sales growth." />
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
                  Content generation in 18 languages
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
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight" data-testid="text-cta-title">Ready to take off?</h2>
            <p className="text-lg text-purple-200 max-w-xl mx-auto">Join hundreds of D2C founders growing their brands with LaunchPadia today.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/signup">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 rounded-full px-8 h-12 text-base" data-testid="button-cta-get-started">Get Started for Free</Button>
              </Link>
              <a href="mailto:hello@launchpadia.com?subject=Demo Request" data-testid="button-cta-demo">
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 h-12">Book Demo</Button>
              </a>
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
            <p className="text-neutral-500">Empowering Indian D2C brands with AI-driven growth tools.</p>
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
      </footer>
    </div>
  );
}

function TestimonialCard({ quote, author, role }: { quote: string, author: string, role: string }) {
  return (
    <div className="rounded-2xl border p-6 border-white/10 bg-neutral-900/40 backdrop-blur-sm">
      <blockquote className="text-base text-neutral-200 mb-4">
        <span className="flex gap-2">
          <Quote className="w-4 h-4 text-purple-500/50 shrink-0" />
          "{quote}"
        </span>
      </blockquote>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-xs font-bold text-white">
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
