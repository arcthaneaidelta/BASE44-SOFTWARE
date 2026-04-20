import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Search, 
  Globe, 
  CheckCircle2, 
  Loader2, 
  ShieldCheck, 
  Zap,
  ArrowRight
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const PhoneProvisioning = () => {
  const [areaCode, setAreaCode] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [successNumber, setSuccessNumber] = useState(null);

  const handleSearch = () => {
    if (!areaCode) return;
    setIsSearching(true);
    // Simulate API delay
    setTimeout(() => {
      setResults([
        { number: `( ${areaCode} ) 421-9823`, type: 'Local', capabilities: ['SMS', 'MMS', 'Voice'] },
        { number: `( ${areaCode} ) 555-0192`, type: 'Local', capabilities: ['SMS', 'Voice'] },
        { number: `( ${areaCode} ) 882-1104`, type: 'Toll-Free', capabilities: ['SMS', 'Voice'] },
        { number: `( ${areaCode} ) 334-7721`, type: 'Local', capabilities: ['SMS', 'MMS', 'Voice'] },
      ]);
      setIsSearching(false);
    }, 1200);
  };

  const handleProvision = (number) => {
    setIsProvisioning(true);
    setTimeout(() => {
      setIsProvisioning(false);
      setSuccessNumber(number);
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary">Phone & Connectivity</h1>
          <p className="text-primary-muted mt-1 text-sm">Provision dedicated Twilio numbers for your automated follow-up engine.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="glass-card p-8 border-white/5">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Globe size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-medium">Search for Numbers</h3>
                  <p className="text-xs text-primary-muted">Find local or toll-free numbers by area code.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-grow flex items-center gap-3 px-4 py-3 bg-surface rounded-xl border border-border focus-within:border-primary transition-colors">
                  <Search size={18} className="text-primary-muted" />
                  <input 
                    type="text" 
                    placeholder="Enter Area Code (e.g. 212)" 
                    className="bg-transparent text-sm w-full outline-none text-primary"
                    value={areaCode}
                    onChange={(e) => setAreaCode(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <button 
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="btn-primary px-8 flex items-center gap-2 disabled:opacity-50"
                >
                  {isSearching ? <Loader2 size={18} className="animate-spin" /> : 'Search'}
                </button>
              </div>

              <div className="mt-8 space-y-3">
                <AnimatePresence mode="popLayout">
                  {results.map((item, i) => (
                    <motion.div 
                      key={item.number}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center justify-between p-4 bg-accent/5 rounded-xl border border-border hover:border-primary/30 transition-all group"
                    >
                      <div className="flex items-center gap-6">
                        <span className="text-lg font-display font-bold text-primary">{item.number}</span>
                        <div className="flex gap-2">
                          {item.capabilities.map(cap => (
                            <span key={cap} className="text-[9px] px-1.5 py-0.5 rounded bg-accent/20 text-primary-muted uppercase tracking-tighter">
                              {cap}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button 
                        onClick={() => handleProvision(item.number)}
                        className="btn-secondary !py-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Provision
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {results.length === 0 && !isSearching && (
                  <div className="py-12 text-center text-primary-muted text-sm italic">
                    Search results will appear here.
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 border-white/5 space-y-6">
              <h4 className="text-sm font-medium">Current Status</h4>
              <div className="flex items-center justify-between text-xs">
                <span className="text-primary-muted">Active Numbers</span>
                <span className="font-bold">12 / 20</span>
              </div>
              <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-primary" />
              </div>
              
              <div className="pt-6 border-t border-border space-y-4">
                <StatusItem icon={<ShieldCheck size={14} />} label="Twilio Verified" />
                <StatusItem icon={<Zap size={14} />} label="High Delivery Rate" />
                <StatusItem icon={<CheckCircle2 size={14} />} label="Opt-out Compliant" />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-primary shadow-2xl shadow-primary/10">
              <p className="text-background font-medium mb-4 leading-tight">Professionalize your business with high-delivery SMS.</p>
              <button className="w-full py-2 bg-background text-primary rounded-lg text-sm font-bold flex items-center justify-center gap-2">
                Upgrade Capacity <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Provisioning Modal Logic */}
        <AnimatePresence>
          {isProvisioning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-md flex items-center justify-center p-6"
            >
              <div className="text-center space-y-6">
                <Loader2 size={48} className="text-primary animate-spin mx-auto" />
                <h3 className="text-2xl font-display font-medium">Provisioning Number...</h3>
                <p className="text-primary-muted">Connecting to telecommunications backbone. Please wait.</p>
              </div>
            </motion.div>
          )}

          {successNumber && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-md flex items-center justify-center p-6"
            >
              <div className="glass-card p-12 max-w-md w-full text-center space-y-8 border-primary/20">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold mb-2">Number Provisioned!</h3>
                  <p className="text-primary-muted text-sm">Your new business line is ready for use.</p>
                  <p className="text-2xl font-display font-bold mt-4 text-primary">{successNumber}</p>
                </div>
                <button 
                  onClick={() => setSuccessNumber(null)}
                  className="btn-primary w-full py-3"
                >
                  Go to Dashboard
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

const StatusItem = ({ icon, label }) => (
  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-primary-muted font-bold">
    <div className="text-primary">{icon}</div>
    {label}
  </div>
);

export default PhoneProvisioning;
