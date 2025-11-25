import React from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Package, Settings, LogOut, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_USER, RECENT_DESIGNS } from '../constants';

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

const Profile: React.FC = () => {
  return (
    <motion.div 
      initial="hidden" 
      animate="visible"
      variants={containerVariants}
      className="max-w-4xl mx-auto space-y-8 px-4 sm:px-6 lg:px-8"
    >
      
      {/* Header */}
      <motion.div variants={itemVariants} className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/10 flex flex-col md:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg flex-shrink-0">
          {MOCK_USER.name.charAt(0)}
        </div>
        <div className="flex-grow text-center md:text-left">
          <h1 className="text-2xl font-bold text-white">{MOCK_USER.name}</h1>
          <p className="text-gray-400">{MOCK_USER.email}</p>
        </div>
        <div className="flex flex-col items-center md:items-end w-full md:w-auto bg-slate-950/30 md:bg-transparent p-4 md:p-0 rounded-xl border border-white/5 md:border-none">
          <span className="text-xs text-gray-500 uppercase tracking-wide font-bold">Balance</span>
          <div className="flex items-center gap-2">
             <span className="text-3xl font-bold text-accent-400 drop-shadow-[0_0_8px_rgba(163,230,53,0.5)]">{MOCK_USER.credits}</span>
             <span className="text-sm font-medium text-gray-400">Credits</span>
          </div>
          <button className="mt-2 text-sm text-accent-400 font-medium hover:text-accent-300 flex items-center transition-colors">
            <Plus className="w-3 h-3 mr-1" /> Buy More
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation Sidebar */}
        <motion.div variants={itemVariants} className="space-y-2">
          <button className="w-full text-left px-4 py-3 bg-slate-900/60 backdrop-blur-sm rounded-lg shadow-md border border-white/10 font-medium text-accent-400 flex items-center border-l-4 border-l-accent-500">
            <CreditCard className="w-4 h-4 mr-3" /> Credits & Billing
          </button>
          <button className="w-full text-left px-4 py-3 bg-slate-900/60 backdrop-blur-sm rounded-lg shadow-sm border border-white/5 font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors flex items-center">
            <Package className="w-4 h-4 mr-3" /> Order History
          </button>
          <button className="w-full text-left px-4 py-3 bg-slate-900/60 backdrop-blur-sm rounded-lg shadow-sm border border-white/5 font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors flex items-center">
            <Settings className="w-4 h-4 mr-3" /> Settings
          </button>
          <button className="w-full text-left px-4 py-3 bg-red-950/30 text-red-400 rounded-lg shadow-sm border border-red-900/50 font-medium hover:bg-red-900/50 transition-colors flex items-center mt-6">
            <LogOut className="w-4 h-4 mr-3" /> Sign Out
          </button>
        </motion.div>

        {/* Content Area */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Saved Designs */}
          <motion.div variants={itemVariants} className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-white">My Saved Designs</h2>
              <Link to="/design-studio" className="text-sm text-accent-400 hover:text-accent-300 transition-colors">View Studio</Link>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
               {RECENT_DESIGNS.map(design => (
                 <div key={design.id} className="aspect-square rounded-lg overflow-hidden relative group border border-white/10">
                   <img src={design.imageUrl} alt="Design" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                     <button className="bg-accent-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full hover:bg-accent-400">
                       Apply
                     </button>
                   </div>
                 </div>
               ))}
               {/* New Design Placeholder */}
               <Link to="/design-studio" className="aspect-square rounded-lg border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-gray-500 hover:border-accent-500 hover:text-accent-500 transition-all bg-white/5 hover:bg-white/10">
                  <Plus className="w-8 h-8 mb-1" />
                  <span className="text-xs font-medium">Create New</span>
               </Link>
            </div>
          </motion.div>

          {/* Recent Orders Stub */}
          <motion.div variants={itemVariants} className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4">Recent Orders</h2>
            <div className="text-center py-8 text-gray-500">
              <Package className="w-12 h-12 mx-auto mb-3 text-gray-700" />
              <p>No orders yet. Start creating!</p>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default Profile;