import React, { useState } from 'react';
import { Play, CheckCircle, Lock, FileCode, FileText, Download, ChevronRight, ChevronDown, Code, ArrowLeft, Zap, Rocket, Star } from 'lucide-react';

// --- Types ---
interface LessonData {
  id: string;
  title: string;
  duration: string;
  locked: boolean;
}

interface ModuleData {
  id: string;
  title: string;
  lessons: LessonData[];
}

interface CourseData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  color: string; // 'pink' | 'lime'
  modules: ModuleData[];
}

// --- Mock Data: The Curriculum ---

const VIBE_CODER_COURSE: CourseData = {
  id: 'vibe-coder',
  title: 'Vibe Coder',
  subtitle: 'Zero Code. 100% Output.',
  description: 'Master the art of prompting Gemini 3 Pro to build games and tools without writing a single line of syntax manually.',
  color: 'pink',
  modules: [
    {
      id: 'vc-1',
      title: 'Module 1: The Vibe Shift',
      lessons: [
        { id: 'vc-1-1', title: 'Welcome to the Post-Code Era', duration: '04:20', locked: false },
        { id: 'vc-1-2', title: 'Setting up Gemini 3 Environment', duration: '12:15', locked: false },
        { id: 'vc-1-3', title: 'Understanding Context Windows', duration: '08:45', locked: false },
      ]
    },
    {
      id: 'vc-2',
      title: 'Module 2: 0-Code Game Dev',
      lessons: [
        { id: 'vc-2-1', title: 'Prompting the Canvas API', duration: '15:30', locked: true },
        { id: 'vc-2-2', title: 'Game Loop Logic w/ AI', duration: '22:10', locked: true },
        { id: 'vc-2-3', title: 'Generating Pixel Art Assets', duration: '18:00', locked: true },
      ]
    },
    {
      id: 'vc-3',
      title: 'Module 3: Personal Tools',
      lessons: [
        { id: 'vc-3-1', title: 'Building a Desktop Dashboard', duration: '14:20', locked: true },
        { id: 'vc-3-2', title: 'Automating File Organization', duration: '10:05', locked: true },
      ]
    }
  ]
};

const EMPIRE_COURSE: CourseData = {
  id: 'micro-saas',
  title: 'Micro-SaaS Empire',
  subtitle: 'Build. Deploy. Scale.',
  description: 'The complete blueprint for building scalable, revenue-generating AI applications using the Antigravity stack.',
  color: 'lime',
  modules: [
    {
      id: 'mse-1',
      title: 'Phase 1: The Empire Stack',
      lessons: [
        { id: 'mse-1-1', title: 'Architecture Overview', duration: '09:15', locked: false },
        { id: 'mse-1-2', title: 'Firebase Auth & Security Rules', duration: '25:00', locked: false },
        { id: 'mse-1-3', title: 'Firestore Data Modeling', duration: '18:45', locked: false },
      ]
    },
    {
      id: 'mse-2',
      title: 'Phase 2: Agentic Workflows',
      lessons: [
        { id: 'mse-2-1', title: 'Google Antigravity Setup', duration: '21:30', locked: true },
        { id: 'mse-2-2', title: 'Connecting Gemini to Real Data', duration: '32:10', locked: true },
        { id: 'mse-2-3', title: 'Handling Long-Running Agents', duration: '19:00', locked: true },
      ]
    },
    {
      id: 'mse-3',
      title: 'Phase 3: Monetization',
      lessons: [
        { id: 'mse-3-1', title: 'Stripe Checkout Integration', duration: '24:20', locked: true },
        { id: 'mse-3-2', title: 'Webhooks & Subscription Management', duration: '28:05', locked: true },
        { id: 'mse-3-3', title: 'Deploying to Production', duration: '15:00', locked: true },
      ]
    }
  ]
};

const COURSES = [VIBE_CODER_COURSE, EMPIRE_COURSE];

// --- Components ---

