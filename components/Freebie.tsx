import React, { useState } from 'react';
import { Terminal, Copy, Check, Gamepad2, Layout, Database, Bot } from 'lucide-react';

type PromptCategory = 'games' | 'saas' | 'data' | 'agents';

const prompts = {
  games: {
    title: 'Cyberpunk Otter Runner',
    text: "Act as a Senior Game Dev. Build a single-file HTML5 'Endless Runner' game using the Canvas API. Theme: Cyberpunk Otter. Use bold colors, parallax scrolling, and simple physics. No external assets."
  },
  saas: {
    title: 'Neobrutalist Pricing UI',
    text: "Act as a UX Engineer. Build a responsive Pricing Component using Tailwind CSS. Include a toggle for Monthly/Yearly billing that updates prices dynamically using Alpine.js. Style: Neobrutalist."
  },
  data: {
    title: 'Streamlit Data Visualizer',
    text: "Act as a Data Scientist. Write a Python Streamlit script that uploads a CSV, cleans missing values, and visualizes the correlation matrix using Plotly interactive charts."
  },
  agents: {
    title: 'Travel Agent Persona',
    text: "Act as a Prompt Engineer. Create a structured JSON schema for a 'Travel Agent' persona that takes a destination input and outputs a 3-day itinerary with budget breakdowns."
  }
};

const Freebie: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PromptCategory | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (activeCategory) {
      navigator.clipboard.writeText(prompts[activeCategory].text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="py-20 bg-orca-cream dark:bg-orca-navy min-h-screen transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-block bg-orca-pink border-2 border-black px-4 py-1 shadow-hard rotate-2 mb-6">
            <span className="font-display font-bold uppercase text-lg text-black">Free Resource</span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-orca-navy dark:text-white mb-4">
            THE PROMPT <span className="text-orca-cyan text-stroke-black">ARCHITECT</span>
          </h2>
          <p className="font-body text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Stop guessing. Steal our high-conversion system prompts optimized for <span className="font-bold text-orca-lime bg-black px-2">Gemini 3 Pro</span>.
          </p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <button 
            onClick={() => setActiveCategory('games')}
            className={`p-4 border-2 border-black shadow-hard flex flex-col items-center gap-2 transition-all ${activeCategory === 'games' ? 'bg-orca-pink translate-y-1 shadow-none' : 'bg-white hover:bg-gray-50'}`}
          >
            <Gamepad2 size={32} className="text-black" />
            <span className="font-display uppercase text-black">Games</span>
          </button>
          <button 
            onClick={() => setActiveCategory('saas')}
            className={`p-4 border-2 border-black shadow-hard flex flex-col items-center gap-2 transition-all ${activeCategory === 'saas' ? 'bg-orca-cyan translate-y-1 shadow-none' : 'bg-white hover:bg-gray-50'}`}
          >
            <Layout size={32} className="text-black" />
            <span className="font-display uppercase text-black">SaaS</span>
          </button>
          <button 
            onClick={() => setActiveCategory('data')}
            className={`p-4 border-2 border-black shadow-hard flex flex-col items-center gap-2 transition-all ${activeCategory === 'data' ? 'bg-orca-lime translate-y-1 shadow-none' : 'bg-white hover:bg-gray-50'}`}
          >
            <Database size={32} className="text-black" />
            <span className="font-display uppercase text-black">Data Tools</span>
          </button>
          <button 
            onClick={() => setActiveCategory('agents')}
            className={`p-4 border-2 border-black shadow-hard flex flex-col items-center gap-2 transition-all ${activeCategory === 'agents' ? 'bg-orca-navy translate-y-1 shadow-none' : 'bg-white hover:bg-gray-50'}`}
          >
            <Bot size={32} className={activeCategory === 'agents' ? "text-white" : "text-black"} />
            <span className={`font-display uppercase ${activeCategory === 'agents' ? "text-white" : "text-black"}`}>AI Agents</span>
          </button>
        </div>

        {/* Terminal Output */}
        <div className="bg-black border-4 border-gray-800 shadow-hard-xl relative overflow-hidden min-h-[300px]">
          {/* Terminal Header */}
          <div className="bg-gray-800 p-3 flex items-center gap-2 border-b border-gray-700">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="font-mono text-xs text-gray-400 ml-2">prompt_generator.sh — -zsh</span>
          </div>

          {/* Content */}
          <div className="p-6 font-mono">
            {!activeCategory ? (
              <div className="text-gray-500 animate-pulse">
                $ Waiting for category selection...<br/>
                $ Select a module above to generate system prompt...<br/>
                <span className="text-orca-lime">_</span>
              </div>
            ) : (
              <div className="relative">
                <div className="mb-2 text-gray-400 text-sm border-b border-gray-800 pb-2 mb-4">
                   // TARGET: <span className="text-orca-cyan">{prompts[activeCategory].title}</span>
                </div>
                <p className="text-orca-lime text-lg leading-relaxed font-mono">
                  <span className="text-orca-pink mr-2">$</span>
                  {prompts[activeCategory].text}
                </p>
                
                <button 
                  onClick={handleCopy}
                  className="absolute top-0 right-0 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded border border-gray-600 flex items-center gap-2 transition-colors"
                >
                  {copied ? <Check size={16} className="text-green-400"/> : <Copy size={16} />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="font-body text-sm text-gray-600 dark:text-gray-400 mb-4">
            Want to learn how to deploy these apps for profit?
          </p>
        </div>

      </div>
    </section>
  );
};

export default Freebie;