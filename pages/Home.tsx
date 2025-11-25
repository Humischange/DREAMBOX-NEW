import React from 'react';
import { Link } from 'react-router-dom';
import { Wand2, Zap, ArrowRight, Star, TrendingUp } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { MOCK_PRODUCTS } from '../constants';

const containerVariants: Variants = {
  initial: { opacity: 0 },
  enter: { 
    opacity: 1, 
    transition: { 
      staggerChildren: 0.1,
      delayChildren: 0.1
    } 
  },
  exit: { opacity: 0 }
};

const itemVariants: Variants = {
  initial: { opacity: 0, y: 30, scale: 0.95 },
  enter: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 50, damping: 20 }
  }
};

const Home: React.FC = () => {
  return (
    <motion.div 
      variants={containerVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
    >
      
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]">
        
        {/* 1. Hero Module (Large) */}
        <motion.div variants={itemVariants} className="md:col-span-8 md:row-span-2 relative group overflow-hidden rounded-[2rem] bg-slate-900 border border-white/10 shadow-2xl">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-[2s]"></div>
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
           
           <div className="relative h-full flex flex-col justify-end p-8 md:p-12">
             <div className="inline-flex items-center space-x-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-3 py-1 w-fit mb-6 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
                <span className="text-xs font-bold text-accent-400 uppercase tracking-wider">Generative AI V2.0</span>
             </div>
             
             <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
               Turn Thoughts <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-brand-400">Into Reality.</span>
             </h1>
             <p className="text-lg text-gray-300 mb-8 max-w-lg">
               The world's most advanced AI print-on-demand platform. Sketch, generate, and print in seconds.
             </p>
             
             <div className="flex items-center gap-4">
               <Link 
                 to="/design-studio" 
                 className="px-8 py-4 bg-accent-500 text-slate-950 rounded-xl font-bold text-lg hover:bg-accent-400 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(163,230,53,0.3)] flex items-center"
               >
                 <Wand2 className="w-5 h-5 mr-2" /> Start Creating
               </Link>
             </div>
           </div>
        </motion.div>

        {/* 2. Feature: Instant 3D (Tall) */}
        <motion.div variants={itemVariants} className="md:col-span-4 md:row-span-2 bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between group hover:border-white/20 transition-all relative overflow-hidden glass-shine">
           <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-500/20 transition-colors duration-500"></div>
           
           <div>
             <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center mb-6 text-brand-400 group-hover:scale-110 transition-transform">
               <Zap className="w-6 h-6" />
             </div>
             <h3 className="text-2xl font-bold text-white mb-2">Real-time 3D</h3>
             <p className="text-gray-400">Visualize your designs on products instantly with our advanced rendering engine.</p>
           </div>
           
           <div className="mt-8 relative h-48 w-full">
              {/* Fake 3D visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-32 h-32 bg-gradient-to-tr from-slate-700 to-slate-600 rounded-xl transform rotate-12 group-hover:rotate-6 transition-transform duration-500 border border-white/10 shadow-2xl flex items-center justify-center">
                    <span className="text-xs font-mono text-gray-500">MOCKUP</span>
                 </div>
                 <div className="w-32 h-32 bg-slate-800 rounded-xl transform -rotate-6 absolute -z-10 opacity-50 scale-90"></div>
              </div>
           </div>
        </motion.div>

        {/* 3. Trending Product Mini-Cards (Wide) */}
        <motion.div variants={itemVariants} className="md:col-span-12 bg-transparent">
          <div className="flex items-center justify-between mb-4 px-2">
             <div className="flex items-center space-x-2">
               <TrendingUp className="w-5 h-5 text-accent-400" />
               <h2 className="text-xl font-bold text-white">Trending This Week</h2>
             </div>
             <Link to="/products" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">View Catalog</Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {MOCK_PRODUCTS.slice(0, 4).map((product, i) => (
               <Link 
                 key={product.id} 
                 to={`/products/${product.id}`}
                 className="group relative aspect-[4/5] rounded-3xl overflow-hidden bg-slate-900 border border-white/10 hover:border-accent-500/50 transition-all duration-300"
               >
                 <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                 <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                   <h3 className="font-bold text-white leading-tight mb-1">{product.name}</h3>
                   <div className="flex justify-between items-center">
                     <span className="text-accent-400 font-mono font-bold">${product.price}</span>
                     <div className="w-8 h-8 rounded-full bg-white text-slate-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <ArrowRight className="w-4 h-4" />
                     </div>
                   </div>
                 </div>
               </Link>
             ))}
          </div>
        </motion.div>

        {/* 4. Community/Social Proof (Medium) */}
        <motion.div variants={itemVariants} className="md:col-span-6 bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 flex items-center justify-between group hover:bg-slate-900/80 transition-colors">
           <div>
             <div className="flex items-center space-x-1 mb-2">
               {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
             </div>
             <h3 className="text-xl font-bold text-white">Creator Community</h3>
             <p className="text-sm text-gray-400 mt-1">Join 10,000+ designers creating daily.</p>
           </div>
           <div className="flex -space-x-3">
              {[10, 11, 12, 13].map(i => (
                <img key={i} src={`https://picsum.photos/100/100?random=${i}`} className="w-12 h-12 rounded-full border-2 border-slate-900" alt="User" />
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-white">
                +10k
              </div>
           </div>
        </motion.div>

        {/* 5. Quick CTA (Medium) */}
        <motion.div variants={itemVariants} className="md:col-span-6 relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-accent-600 to-accent-500 p-8 flex items-center justify-between group">
           <div className="relative z-10">
             <h3 className="text-2xl font-bold text-slate-950 mb-1">Need Inspiration?</h3>
             <p className="text-slate-900/70 font-medium">Browse the AI gallery.</p>
           </div>
           <Link to="/design-studio" className="relative z-10 w-12 h-12 bg-slate-950 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
             <ArrowRight className="w-6 h-6 text-accent-500" />
           </Link>
           {/* Decorative circles */}
           <div className="absolute -right-10 -bottom-20 w-64 h-64 bg-white/20 rounded-full blur-2xl"></div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Home;