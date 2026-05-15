import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, ChevronLeft, CreditCard, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="pt-40 pb-40 px-6 flex flex-col items-center justify-center min-h-[80vh]">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} className="text-emerald-500" strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-display font-medium uppercase tracking-tight mb-6">Payment Successful</h1>
          <p className="text-black/40 text-sm uppercase tracking-widest mb-12">Your order #VV-76291 has been confirmed.</p>
          <button 
            onClick={() => navigate('/')} 
            className="bg-black text-white px-12 py-5 text-[10px] uppercase tracking-widest font-bold hover:bg-black/80 transition-all font-display"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-40 px-6 lg:px-12 max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Checkout Form */}
        <div>
          <button 
            onClick={() => navigate('/cart')}
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold mb-10 opacity-40"
          >
            <ChevronLeft size={14} /> Back to Bag
          </button>

          <h1 className="text-4xl font-display font-medium uppercase tracking-tight mb-12">Checkout</h1>
          
          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Contact Information */}
            <section>
              <h2 className="text-xs uppercase tracking-widest font-bold text-black/40 mb-8">Contact Information</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <input 
                    required 
                    id="email"
                    type="email" 
                    placeholder="Email Address" 
                    className="w-full border-b border-black/10 py-4 text-sm focus:outline-none focus:border-black transition-colors"
                    onChange={handleInputChange}
                  />
                  <input 
                    required 
                    id="fullName"
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full border-b border-black/10 py-4 text-sm focus:outline-none focus:border-black transition-colors"
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section>
              <h2 className="text-xs uppercase tracking-widest font-bold text-black/40 mb-8">Shipping Address</h2>
              <div className="space-y-6">
                <input 
                  required 
                  id="address"
                  type="text" 
                  placeholder="Address" 
                  className="w-full border-b border-black/10 py-4 text-sm focus:outline-none focus:border-black transition-colors"
                  onChange={handleInputChange}
                />
                <div className="grid grid-cols-2 gap-6">
                  <input 
                    required 
                    id="city"
                    type="text" 
                    placeholder="City" 
                    className="w-full border-b border-black/10 py-4 text-sm focus:outline-none focus:border-black transition-colors"
                    onChange={handleInputChange}
                  />
                  <input 
                    required 
                    id="zip"
                    type="text" 
                    placeholder="ZIP / Postal Code" 
                    className="w-full border-b border-black/10 py-4 text-sm focus:outline-none focus:border-black transition-colors"
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="text-xs uppercase tracking-widest font-bold text-black/40 mb-8 flex items-center justify-between">
                Payment Details <Lock size={12} />
              </h2>
              <div className="space-y-6">
                <div className="relative">
                  <input 
                    required 
                    id="cardNumber"
                    type="text" 
                    placeholder="Card Number" 
                    className="w-full border-b border-black/10 py-4 text-sm focus:outline-none focus:border-black transition-colors pr-10"
                    onChange={handleInputChange}
                  />
                  <CreditCard size={18} className="absolute right-0 top-4 opacity-20" strokeWidth={1} />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <input 
                    required 
                    id="expiry"
                    type="text" 
                    placeholder="MM/YY" 
                    className="w-full border-b border-black/10 py-4 text-sm focus:outline-none focus:border-black transition-colors"
                    onChange={handleInputChange}
                  />
                  <input 
                    required 
                    id="cvc"
                    type="text" 
                    placeholder="CVC" 
                    className="w-full border-b border-black/10 py-4 text-sm focus:outline-none focus:border-black transition-colors"
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </section>

            <button 
              type="submit" 
              className="w-full bg-black text-white py-6 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-black/80 transition-all flex items-center justify-center"
            >
              Confirm Order • ₹{cartTotal}
            </button>
          </form>
        </div>

        {/* Sidebar Summary */}
        <div className="hidden lg:block">
           <div className="bg-[#F9F9F9] p-10 lg:sticky lg:top-32">
              <h2 className="text-xl font-display font-medium uppercase tracking-tight mb-10">Your Order</h2>
              <div className="space-y-6 max-h-[400px] overflow-y-auto hide-scrollbar mb-10">
                {cart.map(item => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                    <img src={item.images[0]} alt={item.name} className="w-16 h-20 object-cover" />
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-tight">{item.name}</h4>
                      <p className="text-[10px] text-black/40 uppercase mt-1">Size {item.selectedSize} • Qty {item.quantity}</p>
                      <p className="text-[11px] mt-2 font-medium">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-black/5 pt-8 space-y-4">
                <div className="flex justify-between text-xs">
                  <span className="text-black/40 uppercase tracking-widest font-bold text-[10px]">Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-black/40 uppercase tracking-widest font-bold text-[10px]">Shipping</span>
                  <span className="text-emerald-600 uppercase font-bold text-[10px]">Complimentary</span>
                </div>
                <div className="pt-6 flex justify-between border-t border-black/5">
                  <span className="font-bold text-[11px] uppercase tracking-widest">Total</span>
                  <span className="font-bold text-2xl">₹{cartTotal}</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
