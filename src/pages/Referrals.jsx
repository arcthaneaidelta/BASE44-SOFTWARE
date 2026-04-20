import React from 'react';
import { motion } from 'framer-motion';
import { 
  Share2, 
  Copy, 
  Users, 
  Activity, 
  Gift, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const Referrals = () => {
  const referralLink = "https://base44.io/ref/bashayer44";

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-6xl mx-auto">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary">Referral Engine</h1>
          <p className="text-primary-muted mt-1 text-sm">Scale your business by inviting other contractors and earning MRR credits.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Referral Link Card */}
            <div className="glass-card p-8 border-white/5 bg-surface/30">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Share2 size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">Your Unique Invite Link</h3>
                    <p className="text-xs text-primary-muted">Share this link to earn 20% recurring credit.</p>
                  </div>
                </div>
                <div className="flex bg-background border border-border rounded-xl overflow-hidden p-1 w-full md:w-auto">
                  <div className="px-4 py-2 text-sm text-primary font-mono truncate">{referralLink}</div>
                  <button 
                    onClick={() => { navigator.clipboard.writeText(referralLink); alert('Copied!'); }}
                    className="btn-primary !py-2 !px-4 flex items-center gap-2"
                  >
                    <Copy size={16} /> Copy
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <RewardStat label="Total Earned" value="$1,420" icon={<Activity size={18} />} />
                <RewardStat label="Active Referrals" value="12" icon={<Users size={18} />} />
                <RewardStat label="Pending Credit" value="$284" icon={<Gift size={18} />} />
              </div>
            </div>

            {/* Referrals Table */}
            <div className="glass-card border-white/5 overflow-hidden">
              <div className="p-6 border-b border-border bg-accent/5">
                <h3 className="text-sm font-bold uppercase tracking-widest text-primary-muted">Recent Referral Activity</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <tbody className="divide-y divide-border">
                    <ReferralRow name="Titan Plumbing" status="Active" earnings="$42.50/mo" date="Apr 12, 2026" />
                    <ReferralRow name="Sparky Electrical" status="Pending" earnings="--" date="Apr 15, 2026" />
                    <ReferralRow name="HVAC Masters" status="Active" earnings="$98.00/mo" date="Mar 28, 2026" />
                    <ReferralRow name="Elite Roofing" status="Active" earnings="$124.00/mo" date="Mar 20, 2026" />
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 border-white/5 space-y-6">
              <h4 className="text-sm font-medium">How it works</h4>
              <div className="space-y-6 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-border/50">
                <Step num="1" title="Share your link" desc="Invite fellow contractors to automate their business." />
                <Step num="2" title="They subscribe" desc="When they sign up for any paid plan." />
                <Step num="3" title="You get paid" desc="Receive 20% recurring credit applied to your bill." />
              </div>
              <button className="w-full btn-secondary flex items-center justify-center gap-2 text-sm mt-4">
                View Reward Terms <ExternalLink size={14} />
              </button>
            </div>

            <div className="p-8 rounded-2xl bg-primary text-background flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-background/10 rounded-full flex items-center justify-center mb-4">
                 <Gift size={32} className="text-background" />
              </div>
              <h4 className="text-xl font-display font-bold mb-2">Need a Boost?</h4>
              <p className="text-sm font-medium opacity-80 mb-6">Refer 5 Enterprise clients and get your own Elite subscription for free, forever.</p>
              <button className="w-full py-3 bg-background text-primary rounded-xl font-bold flex items-center justify-center gap-2">
                Level Up <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const RewardStat = ({ label, value, icon }) => (
  <div className="p-6 bg-background border border-border rounded-xl">
    <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-primary-muted font-bold mb-2">
      <div className="text-primary">{icon}</div>
      {label}
    </div>
    <p className="text-2xl font-display font-bold text-primary">{value}</p>
  </div>
);

const ReferralRow = ({ name, status, earnings, date }) => (
  <tr className="group hover:bg-accent/5 transition-colors">
    <td className="px-6 py-5">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-[10px] font-bold text-primary">
          {name.split(' ').map(n => n[0]).join('')}
        </div>
        <span className="text-sm font-medium text-primary">{name}</span>
      </div>
    </td>
    <td className="px-6 py-5">
      <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-tighter font-bold ${status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
        {status}
      </span>
    </td>
    <td className="px-6 py-5 text-sm font-mono text-primary-muted">{earnings}</td>
    <td className="px-6 py-5 text-xs text-primary-muted text-right">{date}</td>
  </tr>
);

const Step = ({ num, title, desc }) => (
  <div className="relative pl-6">
    <div className="absolute left-0 top-1 w-[15px] h-[15px] rounded-full bg-background border border-border flex items-center justify-center text-[8px] font-bold text-primary-muted">
      {num}
    </div>
    <div>
      <h5 className="text-xs font-bold text-primary mb-0.5 uppercase tracking-wide">{title}</h5>
      <p className="text-xs text-primary-muted leading-tight">{desc}</p>
    </div>
  </div>
);

export default Referrals;
