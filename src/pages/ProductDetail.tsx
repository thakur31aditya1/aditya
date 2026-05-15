import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ShoppingBag, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-40 text-center h-screen">
        <h1 className="text-2xl font-display uppercase">Product Not Found</h1>
        <button onClick={() => navigate('/')} className="mt-6 underline uppercase text-xs tracking-widest">Back to Home</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div className="pt-24 pb-20">
      <div className="px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold mb-10 opacity-40 hover:opacity-100 transition-opacity"
        >
          <ChevronLeft size={14} /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[3/4] bg-[#F5F5F3] overflow-hidden"
            >
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
               <div className="aspect-[3/4] bg-[#F5F5F3] overflow-hidden grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                  <img src={product.images[0]} alt="view 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
               </div>
               <div className="aspect-[3/4] bg-[#F5F5F3] overflow-hidden grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                  <img src={product.images[0]} alt="view 3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
               </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-start pt-4">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-black/40 mb-4">
              {product.category} / {product.subcategory}
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-medium uppercase tracking-tight mb-6">
              {product.name}
            </h1>
            <p className="text-2xl font-display mb-10">₹{product.price}</p>
            
            <div className="mb-12">
              <div className="flex justify-between items-center mb-4">
                <p className="text-[10px] uppercase font-bold tracking-widest">Select Size</p>
                <button className="text-[10px] uppercase font-bold tracking-widest underline opacity-40 hover:opacity-100 transition-opacity">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-4">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-14 h-14 flex items-center justify-center border text-xs font-medium uppercase tracking-widest transition-all",
                      selectedSize === size 
                        ? "border-black bg-black text-white" 
                        : "border-black/10 hover:border-black"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={cn(
                "w-full py-5 flex items-center justify-center gap-3 text-xs uppercase tracking-widest font-bold transition-all mb-8",
                selectedSize 
                  ? "bg-black text-white hover:bg-black/80" 
                  : "bg-black/10 text-black/40 cursor-not-allowed"
              )}
            >
              <ShoppingBag size={16} /> Add to Bag
            </button>

            <div className="border-t border-black/5 pt-8 space-y-6">
              <p className="text-sm text-black/60 leading-relaxed font-light">
                {product.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#F9F9F9] rounded-full flex items-center justify-center">
                    <Truck size={18} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest mb-1">Shipping</p>
                    <p className="text-[10px] text-black/40 uppercase">2-4 Business Days</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#F9F9F9] rounded-full flex items-center justify-center">
                    <RotateCcw size={18} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest mb-1">Returns</p>
                    <p className="text-[10px] text-black/40 uppercase">30 Day Returns</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#F9F9F9] rounded-full flex items-center justify-center">
                    <ShieldCheck size={18} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest mb-1">Authentic</p>
                    <p className="text-[10px] text-black/40 uppercase">100% Certified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed bottom-10 right-10 z-[100] bg-black text-white p-6 flex items-center gap-6 shadow-2xl"
          >
            <img src={product.images[0]} alt="added" className="w-12 h-16 object-cover" />
            <div>
              <p className="text-xs uppercase tracking-widest font-bold mb-1">Added to bag</p>
              <p className="text-[10px] opacity-60 uppercase">{product.name} (Size {selectedSize})</p>
            </div>
            <button onClick={() => navigate('/cart')} className="bg-white text-black text-[10px] uppercase tracking-widest font-bold px-4 py-3 ml-4 hover:bg-white/80 transition-all">
              Checkout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductDetail;
