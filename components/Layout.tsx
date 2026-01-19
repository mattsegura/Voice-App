
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION } from '../constants';
// FIX: Added 'Plus' to the imports to resolve "Cannot find name 'Plus'"
import { LogOut, Search, Bell, User, Plus } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gray-950 text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-gray-800 flex flex-col hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
            <span className="font-heading font-extrabold text-xl tracking-tight">VoxBuild</span>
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
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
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

        <div className="p-4 border-t border-gray-800">
          <div className="bg-gray-900/50 rounded-2xl p-4 border border-gray-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                JD
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate">Jane Developer</p>
                <p className="text-xs text-gray-500 truncate">Pro Account</p>
              </div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 bg-gray-950 relative">
        {/* Header */}
        <header className="h-20 glass border-b border-gray-800 flex items-center justify-between px-8 z-20">
          <div className="flex items-center gap-4 bg-gray-900/50 border border-gray-800 rounded-full px-4 py-2 w-96">
            <Search className="w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search agents or logs..." 
              className="bg-transparent border-none outline-none text-sm text-gray-200 w-full placeholder:text-gray-600"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-800 text-gray-400 transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-gray-950"></span>
            </button>
            <div className="h-8 w-px bg-gray-800 mx-2"></div>
            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-600/20 transition-all active:scale-95">
              <Plus className="w-5 h-5" /> Create Agent
            </button>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <div className="flex-1 overflow-y-auto p-8 relative z-10">
          {children}
        </div>

        {/* Simplified decorative elements */}
        <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/3 rounded-full blur-3xl pointer-events-none"></div>
        <div className="fixed bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-purple-600/3 rounded-full blur-3xl pointer-events-none"></div>
      </main>
    </div>
  );
};

export default Layout;
