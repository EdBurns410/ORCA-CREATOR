import React, { useState } from 'react';
import { Project, ProjectCategory } from '../types';
import { ArrowUpRight, Gamepad2, Database, Terminal, LayoutTemplate } from 'lucide-react';

const projects: Project[] = [
  {
    id: '1',
    title: 'Retro Otter Run',
    description: 'Endless runner pixel art game generated entirely by Gemini 3 Pro.',
    category: ProjectCategory.GAME,
    revenue: '$450/mo',
    techStack: ['Phaser', 'Gemini 3 Pro', 'Firebase'],
    color: 'pink',
    imageUrl: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: '2',
    title: 'Invoice-O-Matic',
    description: 'AI that scans messy emails and auto-generates PDF invoices.',
    category: ProjectCategory.SAAS,
    revenue: '$1,200/mo',
    techStack: ['Gemini 3 Pro', 'Gmail API', 'Stripe'],
    color: 'cyan',
    imageUrl: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: '3',
    title: 'StockWhale',
    description: 'Real-time sentiment analysis of crypto twitter using vector embeddings.',
    category: ProjectCategory.DATA,
    revenue: '$2,100/mo',
    techStack: ['Python', 'Vector DB', 'Next.js'],
    color: 'lime',
    imageUrl: 'https://picsum.photos/400/300?random=4'
  },
  {
    id: '4',
    title: 'PromptGenius',
    description: 'SaaS that optimizes Midjourney prompts for marketing agencies.',
    category: ProjectCategory.TOOL,
    revenue: '$890/mo',
    techStack: ['Gemini 3 Pro', 'Tailwind', 'Supabase'],
    color: 'navy',
    imageUrl: 'https://picsum.photos/400/300?random=5'
  },
  {
    id: '5',
    title: 'Dungeon Master AI',
    description: 'Dynamic D&D campaign generator with persistent world state.',
    category: ProjectCategory.GAME,
    revenue: '$300/mo',
    techStack: ['Gemini 3 Pro', 'Node.js', 'WebSockets'],
    color: 'pink',
    imageUrl: 'https://picsum.photos/400/300?random=6'
  },
  {
    id: '6',
    title: 'LeadScraper Pro',
    description: 'Automated B2B lead enrichment tool for sales teams.',
    category: ProjectCategory.SAAS,
    revenue: '$3,500/mo',
    techStack: ['Puppeteer', 'Gemini 3 Pro', 'Postgres'],
    color: 'cyan',
    imageUrl: 'https://picsum.photos/400/300?random=7'
  }
];

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const getIcon = (cat: ProjectCategory) => {
    switch(cat) {
      case ProjectCategory.GAME: return <Gamepad2 size={18} />;
      case ProjectCategory.SAAS: return <LayoutTemplate size={18} />;
      case ProjectCategory.DATA: return <Database size={18} />;
      case ProjectCategory.TOOL: return <Terminal size={18} />;
      default: return <Terminal size={18} />;
    }
  };

  const getColorClass = (color: string) => {
    switch(color) {
      case 'pink': return 'bg-orca-pink text-black';
      case 'lime': return 'bg-orca-lime text-black';
      case 'cyan': return 'bg-orca-cyan text-black';
      case 'navy': return 'bg-orca-navy text-white';
      default: return 'bg-white text-black';
    }
  };

  return (
    <section id="showcase" className="py-20 bg-white dark:bg-orca-navy border-b-4 border-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 text-center">
          <h2 className="font-display text-4xl md:text-6xl text-black dark:text-white mb-6 uppercase">
            The Micro-Business <br /><span className="text-orca-pink">Showcase</span>
          </h2>
          <p className="font-body text-xl max-w-2xl mx-auto mb-8 text-gray-800 dark:text-gray-300">
            Real apps. Real revenue. Built with the ORCA stack and Gemini 3 Pro.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4">
            {['All', ...Object.values(ProjectCategory)].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as ProjectCategory | 'All')}
                className={`
                  px-6 py-2 font-display uppercase text-sm md:text-base border-2 border-black transition-all
                  ${filter === cat 
                    ? 'bg-orca-navy text-white shadow-hard transform -translate-y-1 dark:bg-orca-cyan dark:text-black' 
                    : 'bg-white text-black hover:bg-gray-100 dark:bg-black dark:text-white dark:hover:bg-gray-900'}
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group bg-white dark:bg-gray-900 border-4 border-black shadow-hard hover:shadow-hard-lg transition-all duration-300 flex flex-col"
            >
              {/* Card Header */}
              <div className={`${getColorClass(project.color)} border-b-4 border-black p-3 flex justify-between items-center`}>
                <div className="flex items-center gap-2 font-bold uppercase text-sm tracking-tight">
                   {getIcon(project.category)}
                   {project.category}
                </div>
                <div className="bg-white text-black border-2 border-black px-2 py-0.5 text-xs font-bold shadow-[2px_2px_0px_0px_#000]">
                  {project.revenue}
                </div>
              </div>

              {/* Image Area */}
              <div className="h-48 overflow-hidden border-b-4 border-black relative">
                 <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                 />
                 <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-0 transition-all"></div>
              </div>

              {/* Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl mb-2 text-black dark:text-white group-hover:text-orca-pink transition-colors">{project.title}</h3>
                  <p className="font-body text-sm font-medium mb-4 line-clamp-3 text-gray-700 dark:text-gray-300">
                    {project.description}
                  </p>
                </div>
                
                <div className="mt-4">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map(tech => (
                      <span key={tech} className="text-xs font-mono font-bold border border-black px-1 bg-gray-100 text-black">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 font-bold hover:bg-orca-lime hover:text-black transition-colors border-2 border-black">
                    Case Study <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;