const CourseViewer: React.FC = () => {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'briefing' | 'code' | 'assets'>('briefing');
  const [expandedModules, setExpandedModules] = useState<string[]>(['vc-1', 'mse-1']);

  const activeCourse = COURSES.find(c => c.id === selectedCourseId);

  // Initialize lesson when course opens
  React.useEffect(() => {
    if (activeCourse && !activeLesson) {
      setActiveLesson(activeCourse.modules[0].lessons[0].id);
    }
  }, [activeCourse, activeLesson]);

  const toggleModule = (modId: string) => {
    if (expandedModules.includes(modId)) {
      setExpandedModules(expandedModules.filter(id => id !== modId));
    } else {
      setExpandedModules([...expandedModules, modId]);
    }
  };

  const handleComplete = () => {
    if (activeLesson && !completedLessons.includes(activeLesson)) {
      setCompletedLessons([...completedLessons, activeLesson]);
    }
  };

  const isCompleted = (id: string) => completedLessons.includes(id);

  // --- VIEW: LOBBY ---
  if (!selectedCourseId || !activeCourse) {
    return (
      <div className="min-h-screen bg-orca-cream dark:bg-orca-navy p-8 md:p-16 animate-in fade-in">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="font-display text-5xl md:text-6xl text-orca-navy dark:text-white mb-4 uppercase">
              Student <span className="text-orca-cyan text-stroke-black">Dashboard</span>
            </h1>
            <p className="font-body text-xl text-gray-600 dark:text-gray-300">
              Select a masterclass to continue your training.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {COURSES.map((course) => (
              <div 
                key={course.id}
                onClick={() => {
                  setSelectedCourseId(course.id);
                  setActiveLesson(null); // Reset lesson pointer so effect picks first
                }}
                className="group bg-white dark:bg-black border-4 border-black shadow-hard hover:shadow-hard-xl hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden"
              >
                 {/* Header Color Bar */}
                 <div className={`h-4 w-full border-b-4 border-black ${course.color === 'pink' ? 'bg-orca-pink' : 'bg-orca-lime'}`}></div>
                 
                 <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-3 border-2 border-black shadow-hard ${course.color === 'pink' ? 'bg-orca-pink text-black' : 'bg-orca-lime text-black'}`}>
                        {course.color === 'pink' ? <Zap size={32} fill="currentColor" /> : <Rocket size={32} fill="currentColor" />}
                      </div>
                      <div className="bg-black text-white px-3 py-1 font-mono text-xs font-bold uppercase">
                         {course.modules.reduce((acc, m) => acc + m.lessons.length, 0)} Lessons
                      </div>
                    </div>

                    <h2 className="font-display text-4xl mb-2 text-black dark:text-white group-hover:underline decoration-4 underline-offset-4">
                      {course.title}
                    </h2>
                    <h3 className="font-mono text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
                      {course.subtitle}
                    </h3>
                    <p className="font-body text-lg text-gray-600 dark:text-gray-400 mb-8 h-20">
                      {course.description}
                    </p>

                    <div className="w-full bg-gray-200 dark:bg-gray-800 h-4 border-2 border-black rounded-full overflow-hidden relative">
                       <div className={`absolute top-0 left-0 h-full ${course.color === 'pink' ? 'bg-orca-pink' : 'bg-orca-lime'} w-[15%]`}></div>
                    </div>
                    <div className="flex justify-between mt-2 font-mono text-xs">
                       <span>15% COMPLETE</span>
                       <span>RESUME MODULE 1</span>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW: PLAYER ---
  const currentLesson = activeCourse.modules.flatMap(m => m.lessons).find(l => l.id === activeLesson);
  const currentLessonTitle = currentLesson?.title || "Loading...";

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)] bg-orca-cream dark:bg-orca-navy text-orca-navy dark:text-orca-cream">
      
      {/* SIDEBAR: CURRICULUM */}
      <div className="w-full lg:w-80 border-r-4 border-black bg-white dark:bg-gray-900 overflow-y-auto flex-shrink-0 custom-scrollbar">
        {/* Sidebar Header */}
        <div className={`p-4 border-b-4 border-black ${activeCourse.color === 'pink' ? 'bg-orca-pink' : 'bg-orca-lime'}`}>
          <button 
             onClick={() => setSelectedCourseId(null)}
             className="flex items-center gap-1 text-xs font-bold uppercase hover:underline mb-3 text-black"
          >
             <ArrowLeft size={14} /> Back to Dashboard
          </button>
          <h2 className="font-display text-xl uppercase text-black leading-none">{activeCourse.title}</h2>
        </div>

        {/* Module List */}
        <div className="p-0">
          {activeCourse.modules.map((module) => (
            <div key={module.id} className="border-b-2 border-black/20">
              <button 
                onClick={() => toggleModule(module.id)}
                className="w-full p-4 flex items-center justify-between bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="font-display text-sm uppercase text-left pr-2">{module.title}</span>
                {expandedModules.includes(module.id) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>

              {expandedModules.includes(module.id) && (
                <div className="bg-white dark:bg-black">
                  {module.lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      disabled={lesson.locked}
                      onClick={() => setActiveLesson(lesson.id)}
                      className={`w-full p-3 pl-6 flex items-center gap-3 text-left border-l-4 transition-all
                        ${activeLesson === lesson.id 
                          ? 'border-orca-cyan bg-orca-cyan/10 text-black dark:text-white' 
                          : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400'}
                        ${lesson.locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      {lesson.locked ? (
                        <Lock size={16} className="flex-shrink-0" />
                      ) : isCompleted(lesson.id) ? (
                        <CheckCircle size={16} className={`flex-shrink-0 ${activeCourse.color === 'pink' ? 'text-orca-pink' : 'text-orca-lime'}`} fill="black" />
                      ) : (
                        <div className={`w-4 h-4 rounded-full border-2 border-black ${activeLesson === lesson.id ? 'bg-orca-cyan' : 'bg-white'}`}></div>
                      )}
                      
                      <div className="flex-grow">
                        <p className="font-body text-sm font-bold leading-tight">{lesson.title}</p>
                        <p className="font-mono text-xs opacity-70 mt-1">{lesson.duration}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-grow flex flex-col h-full overflow-y-auto">
        
        {/* Video Player Section */}
        <div className="bg-black p-4 md:p-8 border-b-4 border-black flex-shrink-0">
          <div className="max-w-5xl mx-auto">
             <h1 className="font-display text-2xl md:text-3xl text-white mb-4 flex items-center gap-3">
               <span className={`text-xs px-2 py-1 text-black font-bold uppercase ${activeCourse.color === 'pink' ? 'bg-orca-pink' : 'bg-orca-lime'}`}>
                  {activeCourse.title === 'Vibe Coder' ? 'Vibe' : 'Empire'}
               </span>
               {currentLessonTitle}
             </h1>
             
             <div className="aspect-video w-full bg-gray-800 border-4 border-gray-700 shadow-hard-lg relative group cursor-pointer overflow-hidden">
                {/* Mock Video UI */}
                <img 
                  src={`https://picsum.photos/1200/800?random=${activeLesson}`} 
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                  alt="Video thumbnail"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className={`w-20 h-20 ${activeCourse.color === 'pink' ? 'bg-orca-pink' : 'bg-orca-lime'} border-4 border-black rounded-full flex items-center justify-center shadow-hard group-hover:scale-110 transition-transform`}>
                      <Play size={32} className="text-black ml-1" fill="currentColor" />
                   </div>
                </div>
                
                {/* Progress Bar Mock */}
                <div className="absolute bottom-0 left-0 w-full h-2 bg-gray-700">
                  <div className={`h-full ${activeCourse.color === 'pink' ? 'bg-orca-pink' : 'bg-orca-lime'} w-1/3`}></div>
                </div>
             </div>
          </div>
        </div>

        {/* Tabbed Content Area */}
        <div className="flex-grow bg-orca-cream dark:bg-orca-navy p-4 md:p-8">
           <div className="max-w-5xl mx-auto">
              
              {/* Tabs */}
              <div className="flex gap-2 mb-0 overflow-x-auto">
                 {[
                   { id: 'briefing', icon: FileText, label: 'Briefing' },
                   { id: 'code', icon: Code, label: 'Code Lab' },
                   { id: 'assets', icon: Download, label: 'Assets' }
                 ].map(tab => (
                   <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id as any)}
                     className={`px-6 py-3 border-t-4 border-x-4 border-black font-display uppercase flex items-center gap-2 transition-all whitespace-nowrap
                       ${activeTab === tab.id 
                         ? 'bg-white dark:bg-gray-800 text-black dark:text-white -mb-1 pb-4 z-10' 
                         : 'bg-gray-200 dark:bg-gray-900 text-gray-500 hover:bg-gray-300'}
                     `}
                   >
                     <tab.icon size={18} />
                     {tab.label}
                   </button>
                 ))}
              </div>

              {/* Content Box */}
              <div className="bg-white dark:bg-gray-800 border-4 border-black p-8 min-h-[400px] shadow-hard relative z-0">
                
                {/* Content: Briefing */}
                {activeTab === 'briefing' && activeLesson && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                      <h3 className="font-display text-2xl">Lesson Objectives</h3>
                      <button 
                        onClick={handleComplete}
                        className={`px-4 py-2 border-2 border-black font-bold font-mono text-sm flex items-center gap-2 shadow-hard hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all whitespace-nowrap
                          ${isCompleted(activeLesson) 
                              ? 'bg-green-400 text-black' 
                              : activeCourse.color === 'pink' ? 'bg-orca-pink text-black' : 'bg-orca-lime text-black'}
                        `}
                      >
                        {isCompleted(activeLesson) ? 'COMPLETED' : 'MARK COMPLETE'}
                        <CheckCircle size={16} />
                      </button>
                    </div>
                    
                    <p className="font-body text-lg leading-relaxed max-w-3xl text-gray-800 dark:text-gray-200">
                       {activeCourse.id === 'vibe-coder' 
                          ? "In this lesson, we explore the fundamental shift from syntax-heavy programming to logic-heavy 'Vibe Coding'. You will learn to instruct Gemini 3 Pro to handle the implementation details while you focus on the architectural flow."
                          : "This module focuses on the 'Plumbing' of your Micro-SaaS. We aren't just building a toy app; we are building a secure, scalable backend using Firebase and Antigravity. Prepare your terminal."
                       }
                    </p>
                    
                    <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 my-6">
                      <h4 className="font-bold text-yellow-800 mb-1 flex items-center gap-2"><Star size={16} fill="currentColor" /> Pro Tip</h4>
                      <p className="text-yellow-800 text-sm">
                        {activeCourse.id === 'vibe-coder'
                          ? "Always ask Gemini to 'think step-by-step' before generating code to reduce hallucination in complex logic."
                          : "Use the Firebase Emulator Suite for local development to avoid reading/writing to your production database during tests."
                        }
                      </p>
                    </div>

                    <h4 className="font-bold text-xl mt-6">Key Concepts:</h4>
                    <ul className="list-disc pl-6 space-y-2 font-medium text-gray-700 dark:text-gray-300">
                      {activeCourse.id === 'vibe-coder' ? (
                          <>
                             <li>Natural Language Programming (NLP)</li>
                             <li>Context Window Management</li>
                             <li>Iterative Refinement Loops</li>
                          </>
                      ) : (
                          <>
                             <li>NoSQL Data Modeling</li>
                             <li>Serverless Functions</li>
                             <li>Idempotency in Payment Webhooks</li>
                          </>
                      )}
                    </ul>
                  </div>
                )}

                {/* Content: Code Lab */}
                {activeTab === 'code' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                     <div className="flex justify-between items-center mb-4">
                        <h3 className="font-display text-xl">
                            {activeCourse.id === 'vibe-coder' ? 'Prompt Template' : 'Backend Logic'}
                        </h3>
                        <button className="text-xs font-mono bg-black text-white px-2 py-1">COPY</button>
                     </div>
                     <div className="bg-gray-900 border-4 border-black p-4 rounded-sm overflow-x-auto shadow-hard">
<pre className="font-mono text-sm text-green-400">
{activeCourse.id === 'vibe-coder' ? `// SYSTEM PROMPT FOR GEMINI 3
You are an expert React developer. 
Your goal is to build a single-file component.
Style: Neobrutalist (Border-4, Black, Hard Shadows).
Tech Stack: Tailwind + Lucide React.

User Request: "Build a counter that explodes confetti at 10"` 
: 
`// FIREBASE FUNCTION (Typescript)
export const onStripeCheckout = functions.https.onRequest(async (req, res) => {
  const { priceId, userId } = req.body;
  
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    metadata: { userId }
  });

  res.json({ id: session.id });
});`}
</pre>
                     </div>
                     <p className="font-mono text-sm text-gray-500 mt-2">
                       // {activeCourse.id === 'vibe-coder' ? 'Paste this into your AI chat window' : 'Deploy using firebase deploy --only functions'}
                     </p>
                  </div>
                )}

                {/* Content: Assets */}
                {activeTab === 'assets' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-300">
                    {[
                      { name: 'Module_Slides.pdf', size: '2.4 MB', type: 'PDF' },
                      { name: activeCourse.id === 'vibe-coder' ? 'starter_prompts.json' : 'saas_boilerplate.zip', size: '14 MB', type: 'ZIP' },
                      { name: 'cheatsheet.md', size: '12 KB', type: 'DOC' }
                    ].map((file, i) => (
                      <div key={i} className="border-2 border-black p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <FileCode size={24} className={activeCourse.color === 'pink' ? 'text-orca-pink' : 'text-orca-lime'} />
                          <div>
                            <p className="font-bold font-body">{file.name}</p>
                            <p className="text-xs font-mono text-gray-500">{file.type} • {file.size}</p>
                          </div>
                        </div>
                        <Download size={20} className="text-gray-400 group-hover:text-black dark:group-hover:text-white" />
                      </div>
                    ))}
                  </div>
                )}

              </div>
           </div>
        </div>
      </div>

    </div>
  );
};

export default CourseViewer;