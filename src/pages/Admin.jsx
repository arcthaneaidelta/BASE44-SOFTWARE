import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  TrendingUp, 
  AlertTriangle, 
  Search, 
  Download,
  Filter,
  MoreVertical,
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const Admin = () => {
  const contractors = [
    { name: 'Titan Plumbing Co.', owner: 'Alex Rivera', plan: 'Elite', mrr: '$1,290', leads: 420, health: 'High' },
    { name: 'Masters of HVAC', owner: 'Sarah Chen', plan: 'Pro', mrr: '$499', leads: 185, health: 'High' },
    { name: 'Quick Fix Electric', owner: 'Mike Tyson', plan: 'Pro', mrr: '$499', leads: 62, health: 'At Risk' },
    { name: 'Roofing Pros Inc.', owner: 'Kelly Smith', plan: 'Starter', mrr: '$199', leads: 24, health: 'Medium' },
    { name: 'Sunny Day Solar', owner: 'Jim Beam', plan: 'Elite', mrr: '$1,290', leads: 840, health: 'High' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Admin Control Center</h1>
            <p className="text-primary-muted mt-1 text-sm">High-level management of all contractors and platform health.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Download size={16} /> Export Data
            </button>
            <button className="btn-primary">Add Contractor</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <AdminStat label="Network MRR" value="$42,840" growth="+8.2%" />
          <AdminStat label="Total Leads" value="12,402" growth="+15.4%" />
          <AdminStat label="Avg. LTV" value="$2,450" growth="+2.1%" />
          <AdminStat label="Retention" value="98.4%" growth="+0.4%" />
        </div>

        <div className="glass-card border-white/5 bg-surface/30">
          <div className="p-6 border-b border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary-muted">Active Contractors</h3>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-grow">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-muted" />
                <input 
                  type="text" 
                  placeholder="Filter contractors..." 
                  className="bg-background border border-border rounded-lg pl-9 pr-4 py-2 text-xs w-full outline-none focus:border-primary transition-colors"
                />
              </div>
              <button className="p-2 border border-border rounded-lg hover:bg-accent/20 transition-colors">
                <Filter size={14} />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-accent/5">
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-primary-muted font-bold">Business Name</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-primary-muted font-bold">Plan</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-primary-muted font-bold">Monthly Revenue</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-primary-muted font-bold">Total Leads</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-primary-muted font-bold">Health</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {contractors.map((c, i) => (
                  <tr key={i} className="group hover:bg-accent/5 transition-colors cursor-pointer">
                    <td className="px-6 py-5">
                      <div>
                        <p className="text-sm font-bold text-primary">{c.name}</p>
                        <p className="text-[10px] text-primary-muted uppercase tracking-tight">{c.owner}</p>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border ${c.plan === 'Elite' ? 'bg-primary text-background border-primary' : 'bg-surface text-primary-muted border-border'}`}>
                        {c.plan}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm font-mono text-primary font-medium">{c.mrr}</td>
                    <td className="px-6 py-5 text-sm text-primary-muted">{c.leads.toLocaleString()}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${c.health === 'High' ? 'bg-emerald-500' : c.health === 'Medium' ? 'bg-amber-500' : 'bg-rose-500'}`} />
                        <span className="text-xs text-primary-muted">{c.health}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronRight size={18} className="text-primary-muted hover:text-primary" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="glass-card p-8 border-white/5 space-y-6">
            <h4 className="font-display font-medium text-lg">System Health</h4>
            <div className="space-y-4">
              <HealthBar label="API Response Time" value="124ms" status="Optimal" color="bg-emerald-500" />
              <HealthBar label="Database Load" value="12%" status="Optimal" color="bg-emerald-500" />
              <HealthBar label="Twilio Delivery" value="99.8%" status="Optimal" color="bg-emerald-500" />
            </div>
           </div>

           <div className="glass-card p-8 border-rose-400/10 bg-rose-400/5 space-y-6">
            <div className="flex items-center gap-3 text-rose-400">
              <AlertTriangle size={24} />
              <h4 className="font-display font-medium text-lg">Platform Alerts</h4>
            </div>
            <div className="space-y-4">
              <p className="text-xs text-rose-400/80 leading-relaxed">
                3 contractors have experienced failed payments in the last 24 hours. Automated recovery sequences are active.
              </p>
              <button className="w-full py-2 bg-rose-400 text-white rounded-lg text-xs font-bold hover:bg-rose-500 transition-colors lowercase tracking-widest">
                Review Failed Payments
              </button>
            </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const AdminStat = ({ label, value, growth }) => (
  <div className="glass-card p-6 border-white/5">
    <p className="text-[10px] uppercase tracking-widest text-primary-muted font-bold mb-2">{label}</p>
    <div className="flex items-baseline gap-3">
      <p className="text-2xl font-display font-bold text-primary">{value}</p>
      <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
        <ArrowUpRight size={10} /> {growth}
      </span>
    </div>
  </div>
);

const HealthBar = ({ label, value, status, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center text-xs">
      <span className="text-primary-muted font-medium">{label}</span>
      <span className="text-primary font-bold">{value} <span className="text-[10px] opacity-40 ml-1">({status})</span></span>
    </div>
    <div className="h-1 w-full bg-border rounded-full overflow-hidden">
      <div className={`h-full w-full ${color}`} />
    </div>
  </div>
);

export default Admin;
