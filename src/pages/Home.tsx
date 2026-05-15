import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Quote, Star, Instagram } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/common/ProductCard';

const testimonials = [
  {
    name: "Alexandra M.",
    role: "Fashion Stylist",
    content: "The quality of the wool overcoat is beyond my expectations. Onyx Atelier has become my go-to for timeless staples.",
    rating: 5
  },
  {
    name: "James L.",
    role: "Architect",
    content: "Minimalism done right. The fit of the trousers is perfect, and the attention to detail is evident in every stitch.",
    rating: 5
  },
  {
    name: "Sarah K.",
    role: "Art Director",
    content: "Exceptional service and even better products. The silk evening dress is a showstopper. Highly recommend!",
    rating: 5
  },
  {
    name: "Marcus T.",
    role: "Creative Lead",
    content: "Finally, a brand that balances premium aesthetics with sustainable practices. The cashmere knit is incredibly soft.",
    rating: 5
  }
];

const Home = () => {
  const featured = products.filter(p => p.isTrending).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section with Video */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover scale-105"
          >
            <source src="https://player.vimeo.com/external/494251912.hd.mp4?s=33246eb55f464010839e5309d9c2282200f6b3b5&profile_id=175" type="video/mp4" />
            {/* Fallback to user provided link if direct access works */}
            <source src="https://www.pexels.com/download/video/6540384/" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <motion.p 
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.8em" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[10px] md:text-xs uppercase font-bold mb-8 text-gold-light"
          >
            ONYX ATELIER BRUXELLES
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-[11rem] font-display font-semibold tracking-tighter mb-12 leading-[0.75] uppercase"
          >
            Style <br /> <span className="editorial-text italic text-white group-hover:text-gold transition-colors duration-700">Confidence</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-10"
          >
            <Link 
              to="/shop" 
              className="group relative overflow-hidden bg-gold text-dark px-16 py-6 text-[10px] uppercase tracking-[0.3em] font-bold transition-all hover:bg-gold-light"
            >
              <span className="relative z-10">Shop Now</span>
            </Link>
            <Link 
              to="/category/Women" 
              className="group text-white text-[10px] uppercase tracking-[0.3em] font-bold border-b border-gold/40 pb-2 hover:border-gold transition-all flex items-center gap-3"
            >
              The Collection <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
          <span className="text-white/40 text-[9px] uppercase tracking-[0.3em] font-medium">Scroll</span>
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="py-40 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold mb-6 block">The Atelier Selects</span>
            <h2 className="text-4xl md:text-6xl font-display font-semibold uppercase tracking-tight leading-none">Cinematic <span className="editorial-text italic text-white underline underline-offset-[12px] decoration-gold/20">Essentials</span></h2>
          </div>
          <Link to="/shop" className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold border-b border-gold pb-2 hover:border-gold-light transition-all text-gold">
            The Full edit <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-20 text-white">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Full Width Video Section */}
      <section className="py-20 relative bg-dark">
         <div className="relative h-[90vh] w-full overflow-hidden">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover grayscale opacity-50"
            >
              <source src="https://player.vimeo.com/external/372551460.sd.mp4?s=d00af41c888d3edba8b24a3c10b7cd8014582f3d&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-dark/40 flex flex-col items-center justify-center text-white px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-gold mb-10 block">Autumn Series</span>
                <h2 className="text-5xl md:text-8xl font-display font-bold mb-12 uppercase tracking-tighter italic">Confidence <br /> <span className="text-gold">Reimagined</span></h2>
                <Link to="/shop" className="bg-gold text-dark px-14 py-5 text-[10px] uppercase tracking-widest font-bold hover:bg-gold-light transition-all shadow-2xl">
                  Shop the Series
                </Link>
              </motion.div>
            </div>
         </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-40 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold mb-6 block">New At ONYX</span>
            <h2 className="text-4xl md:text-6xl font-display font-semibold uppercase tracking-tight leading-none text-white">Shadow <span className="editorial-text italic text-white/80">Arrivals</span></h2>
          </div>
          <Link to="/shop" className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold border-b border-gold pb-2 hover:border-gold-light transition-all text-gold">
            Discover New <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-20">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-40 bg-dark-muted px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-32">
            <span className="text-[10px] uppercase tracking-[0.6em] text-gold font-bold mb-8 block font-display">Elite Circle</span>
            <h2 className="text-4xl md:text-7xl font-display font-semibold uppercase tracking-tight mb-10 text-white">Voices of <span className="editorial-text italic text-gold">ONYX</span></h2>
            <div className="w-24 h-[1px] bg-gold/30 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="bg-dark p-12 flex flex-col h-full border border-white/5 hover:border-gold/20 transition-all duration-500 group shadow-2xl"
              >
                <div className="flex gap-2 mb-10">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={10} fill="currentColor" strokeWidth={0} className="text-gold transition-transform duration-500 group-hover:scale-125" />
                  ))}
                </div>
                <div className="relative mb-12">
                   <Quote className="absolute -top-6 -left-6 text-gold/10 transition-colors duration-500 group-hover:text-gold/20" size={64} />
                   <p className="text-sm leading-loose text-white/50 font-light italic relative z-10 group-hover:text-white transition-colors">"{t.content}"</p>
                </div>
                <div className="mt-auto pt-10 border-t border-white/5">
                  <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-2 text-white group-hover:text-gold transition-colors">{t.name}</h4>
                  <p className="text-[9px] uppercase tracking-[0.4em] text-gold/40 font-bold">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram/Social Glimpse */}
      <section className="py-40 bg-dark">
         <div className="text-center px-6 mb-32">
            <h2 className="text-4xl font-display font-semibold uppercase mb-6 text-white">Follow the <span className="editorial-text italic text-gold">Elite</span></h2>
            <p className="text-[10px] uppercase tracking-[0.5em] text-gold/40 font-bold">@onyx.atelier.official</p>
         </div>
         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-[500px]">
             {[ 
               "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
               "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=600",
               "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=600",
               "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
               "https://images.unsplash.com/photo-1539109132382-3bf1551874e9?auto=format&fit=crop&q=80&w=600",
               "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&q=80&w=600"
             ].map((img, idx) => (
               <div key={idx} className="relative group overflow-hidden border-r border-white/5 last:border-0">
                  <img src={img} alt="social" className="w-full h-full object-cover transition-transform duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Instagram size={24} className="text-white scale-150" strokeWidth={1} />
                  </div>
               </div>
             ))}
         </div>
      </section>
    </div>
  );
};

export default Home;
