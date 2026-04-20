import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreHorizontal,
  Calendar
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardLayout from '../components/DashboardLayout';

const data = [
  { name: 'Mon', mrr: 4200, leads: 24 },
  { name: 'Tue', mrr: 4500, leads: 28 },
  { name: 'Wed', mrr: 4300, leads: 32 },
  { name: 'Thu', mrr: 4800, leads: 25 },
  { name: 'Fri', mrr: 5200, leads: 40 },
  { name: 'Sat', mrr: 5800, leads: 38 },
  { name: 'Sun', mrr: 6000, leads: 45 },
];

const StatCard = ({ title, value, change, trend, icon: Icon }) => (
  <motion.div 
    whileHover={{ y: -4 }}
    className="glass-card p-6 border-white/5"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-accent/20 rounded-xl">
        <Icon size={20} className="text-primary" />
      </div>
      <button className="text-primary-muted hover:text-primary transition-colors">
        <MoreHorizontal size={20} />
      </button>
    </div>
    <div className="space-y-1">
      <h3 className="text-sm font-medium text-primary-muted">{title}</h3>
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-display font-bold text-primary">{value}</span>
        <span className={`text-xs font-medium flex items-center gap-1 ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
          {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
      </div>
    </div>
  </motion.div>
);

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Overview</h1>
            <p className="text-primary-muted mt-1 text-sm">Welcome back, Bashayer. Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Calendar size={16} /> Last 7 Days
            </button>
            <button className="btn-primary">Download Report</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total MRR" value="$12,450" change="+12.5%" trend="up" icon={TrendingUp} />
          <StatCard title="Active Leads" value="342" change="+18.2%" trend="up" icon={Users} />
          <StatCard title="Qualifying Rate" value="84%" change="-2.4%" trend="down" icon={Zap} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass-card p-8 border-white/5">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-lg font-medium text-primary">Revenue Growth</h3>
                <p className="text-xs text-primary-muted uppercase tracking-widest mt-1">Daily MRR performance</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-xs text-primary-muted">Gross Rev</span>
                </div>
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorMrr" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FAFAFA" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#FAFAFA" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#A1A1AA" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis 
                    stroke="#A1A1AA" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#151517', border: '1px solid #27272A', borderRadius: '12px' }}
                    itemStyle={{ color: '#FAFAFA' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="mrr" 
                    stroke="#FAFAFA" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorMrr)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-8 border-white/5 flex flex-col">
            <h3 className="text-lg font-medium text-primary mb-6">Recent Activity</h3>
            <div className="space-y-6 flex-grow">
              <ActivityItem 
                user="New Lead" 
                action="scheduled a plumbing estimate" 
                time="2m ago" 
                status="Qualified"
              />
              <ActivityItem 
                user="Mike Scott" 
                action="responded to follow-up SMS" 
                time="15m ago" 
                status="Awaiting"
              />
              <ActivityItem 
                user="Subscription" 
                action="renewal successful for 'Pro' plan" 
                time="1h ago" 
                status="Paid"
              />
              <ActivityItem 
                user="AI Engine" 
                action="qualified 5 new leads overnight" 
                time="4h ago" 
                status="Auto"
              />
            </div>
            <button className="w-full mt-8 btn-secondary py-2 text-sm">View All Activity</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const ActivityItem = ({ user, action, time, status }) => (
  <div className="flex gap-4 group">
    <div className="w-2 h-2 rounded-full bg-primary/20 mt-2 flex-shrink-0 group-hover:bg-primary transition-colors" />
    <div>
      <p className="text-sm text-primary">
        <span className="font-bold">{user}</span> {action}
      </p>
      <div className="flex items-center gap-3 mt-1">
        <span className="text-xs text-primary-muted">{time}</span>
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/20 text-primary-muted uppercase tracking-tighter">{status}</span>
      </div>
    </div>
  </div>
);

export default Dashboard;
