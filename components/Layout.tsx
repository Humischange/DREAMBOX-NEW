import React, { useState, useEffect } from 'react';
import { Link, useLocation, useOutlet } from 'react-router-dom';
import { Menu, ShoppingBag, User, Home, Palette, X, Sparkles, Plus } from 'lucide-react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { MOCK_USER } from '../constants';

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const currentOutlet = useOutlet();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Products', path: '/products', icon: ShoppingBag },
    { name: 'AI Studio', path: '/design-studio', icon: Palette },
  ];

  // Page Transition Variants
  const pageVariants: Variants = {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.99,
      filter: 'blur(8px)',
    },
    enter: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.4,
        ease: [0.25, 1, 0.5, 1], // Cubic bezier for smoothness
        staggerChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.99,
      filter: 'blur(8px)',
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      
      {/* Ambient Background Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-900/20 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-accent-900/10 rounded-full blur-[100px] animate-float-delayed"></div>
      </div>

      {/* Floating Header */}
      <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "circOut" }}
          className={`
            flex items-center justify-between px-2 py-2 rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
            ${scrolled || isMenuOpen ? 'w-full max-w-5xl bg-slate-900/70 border-white/10 backdrop-blur-xl shadow-2xl' : 'w-full max-w-4xl bg-slate-900/40 border-white/5 backdrop-blur-md'}
        `}>
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 pl-4 group">
            <div className="relative">
              <div className="absolute inset-0 bg-accent-500 rounded-lg blur opacity-40 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-slate-900 p-2 rounded-lg border border-white/10 group-hover:border-accent-500/50 transition-colors">
                <Sparkles className="w-5 h-5 text-accent-400" />
              </div>
            </div>
            <span className="font-bold text-lg tracking-tight hidden sm:block">DreamBox</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center bg-slate-950/30 rounded-full px-2 py-1 border border-white/5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-slate-950 bg-accent-500 shadow-[0_0_15px_rgba(163,230,53,0.3)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2 pr-2">
            
            {/* Credits Pill */}
            <Link to="/buy-credits" className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-800/50 border border-white/5 hover:border-accent-500/30 transition-all group">
              <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></div>
              <span className="text-sm font-mono text-gray-300 group-hover:text-white">{MOCK_USER.credits} CR</span>
            </Link>

            {/* Profile */}
            <Link to="/profile" className={`p-2 rounded-full transition-all ${isActive('/profile') ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <User className="w-5 h-5" />
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-accent-500 rounded-full border-2 border-slate-900"></span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-full bg-white/5 border border-white/5 text-gray-300 active:scale-95 transition-transform"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-x-0 top-24 mx-4 p-4 z-40 bg-slate-900/90 backdrop-blur-2xl rounded-3xl border border-white/10 origin-top`}
          >
            <div className="grid grid-cols-2 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all ${
                    isActive(link.path)
                      ? 'bg-accent-500 text-slate-950 border-accent-400'
                      : 'bg-white/5 border-white/5 text-gray-400'
                  }`}
                >
                  <link.icon className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">{link.name}</span>
                </Link>
              ))}
              <Link
                 to="/profile"
                 onClick={() => setIsMenuOpen(false)}
                 className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white/5 border border-white/5 text-gray-400"
              >
                 <User className="w-6 h-6 mb-2" />
                 <span className="text-sm font-medium">Profile</span>
              </Link>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center px-2">
               <span className="text-sm text-gray-400">Available Credits</span>
               <span className="font-mono text-accent-400 font-bold">{MOCK_USER.credits}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content with Page Transition Wrapper */}
      <main className="flex-grow pt-28 pb-20 z-10">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="w-full h-full"
          >
            {currentOutlet}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
};

export default Layout;