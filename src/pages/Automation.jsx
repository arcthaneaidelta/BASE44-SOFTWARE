import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  MessageSquare, 
  Clock, 
  Settings, 
  Plus, 
  Play, 
  Pause,
  Trash2,
  ChevronRight
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const Automation = () => {
  const [activeTab, setActiveTab] = useState('active');

  const sequences = [
    { id: 1, name: 'Missed Call Follow-up', trigger: 'Missed Incoming Call', steps: 4, status: 'Active', leads: 42, conversion: '18.4%' },
    { id: 2, name: 'Weekend Lead Intake', trigger: 'Form Submission', steps: 3, status: 'Active', leads: 15, conversion: '12.1%' },
    { id: 3, name: 'Service Review Request', trigger: 'Job Marked Complete', steps: 2, status: 'Paused', leads: 84, conversion: '24.5%' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Automation Engine</h1>
            <p className="text-primary-muted mt-1 text-sm">Configure multi-stage SMS and email sequences to capture leads automatically.</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={16} /> Create Sequence
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Flow Visualizer */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-4 mb-4">
              <button 
                onClick={() => setActiveTab('active')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${activeTab === 'active' ? 'bg-primary text-background border-primary' : 'bg-surface border-border text-primary-muted hover:text-primary'}`}
              >
                Active Flows
              </button>
              <button 
                onClick={() => setActiveTab('draft')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${activeTab === 'draft' ? 'bg-primary text-background border-primary' : 'bg-surface border-border text-primary-muted hover:text-primary'}`}
              >
                Drafts
              </button>
            </div>

            <div className="space-y-4">
              {sequences.map((seq) => (
                <motion.div 
                  key={seq.id}
                  whileHover={{ x: 4 }}
                  className="glass-card p-6 border-white/5 flex flex-col md:flex-row justify-between gap-6"
                >
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${seq.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                      {seq.status === 'Active' ? <Zap size={24} /> : <Pause size={24} />}
                    </div>
                    <div>
                      <h3 className="font-display font-medium text-lg text-primary">{seq.name}</h3>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-primary-muted">Trigger: <span className="text-primary font-medium">{seq.trigger}</span></span>
                        <span className="text-xs text-primary-muted flex items-center gap-1"><Clock size={12} /> {seq.steps} Steps</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-8 px-8 border-x border-border/50">
                    <div>
                      <p className="text-[10px] text-primary-muted uppercase tracking-widest mb-1">Active Leads</p>
                      <p className="text-xl font-bold">{seq.leads}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-primary-muted uppercase tracking-widest mb-1">Conversion</p>
                      <p className="text-xl font-bold">{seq.conversion}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-accent/20 rounded-lg text-primary-muted hover:text-primary transition-all">
                      <Settings size={20} />
                    </button>
                    <button className="p-2 hover:bg-accent/20 rounded-lg text-primary-muted hover:text-primary transition-all">
                      <Trash2 size={20} />
                    </button>
                    <button className="p-2 bg-primary text-background rounded-lg hover:opacity-90 transition-all">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sequence Preview / Template Side Panel */}
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-primary">Live Timeline Preview</h3>
            <div className="glass-card p-6 border-white/5 border-l-4 border-l-primary">
              <p className="text-[10px] text-primary-muted uppercase tracking-widest mb-4">Sample: Missed Call Seq</p>
              
              <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-border/50">
                <TimelineStep 
                  delay="T+10s" 
                  title="Initial SMS Intake" 
                  body="Hey! This is {{business_name}}. Sorry we missed you. Are you looking for a {{service}} quote?" 
                  active 
                />
                <TimelineStep 
                  delay="T+15m" 
                  title="AI Lead Qualification" 
                  body="Analyze response. If intent > 70%, trigger phone call notification. Else, schedule 24h follow-up." 
                />
                <TimelineStep 
                  delay="T+24h" 
                  title="Persistence Layer" 
                  body="Just checking in - still need help with that {{service}}? We have an opening tomorrow morning." 
                />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-accent/10 border border-border">
              <h4 className="text-sm font-medium mb-2">Pro Tip</h4>
              <p className="text-xs text-primary-muted leading-relaxed">
                Sequences with at least 3 SMS touches see a 42% higher conversion rate for plumbing and HVAC leads.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const TimelineStep = ({ delay, title, body, active = false }) => (
  <div className="relative pl-8">
    <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 bg-background flex items-center justify-center transition-all ${active ? 'border-primary ring-4 ring-primary/10' : 'border-border'}`}>
      <div className={`w-2 h-2 rounded-full ${active ? 'bg-primary' : 'bg-border'}`} />
    </div>
    <div>
      <div className="flex justify-between items-center mb-1">
        <h4 className="text-sm font-medium text-primary">{title}</h4>
        <span className="text-[10px] bg-accent/20 px-2 py-0.5 rounded text-primary-muted">{delay}</span>
      </div>
      <div className="p-3 bg-accent/10 rounded-lg border border-border/50 text-xs italic text-primary-muted leading-relaxed">
        "{body}"
      </div>
    </div>
  </div>
);

export default Automation;
