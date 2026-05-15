import React, { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/common/ProductCard';

const Category = () => {
  const { gender } = useParams();
  const [searchParams] = useSearchParams();
  const filter = searchParams.get('filter');

  const filteredProducts = useMemo(() => {
    let result = products;
    if (gender) {
      result = result.filter(p => p.category === gender);
    }
    if (filter === 'new') {
      result = result.filter(p => p.isNew);
    }
    return result;
  }, [gender, filter]);

  const title = gender ? `${gender}'s Collection` : 'All Products';

  return (
    <div className="pt-32 pb-20 px-6 lg:px-12 max-w-screen-2xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-medium uppercase tracking-tight mb-4">
            {title}
          </h1>
          <p className="text-black/40 text-sm uppercase tracking-widest">
            {filteredProducts.length} items found
          </p>
        </div>
        
        <div className="flex items-center gap-4 border-b border-black pb-2 px-1 cursor-pointer">
          <SlidersHorizontal size={16} />
          <span className="text-[10px] uppercase font-bold tracking-widest">Filter & Sort</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-40 text-center">
          <p className="text-black/40 uppercase tracking-widest text-sm">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default Category;
