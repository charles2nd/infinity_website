import React, { useState } from 'react';
import InfiniteWebsiteGenerator from './components/InfiniteWebsiteGenerator';
import InfiniteAIBrowser from './components/InfiniteAIBrowser';
import './index.css';

function App() {
  const [activeDemo, setActiveDemo] = useState('browser');

  const DemoSelector = () => (
    <div className="fixed top-6 left-6 z-50 modern-card p-5 min-w-[280px] fade-in">
      <h3 className="font-bold text-lg mb-3 text-gradient">∞ Choose Experience</h3>
      <div className="space-y-3">
        <button
          onClick={() => setActiveDemo('browser')}
          className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
            activeDemo === 'browser' 
              ? 'bg-gradient-infinity text-white shadow-glow' 
              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:scale-102'
          }`}
        >
          <div className="flex items-center space-x-3">
            <span className="text-xl">🌐</span>
            <div>
              <div className="font-semibold">Infinite AI Browser</div>
              <div className="text-sm opacity-75">Click to generate new sites</div>
            </div>
          </div>
        </button>
        <button
          onClick={() => setActiveDemo('generator')}
          className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
            activeDemo === 'generator' 
              ? 'bg-gradient-infinity text-white shadow-glow' 
              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:scale-102'
          }`}
        >
          <div className="flex items-center space-x-3">
            <span className="text-xl">⚡</span>
            <div>
              <div className="font-semibold">Complete Website Generator</div>
              <div className="text-sm opacity-75">Full functional business sites</div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <DemoSelector />
      {activeDemo === 'browser' ? <InfiniteAIBrowser /> : <InfiniteWebsiteGenerator />}
    </>
  );
}

export default App;