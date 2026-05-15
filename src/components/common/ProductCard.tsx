import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { Product } from '../../types';
import { cn } from '../../lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }}
      className={cn("group cursor-pointer", className)}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F3]">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          
          {/* Status Badges */}
          <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
            {product.isNew && (
              <span className="text-[9px] uppercase font-bold tracking-[0.2em] bg-white text-black px-3 py-1.5 shadow-sm">
                New Arrival
              </span>
            )}
            {product.isTrending && (
              <span className="text-[9px] uppercase font-bold tracking-[0.2em] bg-black text-white px-3 py-1.5">
                Trending
              </span>
            )}
          </div>
          
          {/* Interaction Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 flex items-center justify-center">
             <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 flex items-center justify-center">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full shadow-2xl">
                   <Plus size={20} strokeWidth={1.5} />
                </div>
             </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-white/80 backdrop-blur-md border-t border-black/5">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-center text-black">Quick View</p>
          </div>
        </div>
        
        <div className="mt-8">
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="text-[13px] font-medium text-white group-hover:text-gold transition-colors uppercase tracking-[0.1em]">
              {product.name}
            </h3>
            <p className="text-[13px] font-medium text-gold">₹{product.price}</p>
          </div>
          <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold">
            {product.subcategory}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
