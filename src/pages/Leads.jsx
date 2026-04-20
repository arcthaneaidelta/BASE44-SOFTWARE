import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  XCircle,
  ChevronRight,
  Mail,
  Phone,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const leadsData = [
  { id: 1, name: 'Robert Fox', service: 'Plumbing', status: 'Qualified', date: '2026-04-20', revenue: '$1,200', aiScore: 98 },
  { id: 2, name: 'Jane Cooper', service: 'HVAC Repair', status: 'Pending', date: '2026-04-19', revenue: '$850', aiScore: 72 },
  { id: 3, name: 'Cody Fisher', service: 'Electrical', status: 'Contacted', date: '2026-04-19', revenue: '$2,400', aiScore: 85 },
  { id: 4, name: 'Esther Howard', service: 'Roofing', status: 'Disqualified', date: '2026-04-18', revenue: '$0', aiScore: 34 },
  { id: 5, name: 'Jenny Wilson', service: 'Plumbing', status: 'Qualified', date: '2026-04-18', revenue: '$1,500', aiScore: 92 },
  { id: 6, name: 'Cameron Williamson', service: 'HVAC Installation', status: 'Pending', date: '2026-04-17', revenue: '$5,000', aiScore: 68 },
];

const StatusBadge = ({ status }) => {
  const styles = {
    'Qualified': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'Pending': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    'Contacted': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'Disqualified': 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };
  
  const icons = {
    'Qualified': <CheckCircle2 size={12} />,
    'Pending': <Clock size={12} />,
    'Contacted': <MessageCircle size={12} />,
    'Disqualified': <XCircle size={12} />,
  };

  return (
    <span className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider border font-medium ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
};

const Leads = () => {
  const [selectedLead, setSelectedLead] = useState(null);

  return (
    <DashboardLayout>
      <div className="space-y-8 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Leads Management</h1>
            <p className="text-primary-muted mt-1 text-sm">Review, qualify, and manage your incoming service requests.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Filter size={16} /> Filter
            </button>
            <button className="btn-primary">Add New Lead</button>
          </div>
        </div>

        {/* Table UI */}
        <div className="glass-card border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-accent/5">
                  <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-medium text-primary-muted">Client Name</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-medium text-primary-muted">Service Type</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-medium text-primary-muted">Status</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-medium text-primary-muted">AI Score</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-medium text-primary-muted">Potential Rev</th>
                  <th className="px-6 py-4 text-[10px] uppercase tracking-[0.2em] font-medium text-primary-muted">Date</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leadsData.map((lead) => (
                  <tr 
                    key={lead.id} 
                    onClick={() => setSelectedLead(lead)}
                    className="group hover:bg-accent/5 cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-[10px] font-bold text-primary">
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-primary">{lead.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-primary-muted">{lead.service}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-1.5 bg-border rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${lead.aiScore > 80 ? 'bg-emerald-500' : lead.aiScore > 60 ? 'bg-amber-500' : 'bg-rose-500'}`}
                            style={{ width: `${lead.aiScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-primary-muted">{lead.aiScore}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-primary">{lead.revenue}</td>
                    <td className="px-6 py-4 text-sm text-primary-muted">{lead.date}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-primary-muted hover:text-primary transition-colors">
                        <ChevronRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lead Detail Panel (Overlay) */}
        <AnimatePresence>
          {selectedLead && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedLead(null)}
                className="fixed inset-0 bg-background/60 backdrop-blur-sm z-[60]"
              />
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 h-screen w-full max-w-lg bg-surface border-l border-border z-[70] shadow-2xl p-8 overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-xl font-display font-bold">Client Information</h2>
                  <button 
                    onClick={() => setSelectedLead(null)}
                    className="p-2 hover:bg-accent/20 rounded-lg transition-colors"
                  >
                    <XCircle size={24} className="text-primary-muted" />
                  </button>
                </div>

                <div className="flex items-center gap-6 mb-12">
                   <div className="w-20 h-20 rounded-2xl bg-accent/20 flex items-center justify-center text-2xl font-bold text-primary">
                    {selectedLead.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-medium">{selectedLead.name}</h3>
                    <StatusBadge status={selectedLead.status} />
                  </div>
                </div>

                <div className="space-y-8">
                  {/* AI Qualification Logic Simulation */}
                  <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Sparkles size={48} />
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles size={16} className="text-primary" />
                      <span className="text-[10px] uppercase tracking-widest font-bold">AI Qualification Analysis</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-4">
                      Extracted intent: <span className="font-bold text-primary">High urgency for plumbing repair.</span> Mentioned leaking pipe in kitchen. Verified budget availability during SMS intake.
                    </p>
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-[10px] text-primary-muted uppercase tracking-wider mb-1">Reliability</p>
                        <p className="text-lg font-bold">92%</p>
                      </div>
                      <div className="w-[1px] h-8 bg-border" />
                      <div>
                        <p className="text-[10px] text-primary-muted uppercase tracking-wider mb-1">Intent Score</p>
                        <p className="text-lg font-bold">Strong</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-2 btn-secondary py-3">
                      <Phone size={16} /> Call Client
                    </button>
                    <button className="flex items-center justify-center gap-2 btn-secondary py-3">
                      <Mail size={16} /> Send Email
                    </button>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-medium text-primary">Timeline</h4>
                    <div className="border-l-2 border-border ml-2 space-y-6">
                      <TimelineEntry 
                        icon={<MessageCircle size={14} />} 
                        title="Initial SMS Sent" 
                        desc="Automated follow-up triggered by missed call" 
                        time="Apr 20, 10:15 AM"
                      />
                      <TimelineEntry 
                        icon={<Sparkles size={14} />} 
                        title="AI Analysis Complete" 
                        desc="Lead qualified with 98% intent score" 
                        time="Apr 20, 10:17 AM"
                      />
                      <TimelineEntry 
                        icon={<CheckCircle2 size={14} />} 
                        title="Draft Created" 
                        desc="Automated estimate prepared for review" 
                        time="Apr 20, 10:20 AM"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

const TimelineEntry = ({ icon, title, desc, time }) => (
  <div className="relative pl-8">
    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-border flex items-center justify-center text-primary-muted">
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-primary">{title}</p>
      <p className="text-xs text-primary-muted mt-0.5">{desc}</p>
      <p className="text-[10px] text-primary-muted/50 mt-1 uppercase tracking-wider">{time}</p>
    </div>
  </div>
);

export default Leads;
