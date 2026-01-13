
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { Mic, Zap, Clock, TrendingUp, MoreHorizontal, ArrowUpRight } from 'lucide-react';
import { MOCK_AGENTS } from '../constants';

const DATA = [
  { name: 'Mon', calls: 400, cost: 24, latency: 450 },
  { name: 'Tue', calls: 300, cost: 18, latency: 420 },
  { name: 'Wed', calls: 600, cost: 36, latency: 480 },
  { name: 'Thu', calls: 800, cost: 48, latency: 410 },
  { name: 'Fri', calls: 500, cost: 30, latency: 390 },
  { name: 'Sat', calls: 200, cost: 12, latency: 400 },
  { name: 'Sun', calls: 100, cost: 6, latency: 415 },
];

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: React.ReactNode; color: string }> = ({ 
  title, value, trend, icon, color 
}) => (
  <div className="bg-gray-900/40 dark:bg-gray-900/40 bg-white border border-gray-800 dark:border-gray-800 border-gray-200 rounded-2xl p-6 hover:border-gray-700 dark:hover:border-gray-700 hover:border-gray-300 transition-all group shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-opacity-100 flex items-center justify-center`}>
        {icon}
      </div>
      <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-lg">
        <TrendingUp className="w-3 h-3" /> {trend}
      </span>
    </div>
    <h3 className="text-gray-400 dark:text-gray-400 text-gray-600 text-sm font-medium mb-1">{title}</h3>
    <p className="text-3xl font-bold font-heading text-white dark:text-white text-gray-900">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <h1 className="text-4xl font-heading font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white dark:from-white from-gray-900 to-gray-400 dark:to-gray-400 to-gray-600">
          Executive Overview
        </h1>
        <p className="text-gray-500 dark:text-gray-500 text-gray-600 font-medium">Monitoring your 12 active voice agents across 3 regions.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total API Calls" 
          value="24.8k" 
          trend="+12.5%" 
          icon={<Mic className="w-6 h-6" />} 
          color="bg-indigo-500"
        />
        <StatCard 
          title="Avg. Latency" 
          value="412ms" 
          trend="-4.2%" 
          icon={<Clock className="w-6 h-6" />} 
          color="bg-purple-500"
        />
        <StatCard 
          title="Success Rate" 
          value="99.9%" 
          trend="+0.1%" 
          icon={<Zap className="w-6 h-6" />} 
          color="bg-amber-500"
        />
        <StatCard 
          title="Monthly Cost" 
          value="$124.50" 
          trend="+8.3%" 
          icon={<TrendingUp className="w-6 h-6" />} 
          color="bg-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-gray-900/40 dark:bg-gray-900/40 bg-white border border-gray-800 dark:border-gray-800 border-gray-200 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-heading font-bold text-white dark:text-white text-gray-900">Usage Trends</h2>
              <p className="text-sm text-gray-500 dark:text-gray-500 text-gray-600">Volume of voice interactions processed daily.</p>
            </div>
            <select className="bg-gray-800 dark:bg-gray-800 bg-gray-100 text-white dark:text-white text-gray-900 border-none rounded-lg px-3 py-1.5 text-xs font-semibold outline-none ring-1 ring-gray-700 dark:ring-gray-700 ring-gray-300">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA}>
                <defs>
                  <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" className="dark:stroke-gray-800 stroke-gray-200" />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px' }}
                  itemStyle={{ color: '#f3f4f6' }}
                />
                <Area type="monotone" dataKey="calls" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorCalls)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Agents */}
        <div className="bg-gray-900/40 dark:bg-gray-900/40 bg-white border border-gray-800 dark:border-gray-800 border-gray-200 rounded-3xl p-8 flex flex-col shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-heading font-bold text-white dark:text-white text-gray-900">Top Agents</h2>
            <button className="text-indigo-400 text-xs font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-6 flex-1">
            {MOCK_AGENTS.map((agent) => (
              <div key={agent.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-800/50 dark:hover:bg-gray-800/50 hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-800 dark:hover:border-gray-800 hover:border-gray-200 group">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                    agent.status === 'active' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-gray-800 dark:bg-gray-800 bg-gray-200 text-gray-500'
                  }`}>
                    {agent.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm group-hover:text-indigo-400 transition-colors text-white dark:text-white text-gray-900">{agent.name}</h4>
                    <p className="text-xs text-gray-500">{agent.voice} voice</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white dark:text-white text-gray-900">{(Math.random() * 1000).toFixed(0)}</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">calls</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-3 bg-gray-800 dark:bg-gray-800 bg-gray-200 hover:bg-gray-700 dark:hover:bg-gray-700 hover:bg-gray-300 text-white dark:text-white text-gray-900 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2">
            Build New Agent <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
