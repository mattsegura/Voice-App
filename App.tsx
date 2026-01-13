
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoadingScreen from './components/LoadingScreen';
import Dashboard from './pages/Dashboard';
import Playground from './pages/Playground';
import AgentBuilder from './pages/AgentBuilder';
import { ThemeProvider } from './contexts/ThemeContext';

const App: React.FC = () => {
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Simulate initial asset loading/SDK initialization
    const timer = setTimeout(() => {
      setIsInitializing(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isInitializing) {
    return (
      <ThemeProvider>
        <LoadingScreen />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/agents" element={<AgentBuilder />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/analytics" element={<div className="p-8 text-center text-gray-500 dark:text-gray-500 text-gray-600">Analytics Module (Coming Soon)</div>} />
            <Route path="/settings" element={<div className="p-8 text-center text-gray-500 dark:text-gray-500 text-gray-600">Settings Module (Coming Soon)</div>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
};

export default App;
