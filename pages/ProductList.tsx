import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, Search } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { MOCK_PRODUCTS } from '../constants';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.08 } 
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 60 } 
  }
};

const ProductList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Apparel', 'Home & Living', 'Accessories', 'Wall Art'];

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
    >
      {/* Header */}
      <motion.div variants={cardVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Product Catalog</h1>
          <p className="text-gray-400 mt-1">Choose a high-quality base for your AI creations.</p>
        </div>
        
        <div className="flex items-center space-x-2 w-full md:w-auto">
           <div className="relative flex-grow md:flex-grow-0">
             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
             <input 
               type="text" 
               placeholder="Search products..." 
               className="pl-9 pr-4 py-2 bg-slate-900/80 border border-white/10 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent focus:outline-none w-full md:w-64 text-white placeholder-gray-600"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <button className="p-2 border border-white/10 bg-slate-900/80 rounded-lg hover:bg-white/5 text-gray-400 flex-shrink-0">
             <SlidersHorizontal className="w-5 h-5" />
           </button>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div variants={cardVariants} className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar pb-2">
        <div className="flex gap-2 min-w-max">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat 
                  ? 'bg-accent-500 text-slate-950 font-bold' 
                  : 'bg-slate-900/50 border border-white/10 text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <motion.div key={product.id} variants={cardVariants}>
            <Link to={`/products/${product.id}`} className="group flex flex-col h-full bg-slate-900/50 backdrop-blur rounded-xl shadow-lg border border-white/5 overflow-hidden hover:border-accent-500/30 transition-all duration-300">
              <div className="aspect-[4/5] bg-slate-800/50 relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                <button className="absolute bottom-4 right-4 bg-accent-500 text-slate-950 text-xs font-bold px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg">
                  Customize
                </button>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-gray-100 text-lg mb-1 group-hover:text-accent-400 transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{product.category}</p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-xl font-bold text-white">${product.price.toFixed(2)}</span>
                  <span className="text-xs text-gray-400">Base Price</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {filteredProducts.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <div className="inline-block p-4 bg-slate-900 rounded-full mb-4 border border-white/10">
            <Filter className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="text-lg font-medium text-white">No products found</h3>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ProductList;