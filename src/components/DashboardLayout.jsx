import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  MessageSquare, 
  Phone, 
  CreditCard, 
  Share2, 
  ShieldCheck, 
  ChevronRight, 
  LogOut,
  Bell,
  Search,
  Menu as MenuIcon,
  X
} from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: <BarChart3 size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <Users size={20} />, label: 'Leads', path: '/dashboard/leads' },
    { icon: <MessageSquare size={20} />, label: 'Automation', path: '/dashboard/automation' },
    { icon: <Phone size={20} />, label: 'Provisioning', path: '/dashboard/phone' },
    { icon: <CreditCard size={20} />, label: 'Billing', path: '/dashboard/billing' },
    { icon: <Share2 size={20} />, label: 'Referrals', path: '/dashboard/referrals' },
    { icon: <ShieldCheck size={20} />, label: 'Admin', path: '/dashboard/admin' },
  ];

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isOpen ? 280 : 80 }}
      className="fixed left-0 top-0 bottom-0 bg-surface border-r border-border z-50 flex flex-col transition-all duration-300 ease-in-out"
    >
      <div className="p-6 flex items-center gap-4 mb-8">
        <div className="w-8 h-8 bg-primary rounded-lg flex-shrink-0 flex items-center justify-center">
          <span className="text-background font-bold text-lg">B</span>
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-display font-bold tracking-widest text-lg overflow-hidden whitespace-nowrap"
            >
              BASE44
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-grow px-3 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex items-center gap-4 p-3 rounded-xl transition-all relative group ${
                isActive ? 'bg-primary text-background' : 'text-primary-muted hover:bg-accent/20 hover:text-primary'
              }`}
            >
              <div className="flex-shrink-0">{item.icon}</div>
              <AnimatePresence>
                {isOpen && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!isOpen && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-surface border border-border rounded text-xs text-primary hidden group-hover:block whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-border">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-4 p-3 w-full rounded-xl text-primary-muted hover:bg-accent/20 hover:text-primary transition-all"
        >
          <LogOut size={20} />
          {isOpen && <span className="font-medium">Sign Out</span>}
        </button>
      </div>
    </motion.aside>
  );
};

const Header = ({ isOpen, setIsOpen }) => {
  return (
    <header className="h-20 border-b border-border bg-background/50 backdrop-blur-xl sticky top-0 z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-accent/20 rounded-lg text-primary-muted transition-colors"
        >
          <MenuIcon size={20} />
        </button>
        <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-surface rounded-full border border-border w-80">
          <Search size={16} className="text-primary-muted" />
          <input 
            type="text" 
            placeholder="Search leads, invoices..." 
            className="bg-transparent text-sm w-full outline-none text-primary"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-primary-muted hover:text-primary transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background" />
        </button>
        <div className="flex items-center gap-3 pl-6 border-l border-border">
          <div className="text-right">
            <p className="text-sm font-medium text-primary">Bashayer</p>
            <p className="text-[10px] text-primary-muted tracking-widest uppercase">Admin</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center border border-border overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Bashayer&background=151517&color=FAFAFA" alt="Avatar" />
          </div>
        </div>
      </div>
    </header>
  );
};

const DashboardLayout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      <main 
        className="transition-all duration-300 ease-in-out" 
        style={{ paddingLeft: isOpen ? 280 : 80 }}
      >
        <Header isOpen={isOpen} setIsOpen={setIsOpen} />
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
