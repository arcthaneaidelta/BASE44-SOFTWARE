import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Lock, ShieldCheck, ChevronLeft } from 'lucide-react';

const Auth = () => {
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-surface/20 via-background to-background">
      
      {/* Background Micro-Decoration */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <motion.button 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate('/')}
        className="absolute top-12 left-12 flex items-center gap-2 text-sm text-primary-muted hover:text-primary transition-colors"
      >
        <ChevronLeft size={16} /> Back to Site
      </motion.button>

      <div className="w-full max-w-md">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/20">
            <span className="text-background font-bold text-xl">B</span>
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-primary">
            {mode === 'login' ? 'Welcome back.' : 'Join the elite.'}
          </h1>
          <p className="text-primary-muted mt-2 text-sm">
            {mode === 'login' ? 'Continue with your professional dashboard.' : 'Start your 14-day premium service experience.'}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="glass-card p-8 border-white/5 bg-surface/50 shadow-[0_0_80px_rgba(0,0,0,0.5)]"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary-muted ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-muted" size={18} />
                  <input 
                    type="email" 
                    required
                    placeholder="name@business.com"
                    className="w-full bg-background border border-border rounded-xl pl-12 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-700"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary-muted">Password</label>
                  {mode === 'login' && <button type="button" className="text-[10px] uppercase tracking-widest text-primary-muted hover:text-primary transition-colors">Forgot?</button>}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-muted" size={18} />
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="w-full bg-background border border-border rounded-xl pl-12 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-700"
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full btn-primary py-4 flex items-center justify-center gap-2 group text-base font-bold shadow-2xl shadow-primary/10"
            >
              {isSubmitting ? (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-background/20 border-t-background rounded-full"
                />
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account' }
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-border/50 text-center">
            <p className="text-sm text-primary-muted">
              {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="ml-2 text-primary font-bold hover:underline"
              >
                {mode === 'login' ? "Contact Sales" : 'Sign In'}
              </button>
            </p>
          </div>
        </motion.div>

        <div className="mt-12 flex items-center justify-center gap-6 opacity-40">
           <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold">
             <ShieldCheck size={14} /> Data Encrypted
           </div>
           <div className="w-1 h-1 rounded-full bg-border" />
           <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold">
             Twilio Global Network
           </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
