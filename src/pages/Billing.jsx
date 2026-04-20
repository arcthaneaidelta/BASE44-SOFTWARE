import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, 
  Check, 
  ArrowRight, 
  Shield, 
  Calendar,
  AlertCircle,
  Loader2
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const Billing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showCancellation, setShowCancellation] = useState(false);
  const [isCanceled, setIsCanceled] = useState(false);

  const plans = [
    { name: 'Starter', price: billingCycle === 'monthly' ? '$199' : '$1,990', desc: 'Perfect for solo contractors just starting out.', features: ['2 Admin Users', '100 Leads / mo', 'Basic SMS Automation', 'Local Phone Number'] },
    { name: 'Pro', price: billingCycle === 'monthly' ? '$499' : '$4,990', desc: 'Our most popular plan for growing service teams.', features: ['Unlimited Users', '500 Leads / mo', 'Advanced AI Qualification', 'Referral Tracking Engine', 'Priority Support'], popular: true },
    { name: 'Elite', price: billingCycle === 'monthly' ? '$999' : '$9,990', desc: 'Enterprise-grade features for industry leaders.', features: ['Unlimited Leads', 'Custom AI Training', 'White-label Client Portal', 'Dedicated Account Manager', 'Custom API Access'] },
  ];

  const handleSubscribe = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowCheckout(true);
    }, 1500);
  };

  const handleFinalize = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowCheckout(false);
      alert('Subscription successful! (Simulated)');
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Billing & Subscriptions</h1>
            <p className="text-primary-muted mt-1 text-sm">Manage your enterprise plan and payment methods.</p>
          </div>
          <div className="flex bg-surface p-1 rounded-xl border border-border">
            <button 
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${billingCycle === 'monthly' ? 'bg-primary text-background shadow-xl' : 'text-primary-muted'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${billingCycle === 'yearly' ? 'bg-primary text-background shadow-xl' : 'text-primary-muted'}`}
            >
              Yearly <span className="ml-1 text-[10px] opacity-70">(-20%)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <motion.div 
              key={plan.name}
              whileHover={{ y: -8 }}
              className={`glass-card p-8 border-white/5 flex flex-col relative overflow-hidden ${plan.popular ? 'border-primary/20 ring-1 ring-primary/10' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 px-4 py-1 bg-primary text-background text-[10px] font-bold uppercase tracking-widest rounded-bl-xl shadow-2xl">
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-xl font-display font-bold text-primary">{plan.name}</h3>
                <p className="text-xs text-primary-muted mt-2 leading-relaxed">{plan.desc}</p>
              </div>
              <div className="mb-8 items-baseline flex gap-1">
                <span className="text-4xl font-display font-bold text-primary">{plan.price}</span>
                <span className="text-primary-muted text-sm">{billingCycle === 'monthly' ? '/mo' : '/yr'}</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-primary-muted">
                    <div className="mt-1 w-4 h-4 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-emerald-500" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              <button 
                onClick={handleSubscribe}
                className={`w-full py-3 rounded-xl font-medium transition-all ${plan.popular ? 'bg-primary text-background hover:opacity-90' : 'bg-surface border border-border text-primary hover:bg-accent/20'}`}
              >
                {plan.name === 'Elite' ? 'Contact Sales' : 'Upgrade Now'}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Current Subscription Section */}
        <div className="glass-card p-8 border-white/5 mt-12 bg-surface/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <CreditCard size={32} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-primary-muted font-bold mb-1">Current Plan</p>
                <div className="flex items-center gap-4">
                  <h4 className="text-2xl font-display font-bold">Pro Multi-Agent</h4>
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded text-[10px] font-bold uppercase tracking-widest">Active</span>
                </div>
                <p className="text-sm text-primary-muted mt-1">Next renewal on May 20, 2026. Auto-renew is on.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="btn-secondary">Update Payment</button>
              <button 
                onClick={() => setShowCancellation(true)}
                className="btn-secondary !text-rose-400 hover:bg-rose-400/10 border-rose-400/20"
              >
                Cancel Plan
              </button>
            </div>
          </div>
        </div>

        {/* Modals Logic */}
        <AnimatePresence>
          {showCheckout && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-md flex items-center justify-center p-6">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-8 max-w-lg w-full border-white/10 space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-display font-bold">Secure Checkout</h3>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-6 opacity-60 grayscale brightness-200" />
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-accent/10 rounded-xl border border-border flex items-center justify-between">
                    <div>
                      <p className="text-xs text-primary-muted uppercase tracking-widest font-bold">Selected Item</p>
                      <p className="font-medium">Pro Plan (Monthly)</p>
                    </div>
                    <p className="text-xl font-bold">$499.00</p>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-[10px] text-primary-muted uppercase tracking-widest font-bold">Card Details</label>
                    <div className="p-4 bg-background border border-border rounded-xl flex items-center gap-4">
                       <CreditCard size={20} className="text-primary-muted" />
                       <div className="text-primary font-mono text-sm">•••• •••• •••• 4242</div>
                       <div className="ml-auto text-primary-muted text-xs">12 / 26</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 space-y-4">
                  <button 
                    onClick={handleFinalize}
                    disabled={isProcessing}
                    className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-lg"
                  >
                    {isProcessing ? <Loader2 size={24} className="animate-spin" /> : 'Subscribe Now'}
                  </button>
                  <button onClick={() => setShowCheckout(false)} className="w-full py-2 text-primary-muted hover:text-primary text-sm transition-colors">Go Back</button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {showCancellation && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-md flex items-center justify-center p-6">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-10 max-w-md w-full border-rose-400/20 text-center space-y-8">
                <div className="w-16 h-16 bg-rose-400/10 text-rose-400 rounded-full flex items-center justify-center mx-auto">
                  <AlertCircle size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold mb-2">Wait, don't leave yet!</h3>
                  <p className="text-primary-muted text-sm">You have 42 active leads currently being handled by AI. If you leave, these follow-ups will stop immediately.</p>
                </div>
                <div className="p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                  <p className="text-emerald-400 font-bold text-lg mb-1">Special Retention Offer</p>
                  <p className="text-emerald-400/80 text-sm">Stay with us today and get <span className="font-bold underline">50% OFF</span> for the next 6 months.</p>
                </div>
                <div className="space-y-4">
                  <button onClick={() => { setShowCancellation(false); alert('Offer accepted! (Simulated)'); }} className="btn-primary w-full py-4 bg-background border border-border hover:bg-accent/10">Claim 50% Discount</button>
                  <button onClick={() => setShowCancellation(false)} className="w-full text-primary-muted hover:text-primary text-sm transition-colors font-medium">No thanks, I'll keep my current plan</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

export default Billing;
