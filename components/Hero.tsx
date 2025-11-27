import React from 'react';
import { Zap, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-orca-cream dark:bg-orca-navy py-20 md:py-32 border-b-4 border-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-block bg-orca-pink border-2 border-black px-4 py-1 shadow-hard rotate-1">
              <span className="font-bold font-body uppercase text-sm tracking-widest text-black">Gemini 3 Pro Preview</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none text-orca-navy dark:text-white drop-shadow-sm">
              LAUNCH YOUR <br/>
              <span className="text-orca-cyan text-stroke-black">AI EMPIRE</span>
            </h1>
            
            <p className="font-body text-xl md:text-2xl font-medium leading-relaxed border-l-4 border-orca-lime pl-6 text-orca-navy dark:text-orca-cream">
              Stop building just "apps". Start building <span className="font-bold bg-orca-lime text-black px-1">income streams</span>. 
              Master <span className="underline decoration-orca-pink">Vibe Coding</span> & <span className="underline decoration-orca-cyan">Agentic Workflows</span> with Gemini 3 Pro + Google Antigravity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-orca-navy dark:bg-white text-white dark:text-orca-navy border-2 border-black shadow-hard hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all font-display uppercase px-8 py-4 text-xl flex items-center justify-center gap-3">
                <Zap className="text-orca-lime dark:text-orca-pink" />
                Start Building
              </button>
              <button className="bg-white dark:bg-transparent dark:text-white border-2 border-black dark:border-white shadow-hard dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all font-display uppercase px-8 py-4 text-xl flex items-center justify-center gap-3">
                <TrendingUp />
                View Portfolio
              </button>
            </div>
          </div>

          {/* Visual Content - Abstract Orca Dashboard */}
          <div className="relative">
            <div className="bg-orca-cyan border-4 border-black shadow-hard-xl p-0 relative z-10 rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="bg-orca-navy p-4 border-b-4 border-black flex items-center justify-between">
                    <div className="flex gap-2">
                        <div className="w-4 h-4 rounded-full bg-orca-pink border border-black"></div>
                        <div className="w-4 h-4 rounded-full bg-orca-lime border border-black"></div>
                    </div>
                    <div className="font-mono text-white text-sm">orca_agent_v3.exe</div>
                </div>
                <div className="bg-white p-2 h-[300px] sm:h-[400px] overflow-hidden relative group">
                     {/* Abstract visualization of servers/code */}
                     <img 
                        src="https://picsum.photos/800/800?random=1" 
                        alt="Dashboard Abstract" 
                        className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-300"
                     />
                     <div className="absolute bottom-4 right-4 bg-orca-lime border-2 border-black p-4 shadow-hard">
                        <p className="font-display text-2xl text-black">MRR: $12,400</p>
                        <p className="font-mono text-xs text-black">Powered by Antigravity</p>
                     </div>
                </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-orca-pink border-4 border-black rounded-full z-0 animate-pulse"></div>
            <div className="absolute -bottom-5 -left-10 w-24 h-24 bg-orca-lime border-4 border-black z-20"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;