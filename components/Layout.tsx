
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION } from '../constants';
// FIX: Added 'Plus' to the imports to resolve "Cannot find name 'Plus'"
import { LogOut, Search, Bell, User, Plus, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen bg-gray-950 dark:bg-gray-950 bg-white text-gray-100 dark:text-gray-100 text-gray-900 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-gray-800 dark:border-gray-800 border-gray-200 flex flex-col hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
            <span className="font-heading font-extrabold text-xl tracking-tight text-gray-900 dark:text-white">VoxBuild</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {NAVIGATION.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                    : 'text-gray-400 dark:text-gray-400 text-gray-600 hover:bg-gray-800 dark:hover:bg-gray-800 hover:bg-gray-100 hover:text-white dark:hover:text-white hover:text-gray-900'
                }`}
              >
                <span className={isActive ? 'text-white' : 'group-hover:text-indigo-400 transition-colors'}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-800 dark:border-gray-800 border-gray-200">
          <div className="bg-gray-900/50 dark:bg-gray-900/50 bg-gray-100/50 rounded-2xl p-4 border border-gray-800 dark:border-gray-800 border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                JD
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate text-gray-900 dark:text-white">Jane Developer</p>
                <p className="text-xs text-gray-500 truncate">Pro Account</p>
              </div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-400 dark:text-gray-400 text-gray-600 hover:text-white dark:hover:text-white hover:text-gray-900 transition-colors">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 bg-gray-950 dark:bg-gray-950 bg-gray-50 relative">
        {/* Header */}
        <header className="h-20 glass border-b border-gray-800 dark:border-gray-800 border-gray-200 flex items-center justify-between px-8 z-20">
          <div className="flex items-center gap-4 bg-gray-900/50 dark:bg-gray-900/50 bg-gray-100 border border-gray-800 dark:border-gray-800 border-gray-200 rounded-full px-4 py-2 w-96">
            <Search className="w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search agents or logs..." 
              className="bg-transparent border-none outline-none text-sm text-gray-200 dark:text-gray-200 text-gray-900 w-full placeholder:text-gray-600 dark:placeholder:text-gray-600 placeholder:text-gray-400"
            />
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-800 dark:hover:bg-gray-800 hover:bg-gray-200 text-gray-400 dark:text-gray-400 text-gray-600 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-800 dark:hover:bg-gray-800 hover:bg-gray-200 text-gray-400 dark:text-gray-400 text-gray-600 transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-gray-950 dark:border-gray-950 border-gray-50"></span>
            </button>
            <div className="h-8 w-px bg-gray-800 dark:bg-gray-800 bg-gray-200 mx-2"></div>
            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-600/20 transition-all active:scale-95">
              <Plus className="w-5 h-5" /> Create Agent
            </button>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <div className="flex-1 overflow-y-auto p-8 relative z-10">
          {children}
        </div>

        {/* Decorative elements */}
        <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/5 dark:bg-indigo-600/5 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="fixed bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-purple-600/5 dark:bg-purple-600/5 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      </main>
    </div>
  );
};

export default Layout;
