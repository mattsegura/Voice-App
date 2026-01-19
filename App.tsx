
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoadingScreen from './components/LoadingScreen';

// Lazy load page components for code splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Playground = lazy(() => import('./pages/Playground'));
const AgentBuilder = lazy(() => import('./pages/AgentBuilder'));

const App: React.FC = () => {
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Quick initialization check - remove artificial delay
    setIsInitializing(false);
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/agents" element={<AgentBuilder />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/analytics" element={<div className="p-8 text-center text-gray-500">Analytics Module (Coming Soon)</div>} />
          <Route path="/settings" element={<div className="p-8 text-center text-gray-500">Settings Module (Coming Soon)</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
