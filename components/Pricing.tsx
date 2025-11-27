import React from 'react';
import { Check, Zap, Rocket } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-orca-cream dark:bg-orca-navy transition-colors duration-300 border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl text-orca-navy dark:text-white mb-4 uppercase">
            Choose Your <span className="text-orca-lime text-stroke-black">Path</span>
          </h2>
          <p className="font-body text-xl text-gray-600 dark:text-gray-300">
            Whether you're coding for vibes or building an empire.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Card 1: Hobbyist */}
          <div className="bg-white border-4 border-black shadow-hard p-8 relative flex flex-col hover:-translate-y-1 transition-transform">
             <div className="absolute top-0 left-0 w-full h-2 bg-orca-pink"></div>
             <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                    <Zap className="text-orca-pink" size={24} fill="currentColor" />
                    <h3 className="font-display text-2xl uppercase">Vibe Coder</h3>
                </div>
                <p className="text-gray-600 font-body h-12">Learn to use Gemini 3 Pro to write apps with 0 code.</p>
             </div>
             
             <div className="mb-8">
                <span className="text-5xl font-display">$29</span>
                <span className="text-gray-500 font-mono ml-2">/ one-time</span>
             </div>

             <div className="space-y-4 mb-8 flex-grow">
                {["Intro to Gemini 3 Pro", "0-Code Game Building", "Personal Tool Library", "Vibe Coding Basics"].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <Check size={18} className="text-orca-pink" strokeWidth={3} />
                        <span className="font-bold font-body text-sm">{item}</span>
                    </div>
                ))}
             </div>

             <button className="w-full bg-white border-2 border-black shadow-hard py-3 font-display uppercase hover:bg-orca-pink hover:text-white transition-colors">
                Start Coding
             </button>
          </div>

          {/* Card 2: Founder (Empire) */}
          <div className="bg-orca-navy text-white border-4 border-black shadow-hard-xl p-8 relative flex flex-col transform lg:-translate-y-4 z-10">
             <div className="absolute -top-5 right-4 bg-orca-lime text-black border-2 border-black px-3 py-1 font-display text-sm uppercase rotate-3 shadow-hard">
                Most Popular
             </div>
             <div className="absolute top-0 left-0 w-full h-2 bg-orca-lime"></div>
             
             <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                    <Rocket className="text-orca-lime" size={24} fill="currentColor" />
                    <h3 className="font-display text-2xl uppercase text-orca-lime">Micro-SaaS Empire</h3>
                </div>
                <p className="text-gray-300 font-body h-12">Stripe integration, Firebase Auth, Google Antigravity workflows, deploying for profit.</p>
             </div>
             
             <div className="mb-8">
                <span className="text-5xl font-display text-white">$197</span>
                <span className="text-gray-400 font-mono ml-2">/ lifetime</span>
             </div>

             <div className="space-y-4 mb-8 flex-grow">
                {[
                    "Everything in Vibe Coder",
                    "Stripe & Payments Setup",
                    "Firebase Auth & Database",
                    "Google Antigravity Workflows",
                    "Source Code for 8 SaaS Apps",
                    "Private 'Founders' Discord"
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className="bg-orca-lime text-black rounded-sm p-0.5">
                            <Check size={14} strokeWidth={4} />
                        </div>
                        <span className="font-bold font-body text-sm">{item}</span>
                    </div>
                ))}
             </div>

             <button className="w-full bg-orca-lime text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] py-4 font-display text-xl uppercase hover:bg-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                Build Your Empire
             </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;