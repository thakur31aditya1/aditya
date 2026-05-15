import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-40 px-6 text-center flex flex-col items-center justify-center h-[70vh]">
        <div className="w-20 h-20 bg-[#F9F9F9] rounded-full flex items-center justify-center mb-8">
          <ShoppingBag size={32} strokeWidth={1} className="opacity-20" />
        </div>
        <h1 className="text-4xl font-display font-medium uppercase tracking-tight mb-6">Your Bag is Empty</h1>
        <p className="text-black/40 text-sm uppercase tracking-widest mb-10 max-w-xs">Look like you haven't added anything to your bag yet.</p>
        <Link 
          to="/category/Women" 
          className="bg-black text-white px-12 py-5 text-[10px] uppercase tracking-widest font-bold hover:bg-black/80 transition-all"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-40 px-6 lg:px-12 max-w-screen-xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-display font-medium uppercase tracking-tight mb-16">
        Your Bag <span className="text-black/20 italic">({cart.length})</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-12">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div 
                key={`${item.id}-${item.selectedSize}`}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex gap-8 pb-12 border-b border-black/5 last:border-b-0"
              >
                <div className="w-28 sm:w-40 aspect-[3/4] bg-[#F5F5F3] overflow-hidden">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-sm font-medium uppercase tracking-tight mb-1">{item.name}</h3>
                      <p className="text-[10px] uppercase tracking-widest text-black/40">{item.subcategory} • Size {item.selectedSize}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                      className="p-2 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="mt-auto flex justify-between items-center">
                    <div className="flex items-center border border-black/10">
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                        className="p-3 hover:bg-black hover:text-white transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-10 text-center text-xs font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                        className="p-3 hover:bg-black hover:text-white transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="text-sm font-medium">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-32 h-fit bg-[#F9F9F9] p-10">
          <h2 className="text-xl font-display font-medium uppercase tracking-tight mb-10">Order Summary</h2>
          
          <div className="space-y-6 mb-10">
            <div className="flex justify-between text-sm">
              <span className="text-black/40 uppercase tracking-widest text-[10px] font-bold">Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-black/40 uppercase tracking-widest text-[10px] font-bold">Shipping</span>
              <span className="text-emerald-600 uppercase font-bold text-[10px]">Calculated at checkout</span>
            </div>
            <div className="border-t border-black/5 pt-6 flex justify-between">
              <span className="font-bold text-xs uppercase tracking-widest">Total</span>
              <span className="font-bold text-xl">₹{cartTotal}</span>
            </div>
          </div>

          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-black text-white py-5 flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest font-bold hover:bg-black/80 transition-all"
          >
            Go to Checkout <ArrowRight size={14} />
          </button>
          
          <p className="text-[9px] uppercase tracking-widest text-center mt-6 text-black/40 leading-relaxed font-medium">
            Taxes and duties calculated based on your shipping address.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
