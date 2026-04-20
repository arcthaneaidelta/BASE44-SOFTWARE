import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Shield, Zap, BarChart3, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="bg-background text-primary selection:bg-primary/20">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-sm border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-background font-bold text-lg">B</span>
          </div>
          <span className="font-display font-bold tracking-widest text-lg">BASE44</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-primary-muted">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/auth')} className="text-sm font-medium hover:text-primary transition-colors">Sign in</button>
          <button onClick={() => navigate('/auth')} className="btn-primary flex items-center gap-2 border border-transparent">
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
        <motion.div 
          style={{ opacity, scale }}
          className="text-center max-w-5xl relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface border border-border text-[10px] tracking-[0.2em] uppercase mb-10 shadow-2xl"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Empowering 10,000+ Contractors Worldwide
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-7xl font-display font-extrabold tracking-tight mb-10 leading-[1.05]"
          >
            The Operating System for <span className="text-primary-muted">Modern Service Teams.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-primary-muted max-w-2xl mx-auto mb-14 leading-relaxed font-light"
          >
            Automate lead capture, SMS follow-ups, and subscription billing with the most sophisticated white-label platform ever built for the industry.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button onClick={() => navigate('/auth')} className="btn-primary text-lg px-8 py-4 sm:w-auto w-full">Start Your Trial</button>
            <button className="btn-secondary text-lg px-8 py-4 sm:w-auto w-full">Watch Demo</button>
          </motion.div>
        </motion.div>

        {/* Hero Illustration / Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 40 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-32 w-full max-w-6xl mx-auto glass-card border-white/10 p-2 overflow-hidden aspect-[16/9] shadow-[0_0_100px_rgba(255,255,255,0.05)]"
        >
          <div className="w-full h-full bg-background rounded-lg flex items-center justify-center border border-white/5 relative overflow-hidden">
             {/* Simulated Dashboard Grid */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-4 p-8 opacity-20">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="bg-primary/10 rounded-md animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
            <div className="relative z-10 flex flex-col items-center gap-4">
              <BarChart3 size={48} className="text-primary/30" />
              <span className="text-primary/50 text-xs tracking-widest uppercase">System Initialization Complete</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-display font-medium mb-6">Designed for Excellence</h2>
            <p className="text-primary-muted max-w-2xl mx-auto">Every interaction was meticulously crafted to help you close more deals with less effort.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="text-primary" />} 
              title="Instant SMS Follow-up" 
              desc="Our AI triggers immediate responses to missed calls, capturing leads before they call your competition." 
            />
            <FeatureCard 
              icon={<Shield className="text-primary" />} 
              title="Verified Referral Engine" 
              desc="Build a recurring revenue stream with an automated referral tracking system that actually works." 
            />
            <FeatureCard 
              icon={<Users className="text-primary" />} 
              title="AI Lead Qualification" 
              desc="Stop wasting time on tire kickers. Our AI qualifies every lead based on your specific criteria." 
            />
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="py-32 px-6 bg-surface/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-display font-medium mb-16">Simple, Scalable Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard plan="Starter" price="$199" features={['2 Admin Users', '100 Monthly Leads', 'Basic SMS Automation']} />
            <PricingCard plan="Pro" price="$499" features={['Unlimited Users', '500 Monthly Leads', 'Advanced AI Qualification', 'Referral Engine']} highlighted />
            <PricingCard plan="Enterprise" price="Custom" features={['Unlimited Everything', 'Dedicated Support', 'Custom Integrations']} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-border/50 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <span className="text-background font-bold text-xs">B</span>
            </div>
            <span className="font-display font-bold tracking-widest text-sm">BASE44</span>
          </div>
          <p className="text-primary-muted text-sm tracking-tight text-center md:text-left">
            © 2026 Base44 Software Inc. All rights reserved. Professional tools for professional contractors.
          </p>
          <div className="flex gap-8 text-sm text-primary-muted">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 rounded-2xl bg-surface border border-border transition-all hover:bg-accent/20"
  >
    <div className="w-12 h-12 bg-background border border-border rounded-xl flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-display font-medium mb-4">{title}</h3>
    <p className="text-primary-muted text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

const PricingCard = ({ plan, price, features, highlighted = false }) => (
  <div className={`p-8 rounded-2xl border ${highlighted ? 'bg-primary text-background border-primary shadow-2xl shadow-primary/10 scale-105 z-10' : 'bg-surface border-border'} flex flex-col text-left`}>
    <h4 className="text-sm tracking-widest uppercase opacity-60 mb-2">{plan}</h4>
    <div className="text-4xl font-display font-bold mb-8">{price}<span className="text-base font-normal opacity-60">/mo</span></div>
    <ul className="space-y-4 mb-12 flex-grow">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-3 text-sm">
          <CheckCircle2 size={16} className={highlighted ? 'text-background' : 'text-primary'} />
          {f}
        </li>
      ))}
    </ul>
    <button className={`w-full py-3 rounded-lg font-medium transition-all ${highlighted ? 'bg-background text-primary hover:opacity-90' : 'bg-primary text-background hover:opacity-90'}`}>
      Choose {plan}
    </button>
  </div>
);

export default LandingPage;
