import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';

// Lazy load pages for performance (simulated)
const LandingPage = React.lazy(() => import('./pages/LandingPage'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Leads = React.lazy(() => import('./pages/Leads'));
const Automation = React.lazy(() => import('./pages/Automation'));
const Phone = React.lazy(() => import('./pages/Phone'));
const Billing = React.lazy(() => import('./pages/Billing'));
const Referrals = React.lazy(() => import('./pages/Referrals'));
const Admin = React.lazy(() => import('./pages/Admin'));
const Auth = React.lazy(() => import('./pages/Auth'));

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <React.Suspense fallback={<div className="bg-background min-h-screen" />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard/*" element={<DashboardRoutes />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </React.Suspense>
        )}
      </AnimatePresence>
    </Router>
  );
}

// Sub-routes for the dashboard (with sidebar layout)
function DashboardRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/leads" element={<Leads />} />
      <Route path="/automation" element={<Automation />} />
      <Route path="/phone" element={<Phone />} />
      <Route path="/billing" element={<Billing />} />
      <Route path="/referrals" element={<Referrals />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;
