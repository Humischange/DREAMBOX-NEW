import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_PRODUCTS } from '../constants';

const Cart: React.FC = () => {
  // Mock Cart Items
  const cartItems = [
    {
      id: 'c1',
      product: MOCK_PRODUCTS[0],
      quantity: 1,
      size: 'L',
      price: 45.00
    },
    {
      id: 'c2',
      product: MOCK_PRODUCTS[2],
      quantity: 2,
      price: 15.00
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-grow space-y-4">
          {cartItems.map((item, i) => (
            <motion.div 
              key={item.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900/60 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/10 flex gap-4"
            >
              <div className="w-24 h-24 bg-slate-800 rounded-lg overflow-hidden flex-shrink-0">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover opacity-90" />
              </div>
              
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                   <div>
                     <h3 className="font-semibold text-white line-clamp-1">{item.product.name}</h3>
                     {item.size && <p className="text-sm text-gray-400">Size: {item.size}</p>}
                     <p className="text-xs text-accent-400 mt-1">Custom Design Applied</p>
                   </div>
                   <button className="text-gray-500 hover:text-red-400 transition-colors p-1">
                     <Trash2 className="w-5 h-5" />
                   </button>
                </div>
                
                <div className="flex justify-between items-center mt-2">
                   <div className="flex items-center border border-white/10 rounded-lg bg-slate-950/50">
                     <button className="px-3 py-1 text-gray-400 hover:text-white hover:bg-white/10 border-r border-white/10 rounded-l-lg">-</button>
                     <span className="px-3 py-1 text-sm font-medium text-white min-w-[2rem] text-center">{item.quantity}</span>
                     <button className="px-3 py-1 text-gray-400 hover:text-white hover:bg-white/10 border-l border-white/10 rounded-r-lg">+</button>
                   </div>
                   <span className="font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full lg:w-80 flex-shrink-0"
        >
          <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-xl shadow-xl border border-white/10 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-white mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between font-bold text-white text-lg">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="bg-accent-500/10 text-accent-400 border border-accent-500/20 p-3 rounded-lg text-sm mb-6 flex items-center">
              <span className="mr-2">🎁</span> You'll earn <strong>50 AI Credits</strong> with this order!
            </div>

            <button className="w-full bg-accent-500 text-slate-950 py-3 rounded-xl font-bold hover:bg-accent-400 transition-colors shadow-lg shadow-accent-500/20 flex items-center justify-center">
              Checkout <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Cart;