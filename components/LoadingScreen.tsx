
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-gray-950 overflow-hidden transition-colors">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Pulsing rings */}
        <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full animate-ping"></div>
        <div className="absolute inset-4 border-4 border-purple-500/20 rounded-full animate-ping [animation-delay:0.2s]"></div>
        <div className="absolute inset-8 border-4 border-blue-500/20 rounded-full animate-ping [animation-delay:0.4s]"></div>
        
        {/* Core logo animation */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/20 animate-bounce">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          <h2 className="mt-6 font-heading text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-500">
            VoxBuild AI
          </h2>
          <p className="mt-2 text-indigo-600 dark:text-indigo-400 text-sm font-medium tracking-widest uppercase">Initializing Canvas...</p>
        </div>
      </div>
      
      {/* Background blobs */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px]"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px]"></div>
    </div>
  );
};

export default LoadingScreen;
