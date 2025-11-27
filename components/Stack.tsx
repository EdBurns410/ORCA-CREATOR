import React from 'react';
import { Brain, Layout, Database } from 'lucide-react';

const Stack: React.FC = () => {
  return (
    <section id="stack" className="py-24 bg-orca-navy dark:bg-black text-white border-b-4 border-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-7xl mb-4 text-orca-lime">The Trinity Stack</h2>
          <p className="font-body text-xl md:text-2xl max-w-3xl mx-auto text-white/90">
            Complexity is the enemy of profit. We use only three tools to build million-dollar potential.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-2 bg-white border-y-2 border-black z-0 transform -translate-y-1/2"></div>

          {/* Card 1: Gemini */}
          <div className="relative z-10 bg-orca-cyan text-black border-4 border-black shadow-hard p-8 hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center mb-6 shadow-hard">
                <Brain size={32} strokeWidth={2.5} />
            </div>
            <h3 className="font-display text-3xl mb-2">The Brain</h3>
            <h4 className="font-mono font-bold text-xl mb-4 underline decoration-4 decoration-white">Gemini 3 Pro</h4>
            <p className="font-body font-medium">
              Handles logic, generates content, processes data, and acts as your backend coding partner. It does the heavy lifting.
            </p>
          </div>

          {/* Card 2: React */}
          <div className="relative z-10 bg-orca-pink text-black border-4 border-black shadow-hard p-8 hover:-translate-y-2 transition-transform lg:mt-12">
            <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center mb-6 shadow-hard">
                <Layout size={32} strokeWidth={2.5} />
            </div>
            <h3 className="font-display text-3xl mb-2">The Face</h3>
            <h4 className="font-mono font-bold text-xl mb-4 underline decoration-4 decoration-white">React 18+</h4>
            <p className="font-body font-medium">
              The UI layer. Interactive, fast, and professional. We vibe-code specific components to connect with users instantly.
            </p>
          </div>

          {/* Card 3: Firebase */}
          <div className="relative z-10 bg-orca-lime text-black border-4 border-black shadow-hard p-8 hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center mb-6 shadow-hard">
                <Database size={32} strokeWidth={2.5} />
            </div>
            <h3 className="font-display text-3xl mb-2">The Memory</h3>
            <h4 className="font-mono font-bold text-xl mb-4 underline decoration-4 decoration-white">Firebase</h4>
            <p className="font-body font-medium">
              Auth, Database, and Hosting in one. Zero server maintenance. Scale from 0 to 100k users without breaking a sweat.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Stack;