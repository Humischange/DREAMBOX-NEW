import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/profile'); // Simulate login
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full bg-slate-900/60 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/10"
      >
        <div className="text-center mb-8">
           <div className="bg-gradient-to-tr from-brand-600 to-accent-500 p-3 rounded-xl inline-block mb-4 shadow-lg">
              <Sparkles className="w-8 h-8 text-slate-950" />
           </div>
           <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
           <p className="text-gray-400 mt-2">Log in to access your designs and credits</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-950/50 border border-white/10 focus:ring-2 focus:ring-accent-500 focus:border-transparent text-white placeholder-gray-500 focus:outline-none transition-all"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-950/50 border border-white/10 focus:ring-2 focus:ring-accent-500 focus:border-transparent text-white placeholder-gray-500 focus:outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-accent-500 text-slate-950 py-3 rounded-lg font-bold hover:bg-accent-400 transition-all shadow-[0_0_20px_rgba(132,204,22,0.3)] hover:shadow-[0_0_30px_rgba(132,204,22,0.4)]"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-accent-400 font-semibold hover:text-accent-300 hover:underline">
            Create Free Account
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;