
import React, { useState } from 'react';
import { Sparkles, ChevronLeft, Save, Globe, Info, Wand2 } from 'lucide-react';
import { AVAILABLE_VOICES } from '../constants';
import { geminiService } from '../services/gemini';

const AgentBuilder: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    industry: 'Technology',
    personality: '',
    instruction: '',
    voice: 'Zephyr'
  });

  const handleMagicFill = async () => {
    if (!formData.industry) return;
    setLoading(true);
    try {
      const idea = await geminiService.generateAgentIdea(formData.industry);
      setFormData(prev => ({
        ...prev,
        name: idea.name,
        personality: idea.personality,
        instruction: idea.instruction
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-xl transition-colors text-gray-900 dark:text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-3xl font-heading font-extrabold text-gray-900 dark:text-white">Agent Designer</h1>
            <p className="text-gray-600 dark:text-gray-500">Configure your agent's personality and voice parameters.</p>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-600/20 transition-all">
          <Save className="w-5 h-5" /> Deploy Agent
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Identity Section */}
          <section className="bg-white dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 space-y-6 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-heading font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                <Info className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Identity & Role
              </h2>
              <button 
                onClick={handleMagicFill}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-600/10 hover:bg-purple-200 dark:hover:bg-purple-600/20 text-purple-700 dark:text-purple-400 rounded-xl text-xs font-bold transition-all border border-purple-300 dark:border-purple-500/20 disabled:opacity-50"
              >
                {loading ? 'Thinking...' : <><Wand2 className="w-3.5 h-3.5" /> AI Suggest</>}
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Agent Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-gray-900 dark:text-white"
                  placeholder="e.g. Luna Support"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Industry Focus</label>
                <select 
                  value={formData.industry}
                  onChange={e => setFormData({...formData, industry: e.target.value})}
                  className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none text-gray-900 dark:text-white"
                >
                  <option>Technology</option>
                  <option>Healthcare</option>
                  <option>Retail</option>
                  <option>Finance</option>
                  <option>Education</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Personality & Tone</label>
              <textarea 
                value={formData.personality}
                onChange={e => setFormData({...formData, personality: e.target.value})}
                rows={3}
                className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none text-gray-900 dark:text-white"
                placeholder="Describe how the agent should sound and behave..."
              />
            </div>
          </section>

          {/* Core Prompt */}
          <section className="bg-white dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 space-y-6 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-heading font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> System Instructions
              </h2>
              <span className="text-[10px] bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-md uppercase font-bold tracking-tighter">Gemini 2.5 Engine</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-500">This is the hidden logic that governs the agent's knowledge and boundaries.</p>
            <textarea 
              value={formData.instruction}
              onChange={e => setFormData({...formData, instruction: e.target.value})}
              rows={8}
              className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm leading-relaxed transition-all text-gray-900 dark:text-white"
              placeholder="You are a helpful assistant..."
            />
          </section>
        </div>

        <div className="space-y-8">
          {/* Voice Selector */}
          <section className="bg-white dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 space-y-6 shadow-sm dark:shadow-none">
            <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white">Voice Model</h2>
            <div className="space-y-3">
              {AVAILABLE_VOICES.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setFormData({...formData, voice: v.id})}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    formData.voice === v.id 
                      ? 'bg-indigo-50 dark:bg-indigo-600/10 border-indigo-500 text-indigo-900 dark:text-indigo-100 shadow-lg shadow-indigo-600/5' 
                      : 'bg-gray-50 dark:bg-gray-950 border-gray-300 dark:border-gray-800 text-gray-600 dark:text-gray-500 hover:border-gray-400 dark:hover:border-gray-700'
                  }`}
                >
                  <div className="text-left">
                    <p className="font-bold text-sm">{v.label}</p>
                    <p className="text-[10px] opacity-60 uppercase tracking-widest">{v.trait}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.voice === v.id ? 'border-indigo-400' : 'border-gray-400 dark:border-gray-800'}`}>
                    {formData.voice === v.id && <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full"></div>}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Deployment Settings */}
          <section className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/20 dark:to-purple-900/20 border border-indigo-300 dark:border-indigo-500/20 rounded-3xl p-8 space-y-6 shadow-sm dark:shadow-none">
            <h2 className="text-xl font-heading font-bold flex items-center gap-2 text-gray-900 dark:text-white">
              <Globe className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Availability
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Public URL</span>
                <div className="w-10 h-5 bg-indigo-600 rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Phone Number</span>
                <button className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest hover:underline">Provision +</button>
              </div>
              <div className="pt-4 border-t border-indigo-300 dark:border-indigo-500/20">
                <p className="text-[10px] text-gray-600 dark:text-gray-500 italic">Deploying to US-East-1 (latency ~45ms)</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AgentBuilder;
