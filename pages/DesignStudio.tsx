import React, { useState } from 'react';
import { 
  Wand2, 
  Eraser, 
  Download, 
  Save,
  Loader2,
  Sparkles,
  Zap,
  Undo,
  Maximize2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { RECENT_DESIGNS } from '../constants';

const DesignStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'text2img' | 'sketch' | 'edit'>('text2img');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!prompt) return;
    setIsGenerating(true);
    // Simulate API delay
    setTimeout(() => {
      setGeneratedImage(`https://picsum.photos/800/800?random=${Date.now()}`);
      setIsGenerating(false);
    }, 2500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:h-[calc(100vh-8rem)] min-h-[600px] flex flex-col"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full flex-grow">
        
        {/* Left Panel: Controls */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-4 flex flex-col gap-4 lg:h-full overflow-hidden"
        >
          
          {/* Main Control Card */}
          <div className="bg-slate-900/80 backdrop-blur-xl p-5 rounded-[1.5rem] border border-white/10 shadow-2xl flex flex-col h-auto lg:h-full">
            <div className="flex items-center space-x-2 mb-6">
               <div className="p-2 bg-accent-500/10 rounded-lg">
                 <Wand2 className="w-5 h-5 text-accent-400" />
               </div>
               <h2 className="text-lg font-bold text-white">AI Studio</h2>
            </div>
            
            {/* Tabs */}
            <div className="flex bg-slate-950 p-1 rounded-xl mb-6 border border-white/5">
              {[
                { id: 'text2img', label: 'Imagine' },
                { id: 'sketch', label: 'Sketch' },
                { id: 'edit', label: 'Remix' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${
                    activeTab === tab.id 
                      ? 'bg-white/10 text-white shadow-inner' 
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Prompt Input - Terminal Style */}
            <div className="flex-grow flex flex-col gap-4 min-h-0">
               <div className="relative flex-grow min-h-[150px] lg:min-h-0">
                 <div className="absolute top-0 left-0 right-0 bg-slate-950 px-4 py-2 rounded-t-xl border-x border-t border-white/10 flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                    <span className="ml-2 text-xs font-mono text-gray-500">prompt.txt</span>
                 </div>
                 <textarea
                   value={prompt}
                   onChange={(e) => setPrompt(e.target.value)}
                   placeholder="Describe your vision..."
                   className="w-full h-full pt-10 p-4 rounded-xl bg-slate-950 border border-white/10 text-gray-200 placeholder-gray-700 font-mono text-sm focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 resize-none transition-all"
                 />
                 <div className="absolute bottom-3 right-3 text-xs text-gray-600 font-mono">
                   {prompt.length} chars
                 </div>
               </div>
               
               {/* Generate Button */}
               <button
                 onClick={handleGenerate}
                 disabled={isGenerating || !prompt}
                 className="relative group w-full py-4 rounded-xl font-bold text-slate-950 bg-accent-500 disabled:bg-slate-800 disabled:text-gray-600 overflow-hidden transition-all active:scale-95"
               >
                 <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                 <div className="relative flex items-center justify-center">
                   {isGenerating ? (
                     <Loader2 className="w-5 h-5 animate-spin mr-2" />
                   ) : (
                     <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                   )}
                   {isGenerating ? 'Generating...' : 'Generate Art'}
                 </div>
               </button>
            </div>
            
          </div>
        </motion.div>

        {/* Right Panel: Canvas */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-8 flex flex-col h-[500px] lg:h-full"
        >
           <div className="flex-grow bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-[2rem] p-6 relative flex items-center justify-center overflow-hidden group">
              
              {/* Grid Background Pattern */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              {/* Canvas Content */}
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                {isGenerating ? (
                  <div className="flex flex-col items-center justify-center">
                     <div className="relative w-24 h-24 mb-6">
                        <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-t-accent-500 rounded-full animate-spin"></div>
                        <div className="absolute inset-4 bg-accent-500/20 rounded-full blur-xl animate-pulse"></div>
                     </div>
                     <p className="text-xl font-light text-white animate-pulse">Synthesizing pixels...</p>
                  </div>
                ) : generatedImage ? (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="relative group/image w-full h-full flex items-center justify-center"
                  >
                    <img 
                      src={generatedImage} 
                      alt="Generated" 
                      className="max-h-full max-w-full rounded-lg shadow-2xl border border-white/5 object-contain"
                    />
                    
                    {/* Hover Controls */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-900/90 backdrop-blur-xl p-2 rounded-2xl border border-white/10 opacity-0 group-hover/image:opacity-100 transform translate-y-4 group-hover/image:translate-y-0 transition-all duration-300 shadow-2xl">
                       <button className="p-3 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors tooltip" title="Undo">
                          <Undo className="w-5 h-5" />
                       </button>
                       <div className="w-px h-6 bg-white/10"></div>
                       <button className="p-3 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors" title="Upscale">
                          <Zap className="w-5 h-5" />
                       </button>
                       <button className="p-3 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors" title="Remove Background">
                          <Eraser className="w-5 h-5" />
                       </button>
                       <button className="bg-accent-500 text-slate-950 px-6 py-2 rounded-xl font-bold hover:bg-accent-400 transition-colors whitespace-nowrap">
                          Save Design
                       </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-center opacity-30 select-none">
                     <div className="text-8xl font-black text-white/5 mb-4">AI</div>
                     <p className="text-gray-400 font-mono">Ready for input</p>
                  </div>
                )}
              </div>

              {/* Top Action Bar */}
              <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button className="p-2 bg-slate-900/80 rounded-lg text-gray-400 hover:text-white border border-white/10 hover:border-white/30 transition-all">
                    <Maximize2 className="w-5 h-5" />
                 </button>
                 <button className="p-2 bg-slate-900/80 rounded-lg text-gray-400 hover:text-white border border-white/10 hover:border-white/30 transition-all">
                    <Download className="w-5 h-5" />
                 </button>
              </div>

           </div>
           
           {/* Recent Horizontal Strip */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="h-24 mt-4 flex gap-3 overflow-x-auto no-scrollbar pb-2"
           >
             {RECENT_DESIGNS.map((design) => (
                <button 
                  key={design.id}
                  onClick={() => setGeneratedImage(design.imageUrl)}
                  className="h-full aspect-square rounded-xl overflow-hidden border border-white/10 hover:border-accent-500 transition-all relative group flex-shrink-0"
                >
                   <img src={design.imageUrl} className="w-full h-full object-cover" alt="history" />
                   <div className="absolute inset-0 bg-accent-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
             ))}
           </motion.div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default DesignStudio;