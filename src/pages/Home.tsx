import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../data/mockData';
import ProductCard from '../components/ProductCard';

const BANNERS = [
  {
    id: 1,
    title: "Winter Collection",
    subtitle: "STAY WARM, STAY STYLISH",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=2000",
    cta: "Explore Winter"
  },
  {
    id: 2,
    title: "Men's Premium",
    subtitle: "CRAFTED FOR EXCELLENCE",
    image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=2000",
    cta: "Shop Now"
  }
];

export default function Home() {
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const getProductsByCategory = (catId: string) => PRODUCTS.filter(p => p.category === catId).slice(0, 8);

  return (
    <div className="bg-[#f5f5f5] space-y-12 pb-24">
      {/* Hero Banner Section */}
      <section className="relative h-[40vh] md:h-[70vh] overflow-hidden">
        {BANNERS.map((banner, index) => (
          <motion.div
            key={banner.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentBanner === index ? 1 : 0 }}
            transition={{ duration: 1 }}
            className={`absolute inset-0 ${currentBanner === index ? 'z-10' : 'z-0'}`}
          >
            <Link to="/shop">
              <img 
                src={banner.image} 
                alt={banner.title}
                className="w-full h-full object-cover"
              />
            </Link>
          </motion.div>
        ))}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
          {BANNERS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentBanner(i)}
              className={`w-2 h-2 rounded-full border border-white transition-all ${currentBanner === i ? 'bg-white w-6' : 'bg-transparent'}`}
            />
          ))}
        </div>
      </section>

      {/* Shop By Collection */}
      <section className="max-w-[1440px] mx-auto px-4">
        <div className="bg-white py-3 px-6 shadow-sm mb-6 flex justify-center">
          <h2 className="text-xs uppercase tracking-[0.3em] font-black text-black">Shop By Collection</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {CATEGORIES.map((category) => (
            <Link key={category.id} to={`/shop?category=${category.id}`} className="group relative aspect-[3/2] overflow-hidden">
              <img 
                src={category.image} 
                alt={category.name}
                className="w-full h-full object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-2 text-center">
                <span className="bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-black shadow-sm">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dynamic Category Sections */}
      {CATEGORIES.slice(0, 3).map((category) => (
        <section key={category.id} className="max-w-[1440px] mx-auto px-4">
          <div className="bg-white py-3 px-6 shadow-sm mb-6 flex justify-center">
            <h2 className="text-xs uppercase tracking-[0.3em] font-black text-black">{category.name}</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {getProductsByCategory(category.id).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link to={`/shop?category=${category.id}`} className="btn-secondary px-12 py-3 text-[10px]">
              Load More
            </Link>
          </div>
        </section>
      ))}

      {/* Mid-Page Banners */}
      <section className="max-w-[1440px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/shop" className="aspect-[16/9] overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=1200" 
            alt="Fashion Selection" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
          />
        </Link>
        <Link to="/shop" className="aspect-[16/9] overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&q=80&w=1200" 
            alt="Premium Collection" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
          />
        </Link>
      </section>

      {/* About Section */}
      <section className="max-w-[1440px] mx-auto px-4 py-12">
        <div className="bg-white p-10 md:p-16 shadow-sm space-y-8">
          <div>
            <h2 className="text-[13px] font-black uppercase mb-4 tracking-wider text-black">ONLINE SHOPPING MADE EASY AT KAFI</h2>
            <p className="text-[12px] leading-relaxed text-gray-600 font-medium">
              If you would like to experience the best of online shopping for men, women and kids in India, you are at the right place. KAFI is the ultimate destination for fashion and lifestyle, being host to a wide array of merchandise including clothing, footwear, accessories, jewellery, personal care products and more. It is time to redefine your style statement with our treasure-trove of trendy items. Our online store brings you the latest in designer products straight out of fashion houses. You can shop online at KAFI from the comfort of your home and get your favourites delivered right to your doorstep.
            </p>
          </div>
          
          <div>
            <h2 className="text-[13px] font-black uppercase mb-4 tracking-wider text-black">BEST ONLINE SHOPPING SITE IN BANGLADESH FOR FASHION</h2>
            <p className="text-[12px] leading-relaxed text-gray-600 font-medium">
              Be it clothing, footwear or accessories, KAFI offers you the ideal combination of fashion and functionality for men, women and kids. You will realise that the sky is the limit when it comes to the types of outfits that you can purchase for different occasions.
            </p>
          </div>
        </div>

        {/* Find Us Section */}
        <div className="mt-16 space-y-8">
          <h2 className="text-2xl font-black text-black">Find Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-8 shadow-sm h-full">
              <h3 className="text-[14px] font-black text-black mb-3">Kafi Out-let</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed font-bold">
                Nagar Plaza, Shop No-36, Ground Floor, Fulbaria - Gulistan, Dhaka, Bangladesh, 1000
              </p>
            </div>
            
            <div className="bg-white p-8 shadow-sm h-full">
              <h3 className="text-[14px] font-black text-black mb-3">Head Office</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed font-bold">
                আদর্শ নগর, রঘুনাথপুর, ফুতুল্লা, নারায়ণগঞ্জ
              </p>
            </div>

            <div className="bg-white p-8 shadow-sm h-full">
              <h3 className="text-[14px] font-black text-black mb-3">Factory</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed font-bold">
                1st Road , Adarsh Nagar, Ragunathpur, Fatullah , Narayanganj
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Red USP Bar */}
      <div className="bg-[#e41e26] text-white py-4">
        <div className="max-w-[1440px] mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 text-[10px] font-bold uppercase tracking-widest">
          <div className="flex items-center space-x-2">
            <span>Store Pickup</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Free Delivery</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Cash On Delivery</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Secure Payment</span>
          </div>
        </div>
      </div>
    </div>
  );
}
