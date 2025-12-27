import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect, useState, useRef } from "react";

export default function LandingPage() {
  const [isIndia, setIsIndia] = useState(true);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load UnicornStudio background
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

    // Detect India region
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        setIsIndia(data.country_code === 'IN');
      })
      .catch(() => {
        setIsIndia(true);
      });

    // Scroll reveal effect for Why Choose section
    const handleScroll = () => {
      if (!revealRef.current) return;
      const words = revealRef.current.querySelectorAll('.reveal-word');
      words.forEach((word) => {
        const rect = word.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        if (rect.top < windowHeight * 0.85) {
          word.classList.add('revealed');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const proPrice = isIndia ? "₹999" : "$15";

  return (
    <div className="landing-page">
      {/* Background Effect */}
      <div data-us-project="p7Ff6pfTrb5Gs59C7nLC" className="fixed w-full h-full left-0 top-0 -z-10 opacity-40 pointer-events-none"></div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-container">
          <Link href="/" className="logo">LaunchPadia<span className="dot">.</span></Link>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#process">How it Works</a>
            <a href="#pricing">Pricing</a>
            <Link href="/login" className="btn btn-secondary btn-sm">Sign In</Link>
            <Link href="/signup" className="btn btn-primary btn-sm">Start Trial</Link>
          </div>
          <button className="mobile-menu-btn" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        {/* Background Glow Effects */}
        <div className="hero-bg-glows">
          <div className="glow-orb orb-teal"></div>
          <div className="glow-orb orb-blue"></div>
          <div className="glow-orb orb-purple"></div>
        </div>

        <div className="container hero-container-centered">
          <div className="hero-content text-center">
            {/* Rating Badge with Avatars */}
            <div className="rating-badge-wrapper">
              <div className="rating-badge">
                <div className="avatar-cluster">
                  <div className="avatar" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>D</div>
                  <div className="avatar" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>S</div>
                  <div className="avatar" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>A</div>
                </div>
                <span className="rating-star">★</span>
                <span className="rating-text">4.8 Rating from 500+ founders</span>
              </div>
            </div>

            <h1><span className="hero-title-regular">Know what to post</span> <br /> <span className="italic-serif">before you post.</span></h1>
            <p className="sub-headline">LaunchPadia shows you what's already working for D2C brands in your niche, then turns those insights into ready-to-post content in your brand voice.</p>

            <div className="cta-group justify-center">
              <Link href="/signup" className="btn btn-hero-cta">Get Started Now</Link>
            </div>
          </div>

          {/* Dashboard Stacked Perspective Layout */}
          <div className="hero-dashboard-stack">
            <div className="dashboard-perspective-container">
              <img src="/assets/images/dashboard-left.png" alt="Dashboard Overview" className="stack-img stack-left" />
              <img src="/assets/images/dashboard-center.png" alt="Content Studio Dashboard" className="stack-img stack-center" />
              <img src="/assets/images/dashboard-right.png" alt="Ideas Dashboard" className="stack-img stack-right" />
            </div>
          </div>
        </div>
      </header>

      {/* Why Choose Section - Scroll Reveal */}
      <section className="why-choose-section" ref={revealRef}>
        <div className="container">
          <div className="text-reveal-container">
            <p className="reveal-text">
              <span className="reveal-word block-header">Why founders choose LaunchPadia</span>
              <br /><br />
              <span className="reveal-word">Most</span> <span className="reveal-word">tools</span> <span className="reveal-word">help</span> <span className="reveal-word">you</span> <span className="reveal-word">write.</span>
              <br />
              <span className="reveal-word highlight-blue">LaunchPadia</span> <span className="reveal-word">helps</span> <span className="reveal-word">you</span> <span className="reveal-word">decide.</span>
              <br /><br />
              <span className="reveal-word">Instead</span> <span className="reveal-word">of</span> <span className="reveal-word">starting</span> <span className="reveal-word">from</span> <span className="reveal-word">a</span> <span className="reveal-word">blank</span> <span className="reveal-word">prompt,</span>
              <br />
              <span className="reveal-word">you</span> <span className="reveal-word">start</span> <span className="reveal-word">with</span> <span className="reveal-word italic">proven</span> <span className="reveal-word italic">patterns</span> <span className="reveal-word">from</span> <span className="reveal-word">brands</span> <span className="reveal-word">like</span> <span className="reveal-word">yours.</span>
              <br /><br />
              <span className="reveal-word">That's</span> <span className="reveal-word">the</span> <span className="reveal-word">difference</span> <span className="reveal-word">between</span> <span className="reveal-word">posting</span> <span className="reveal-word">more</span>
              <br />
              <span className="reveal-word">and</span> <span className="reveal-word highlight-blue">posting</span> <span className="reveal-word highlight-blue">with</span> <span className="reveal-word highlight-blue">confidence.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Who Section */}
      <section className="who-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Built for D2C founders who rely on Instagram & WhatsApp to sell</h2>
            <p className="subtitle">If content directly impacts your sales, LaunchPadia is built for you.</p>
          </div>

          <div className="who-grid">
            <div className="who-card for-you">
              <div className="badge-success">This is for you if</div>
              <ul className="check-list">
                <li>You run a D2C brand doing ₹2L–₹50L/month</li>
                <li>Instagram or WhatsApp drives leads, DMs, or sales</li>
                <li>You don't know which content actually converts</li>
                <li>You want consistency without hiring an agency</li>
              </ul>
              <div className="card-outcome">
                <h4>What LaunchPadia does for you:</h4>
                <div className="outcome-pill">Removes guesswork from content decisions</div>
                <div className="outcome-pill">Gives weekly posting direction based on real data</div>
                <div className="outcome-pill">Helps you post with confidence, not hope</div>
              </div>
            </div>

            <div className="who-card not-for-you">
              <div className="badge-danger">This is NOT for</div>
              <ul className="cross-list">
                <li>Creators looking for free or experimental tools</li>
                <li>Agencies managing multiple client accounts</li>
                <li>Beginners who aren't selling yet</li>
                <li>Anyone who wants AI "just to try it out"</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="problem-section">
        <div className="container">
          <div className="problem-wrapper">
            <h2>The real problem isn't posting. <span className="highlight-red">It's deciding what will work.</span></h2>
            <div className="problem-grid">
              <div className="problem-item">
                <span className="problem-icon">🤔</span>
                <p>You don't know what content will perform this week</p>
              </div>
              <div className="problem-item">
                <span className="problem-icon">🐑</span>
                <p>You copy competitors and still don't see results</p>
              </div>
              <div className="problem-item">
                <span className="problem-icon">⏳</span>
                <p>You spend time creating posts that go nowhere</p>
              </div>
              <div className="problem-item">
                <span className="problem-icon">📉</span>
                <p>You post inconsistently because you're unsure</p>
              </div>
            </div>
            <p className="problem-closer">Bad content wastes time. Uncertain content kills momentum.</p>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="comparison-section">
        <div className="container">
          <h2 className="section-title text-center">Why LaunchPadia is not ChatGPT</h2>

          <div className="comparison-table">
            <div className="col-chatgpt">
              <h3>ChatGPT</h3>
              <div className="comp-row">Starts with a blank prompt</div>
              <div className="comp-row">Needs constant instructions</div>
              <div className="comp-row">Has no understanding of your niche</div>
              <div className="comp-row">Produces generic content</div>
              <div className="comp-row">Doesn't know what actually performs</div>
              <div className="comp-summary">Helps you write content</div>
            </div>

            <div className="col-launchpadia">
              <div className="vs-badge">VS</div>
              <h3>LaunchPadia</h3>
              <div className="comp-row">Starts with your D2C category</div>
              <div className="comp-row">Shows what's already working</div>
              <div className="comp-row">Learns from competitor performance</div>
              <div className="comp-row">Gives you weekly content direction</div>
              <div className="comp-row">Built specifically for posting & conversion</div>
              <div className="comp-summary">Helps you decide what to post</div>
            </div>
          </div>

          <div className="text-center comparison-footer">
            <p>ChatGPT is a general AI. <br /> LaunchPadia is a focused decision system for D2C growth.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <h2 className="section-title text-center">What you get every week as a D2C founder</h2>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper gradient-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3>What's working in your niche</h3>
              <ul className="feature-list">
                <li>Proven hooks and angles</li>
                <li>High-performing formats</li>
                <li>Real competitor examples</li>
              </ul>
            </div>

            <div className="feature-card featured">
              <div className="feature-icon-wrapper gradient-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                </svg>
              </div>
              <h3>Weekly content direction</h3>
              <ul className="feature-list">
                <li>Exactly what to post next</li>
                <li>Why it works</li>
                <li>Where to use it</li>
              </ul>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper gradient-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </div>
              <h3>Ready-to-post drafts</h3>
              <ul className="feature-list">
                <li>Captions and reel scripts</li>
                <li>Written in your brand voice</li>
                <li>Available in Indian languages</li>
              </ul>
            </div>
          </div>

          <div className="feature-outcome-bar">
            <span>Consistency without mental effort:</span>
            <span className="pill">No blank page</span>
            <span className="dot-separator">•</span>
            <span className="pill">No daily decision fatigue</span>
            <span className="dot-separator">•</span>
            <span className="pill">No guesswork</span>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="process-section">
        <div className="container">
          <h2 className="section-title text-center">From insight to impact in 4 steps</h2>

          <div className="steps-wrapper">
            <div className="step-item">
              <div className="step-number">01</div>
              <h4>Understand your brand & niche</h4>
            </div>
            <div className="step-connector"></div>
            <div className="step-item">
              <div className="step-number">02</div>
              <h4>See what's working right now</h4>
            </div>
            <div className="step-connector"></div>
            <div className="step-item">
              <div className="step-number">03</div>
              <h4>Generate posts in your voice</h4>
            </div>
            <div className="step-connector"></div>
            <div className="step-item">
              <div className="step-number">04</div>
              <h4>Post consistently & convert</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="testimonial-card">
            <div className="quote-mark">"</div>
            <blockquote>LaunchPadia helped me stop guessing what to post. I finally have clarity.</blockquote>
            <div className="author">
              <div className="author-info">
                <strong>Founder</strong>
                <span>Skincare D2C Brand</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <div className="container">
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3 className="plan-name">Trial (7 days)</h3>
              <p className="plan-desc">For testing LaunchPadia's full workflow</p>
              <div className="price">Free</div>
              <Link href="/signup" className="btn btn-outline btn-block">Start Trial</Link>
            </div>

            <div className="pricing-card pro-card">
              <div className="best-value">Best Value</div>
              <h3 className="plan-name">Pro</h3>
              <p className="plan-desc">One sale covers this.</p>
              <div className="price">{proPrice}<span className="period">/month</span></div>

              <ul className="pricing-features">
                <li>Weekly content direction</li>
                <li>Competitor insights</li>
                <li>Ready-to-post drafts</li>
                <li>Indian language support</li>
              </ul>
              <Link href="/signup" className="btn btn-primary btn-block">Get Started</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta-section">
        <div className="container text-center">
          <h2>Stop guessing. Start posting with confidence.</h2>
          <div className="final-cta-wrapper">
            <Link href="/signup" className="btn btn-primary btn-lg">Start 7-day Pro Trial</Link>
            <p className="subtext">Built for D2C founders who care about results.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">LaunchPadia.</div>
            <div className="copyright">© 2025 LaunchPadia. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
