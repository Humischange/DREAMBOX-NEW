import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ShoppingBag, 
  Rotate3D, 
  Palette, 
  ChevronLeft,
  Share2,
  Box,
  Truck
} from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_PRODUCTS, RECENT_DESIGNS } from '../constants';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const [selectedDesign, setSelectedDesign] = useState<string | null>(null);
  const [is3DLoading, setIs3DLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');

  useEffect(() => {
    const timer = setTimeout(() => setIs3DLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!product) return <div>Product not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      
      {/* Back Nav (Desktop) */}
      <div className="fixed top-24 left-4 z-40 hidden xl:block">
         <Link to="/products" className="p-3 bg-slate-900/50 backdrop-blur border border-white/10 rounded-full text-gray-400 hover:text-white hover:border-white/30 transition-all group">
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
         </Link>
      </div>

       {/* Back Nav (Mobile) */}
       <div className="xl:hidden px-4 mb-4">
         <Link to="/products" className="inline-flex items-center text-gray-400 hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" /> Back to Catalog
         </Link>
      </div>

      <div className="flex flex-col lg:flex-row">
        
        {/* Left: Immersive Visual (Sticky) */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-[60%] lg:h-screen lg:sticky lg:top-0 bg-slate-900 relative overflow-hidden flex items-center justify-center p-4 md:p-8 lg:p-20"
        >
           {/* Background Atmosphere */}
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800/30 to-slate-950"></div>
           
           <div className="relative w-full max-w-2xl aspect-square z-10 animate-fade-in-up">
              {/* 3D Viewer Container */}
              <div id="zakeke-product-viewer" className="w-full h-full relative group">
                {is3DLoading ? (
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 border border-white/10 rounded-full flex items-center justify-center animate-pulse">
                         <Box className="w-8 h-8 text-gray-500" />
                      </div>
                   </div>
                ) : (
                   <motion.div 
                     initial={{ scale: 0.9, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     className="relative w-full h-full transition-transform duration-700 hover:scale-105"
                   >
                      <img 
                        src={product.image} 
                        alt="Product Base" 
                        className="w-full h-full object-contain drop-shadow-2xl" 
                      />
                      {selectedDesign && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-multiply opacity-90">
                           <img src={selectedDesign} className="w-[40%] object-contain" alt="Overlay" />
                        </div>
                      )}
                   </motion.div>
                )}
                
                {/* Floating Controls */}
                <div className="absolute bottom-4 lg:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 lg:translate-y-4 lg:group-hover:translate-y-0">
                   <button className="px-4 py-2 bg-white/10 backdrop-blur rounded-full text-sm font-medium hover:bg-white/20 transition-colors flex items-center">
                     <Rotate3D className="w-4 h-4 mr-2" /> 360° View
                   </button>
                </div>
              </div>
           </div>
        </motion.div>

        {/* Right: Scrollable Details */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full lg:w-[40%] bg-slate-950 border-l border-white/5 min-h-screen p-6 lg:p-12 flex flex-col pt-6 lg:pt-32"
        >
           
           <div className="mb-auto space-y-8">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-accent-400 font-mono text-sm tracking-wider uppercase border border-accent-500/20 px-2 py-1 rounded bg-accent-500/5">
                    {product.category}
                  </span>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">{product.name}</h1>
                <p className="text-2xl md:text-3xl font-light text-gray-200">${product.price}</p>
              </div>

              {/* Design Selector */}
              <div>
                 <label className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3 block">Select Artwork</label>
                 <div className="grid grid-cols-4 gap-3">
                    <button 
                       onClick={() => setSelectedDesign(null)}
                       className={`aspect-square rounded-xl border-2 flex items-center justify-center transition-all ${!selectedDesign ? 'border-accent-500 bg-accent-500/10' : 'border-white/10 hover:border-white/30'}`}
                    >
                       <span className="text-xs text-gray-400">Base</span>
                    </button>
                    {RECENT_DESIGNS.map(design => (
                       <button
                         key={design.id}
                         onClick={() => setSelectedDesign(design.imageUrl)}
                         className={`aspect-square rounded-xl border-2 overflow-hidden transition-all ${selectedDesign === design.imageUrl ? 'border-accent-500' : 'border-white/10 hover:border-white/30'}`}
                       >
                         <img src={design.imageUrl} className="w-full h-full object-cover" alt="art" />
                       </button>
                    ))}
                    <Link to="/design-studio" className="aspect-square rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-gray-500 hover:text-accent-400 hover:border-accent-400 transition-all">
                       <Palette className="w-5 h-5 mb-1" />
                       <span className="text-[10px] uppercase font-bold">New</span>
                    </Link>
                 </div>
              </div>

              {/* Size Selector */}
              <div>
                 <label className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3 block">Size</label>
                 <div className="flex gap-3">
                    {['S', 'M', 'L', 'XL', '2XL'].map(size => (
                       <button 
                         key={size}
                         onClick={() => setSelectedSize(size)}
                         className={`w-12 h-12 rounded-lg font-medium transition-all ${
                            selectedSize === size 
                            ? 'bg-white text-slate-950' 
                            : 'bg-slate-900 border border-white/10 text-gray-400 hover:border-white/40'
                         }`}
                       >
                          {size}
                       </button>
                    ))}
                 </div>
              </div>

              <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5 space-y-3">
                 <div className="flex items-center text-sm text-gray-400">
                    <Truck className="w-4 h-4 mr-3 text-brand-400" />
                    <span>Free shipping on orders over $100</span>
                 </div>
                 <div className="flex items-center text-sm text-gray-400">
                    <Box className="w-4 h-4 mr-3 text-brand-400" />
                    <span>Printed in US & Europe</span>
                 </div>
              </div>
           </div>

           {/* Sticky Bottom Actions on Mobile, static on desktop */}
           <div className="sticky bottom-0 bg-slate-950/80 backdrop-blur-xl py-6 -mx-6 px-6 border-t border-white/5 lg:relative lg:bg-transparent lg:border-none lg:p-0 mt-8">
              <button className="w-full py-4 bg-accent-500 hover:bg-accent-400 text-slate-950 font-bold text-lg rounded-xl transition-all active:scale-[0.98] shadow-[0_0_20px_rgba(163,230,53,0.3)] flex items-center justify-center">
                 <ShoppingBag className="w-5 h-5 mr-2" /> Add to Cart - ${product.price}
              </button>
           </div>

        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;