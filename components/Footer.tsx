import React from 'react';
import { Anchor } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t-4 border-orca-lime">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-orca-lime text-black p-2 border-2 border-white">
                <Anchor size={24} />
              </div>
              <span className="font-display text-3xl tracking-tighter">ORCA</span>
            </div>
            <p className="font-body text-gray-400 max-w-md">
              We teach engineers and non-coders alike how to leverage Gemini 3 and the Neobrutalist stack to build independent income streams.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xl mb-6 text-orca-cyan">Platform</h4>
            <ul className="space-y-2 font-mono text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer">Curriculum</li>
              <li className="hover:text-white cursor-pointer">Student Success</li>
              <li className="hover:text-white cursor-pointer">Community</li>
              <li className="hover:text-white cursor-pointer">Login</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl mb-6 text-orca-pink">Legal</h4>
            <ul className="space-y-2 font-mono text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Earnings Disclaimer</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-gray-600">
            © {new Date().getFullYear()} ORCA Academy. All rights reserved.
          </p>
          <div className="flex gap-2">
            <span className="px-2 py-1 border border-gray-800 text-[10px] text-gray-500 uppercase">AI Automation</span>
            <span className="px-2 py-1 border border-gray-800 text-[10px] text-gray-500 uppercase">No-Code</span>
            <span className="px-2 py-1 border border-gray-800 text-[10px] text-gray-500 uppercase">Passive Income</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;