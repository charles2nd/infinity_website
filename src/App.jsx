import React, { useState } from 'react';
import InfiniteWebsiteGenerator from './components/InfiniteWebsiteGenerator';
import InfiniteAIBrowser from './components/InfiniteAIBrowser';
import './index.css';

function App() {
  const [activeDemo, setActiveDemo] = useState('browser');

  const DemoSelector = () => (
    <div className="fixed top-4 left-4 z-50 bg-white rounded-lg shadow-lg p-4">
      <h3 className="font-semibold mb-2">Choose Demo:</h3>
      <div className="space-y-2">
        <button
          onClick={() => setActiveDemo('browser')}
          className={`block w-full text-left px-3 py-2 rounded ${
            activeDemo === 'browser' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          Infinite AI Browser
        </button>
        <button
          onClick={() => setActiveDemo('generator')}
          className={`block w-full text-left px-3 py-2 rounded ${
            activeDemo === 'generator' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          Original Generator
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