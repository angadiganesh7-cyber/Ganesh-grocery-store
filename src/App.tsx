/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  ShoppingBasket, 
  Search, 
  MapPin, 
  Phone, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  Clock, 
  ShieldCheck, 
  Truck, 
  ArrowRight,
  Plus,
  Minus,
  Heart,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Category, Testimonial } from './types';

const CATEGORIES: Category[] = [
  { id: '1', name: 'Fruits & Veggies', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=300&q=80', itemCount: 120 },
  { id: '2', name: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1550583724-125581f77833?auto=format&fit=crop&w=300&q=80', itemCount: 85 },
  { id: '3', name: 'Staples', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80', itemCount: 240 },
  { id: '4', name: 'Beverages', image: 'https://images.unsplash.com/photo-1625772290748-39126d832614?auto=format&fit=crop&w=300&q=80', itemCount: 150 },
  { id: '5', name: 'Snacks', image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bb087?auto=format&fit=crop&w=300&q=80', itemCount: 110 },
  { id: '6', name: 'Meat & Fish', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=300&q=80', itemCount: 65 },
];

const BESTSELLERS: Product[] = [
  { id: 'p1', name: 'Organic Bananas', price: 0.99, originalPrice: 1.49, image: 'https://images.unsplash.com/photo-1603833665858-e81b1c7e4460?auto=format&fit=crop&w=400&q=80', category: 'Fruits', unit: '1 kg', rating: 4.8, reviews: 124, isFresh: true },
  { id: 'p2', name: 'Fresh Whole Milk', price: 3.49, image: 'https://images.unsplash.com/photo-1563636619-e9107da4a1bb?auto=format&fit=crop&w=400&q=80', category: 'Dairy', unit: '1 L', rating: 4.9, reviews: 89 },
  { id: 'p3', name: 'Red Bell Peppers', price: 2.99, originalPrice: 3.99, image: 'https://images.unsplash.com/photo-1566244015250-300548bb1383?auto=format&fit=crop&w=400&q=80', category: 'Veggies', unit: '500g', rating: 4.7, reviews: 56, isFresh: true },
  { id: 'p4', name: 'Greek Yogurt', price: 4.99, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80', category: 'Dairy', unit: '500g', rating: 4.8, reviews: 210 },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: 'Sarah Jenkins', role: 'Working Professional', content: "The 30-minute delivery is a lifesaver. Everything arrives fresher than what I'd pick myself!", avatar: 'https://i.pravatar.cc/150?u=sarah' },
  { id: 't2', name: 'David Chen', role: 'Home Cook', content: "Best quality staples in the neighborhood. Their subscription basket saves me $50 every month.", avatar: 'https://i.pravatar.cc/150?u=david' },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      {/* Top Bar - Trust & Contact */}
      <div className="bg-stone-900 text-stone-100 py-2 px-4 text-xs md:text-sm flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><MapPin size={14} className="text-green-400" /> 123 Fresh St, Downtown</span>
          <span className="hidden md:flex items-center gap-1"><Clock size={14} className="text-green-400" /> Open: 7 AM - 11 PM</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:+1234567890" className="flex items-center gap-1 hover:text-green-400 transition-colors">
            <Phone size={14} /> (123) 456-7890
          </a>
          <span className="hidden sm:inline text-stone-400">Free delivery on orders above $30</span>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/80 backdrop-blur-md py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2 hover:bg-stone-100 rounded-full lg:hidden"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-1 cursor-pointer">
              <div className="bg-green-600 p-1.5 rounded-lg">
                <ShoppingBasket className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-stone-900">Fresh<span className="text-green-600">Cart</span></span>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-2xl relative">
            <input 
              type="text" 
              placeholder="Search for fresh fruits, milk, staples..." 
              className="w-full pl-10 pr-4 py-2.5 bg-stone-100 border-none rounded-full focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium hover:bg-stone-100 rounded-full transition-colors">
              Login
            </button>
            <button className="relative p-2.5 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all shadow-lg shadow-green-200">
              <ShoppingBasket size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-white z-[70] p-6 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-bold">Menu</span>
                <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
              </div>
              <nav className="space-y-6">
                {['Home', 'Categories', 'Offers', 'Subscription', 'My Orders', 'About Us'].map((item) => (
                  <a key={item} href="#" className="block text-lg font-medium text-stone-700 hover:text-green-600 transition-colors">{item}</a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-green-50 py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-6">
                🚀 30-Minute Delivery in Downtown
              </span>
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-stone-900">
                Freshness <br /> 
                <span className="text-green-600">Delivered</span> to <br />
                Your Door.
              </h1>
              <p className="text-lg text-stone-600 mb-8 max-w-md">
                Get farm-fresh groceries, daily essentials, and organic produce delivered in minutes. Quality you can trust, prices you'll love.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-green-600 text-white rounded-full font-bold text-lg hover:bg-green-700 transition-all shadow-xl shadow-green-200 flex items-center justify-center gap-2">
                  Shop Now <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 bg-white text-stone-900 border border-stone-200 rounded-full font-bold text-lg hover:bg-stone-50 transition-all flex items-center justify-center gap-2">
                  Visit Store
                </button>
              </div>
              
              <div className="mt-12 flex items-center gap-8">
                <div>
                  <div className="text-2xl font-bold">15k+</div>
                  <div className="text-sm text-stone-500">Happy Customers</div>
                </div>
                <div className="w-px h-10 bg-stone-200" />
                <div>
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-sm text-stone-500">Daily Deliveries</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" 
                  alt="Fresh Groceries" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 border border-stone-100">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Star className="text-orange-500 fill-orange-500" size={20} />
                </div>
                <div>
                  <div className="font-bold">4.9/5 Rating</div>
                  <div className="text-xs text-stone-500">Based on 2k+ reviews</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Trust Signals */}
        <section className="py-12 bg-white border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Truck className="text-green-600" />, title: 'Fast Delivery', desc: 'Within 30 mins' },
              { icon: <ShieldCheck className="text-green-600" />, title: '100% Organic', desc: 'Farm to table' },
              { icon: <Clock className="text-green-600" />, title: '7 AM - 11 PM', desc: 'Open everyday' },
              { icon: <Star className="text-green-600" />, title: 'Best Prices', desc: 'Guaranteed savings' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center md:flex-row md:text-left gap-4">
                <div className="p-3 bg-green-50 rounded-2xl">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-stone-900">{item.title}</h3>
                  <p className="text-sm text-stone-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-20 max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Shop by Category</h2>
              <p className="text-stone-500">Explore our wide range of fresh products</p>
            </div>
            <button className="text-green-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ChevronRight size={20} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {CATEGORIES.map((cat) => (
              <motion.div 
                key={cat.id}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <div className="aspect-square rounded-3xl overflow-hidden mb-4 bg-stone-200 relative">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                </div>
                <h3 className="font-bold text-center group-hover:text-green-600 transition-colors">{cat.name}</h3>
                <p className="text-xs text-stone-400 text-center">{cat.itemCount} Items</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bestsellers Section */}
        <section className="py-20 bg-stone-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-bold mb-2">Daily Bestsellers</h2>
                <p className="text-stone-500">Top picks from our community this week</p>
              </div>
              <div className="flex gap-2">
                {['All', 'Fruits', 'Dairy', 'Veggies'].map((tab) => (
                  <button key={tab} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${tab === 'All' ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-white text-stone-600 hover:bg-stone-50'}`}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BESTSELLERS.map((product) => (
                <motion.div 
                  key={product.id}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all relative group border border-transparent hover:border-green-100"
                >
                  {product.originalPrice && (
                    <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                      SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </div>
                  )}
                  <button className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-stone-400 hover:text-red-500 transition-colors shadow-sm">
                    <Heart size={18} />
                  </button>
                  
                  <div className="aspect-square rounded-2xl overflow-hidden mb-4 bg-stone-50">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-orange-400">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-bold text-stone-900">{product.rating}</span>
                      <span className="text-[10px] text-stone-400">({product.reviews})</span>
                    </div>
                    <h3 className="font-bold text-stone-900 group-hover:text-green-600 transition-colors">{product.name}</h3>
                    <p className="text-xs text-stone-400">{product.unit}</p>
                    
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-stone-900">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-stone-400 line-through">${product.originalPrice}</span>
                        )}
                      </div>
                      <button 
                        onClick={() => setCartCount(prev => prev + 1)}
                        className="p-2 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Offers Banner */}
        <section className="py-20 max-w-7xl mx-auto px-4">
          <div className="bg-stone-900 rounded-[40px] overflow-hidden relative min-h-[400px] flex items-center">
            <div className="absolute inset-0 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1543083477-4f785aeafaa9?auto=format&fit=crop&w=1200&q=80" 
                alt="Grocery Background" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10 p-8 md:p-16 max-w-2xl">
              <span className="text-green-400 font-bold tracking-widest uppercase text-sm mb-4 block">Monthly Subscription</span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Save up to 25% on <br />
                Your Monthly Basket
              </h2>
              <p className="text-stone-300 mb-10 text-lg">
                Join 5,000+ families who save time and money with our automated monthly grocery subscription. Custom baskets, zero hassle.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-green-600 text-white rounded-full font-bold hover:bg-green-700 transition-all">
                  Build Your Basket
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold hover:bg-white/20 transition-all">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">What Our Neighbors Say</h2>
              <p className="text-stone-500 max-w-lg mx-auto">Real experiences from people who shop with us every day.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="bg-stone-50 p-8 rounded-[32px] border border-stone-100">
                  <div className="flex items-center gap-4 mb-6">
                    <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-green-200" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold">{t.name}</h4>
                      <p className="text-xs text-stone-400">{t.role}</p>
                    </div>
                    <div className="ml-auto flex text-orange-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                  </div>
                  <p className="text-stone-600 italic leading-relaxed">"{t.content}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location CTA */}
        <section className="py-20 bg-green-600 text-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Experience Freshness?</h2>
            <p className="text-green-100 mb-10 max-w-xl mx-auto text-lg">
              Visit our physical store for a personalized experience or order online for lightning-fast delivery.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 flex flex-col items-center gap-4 min-w-[280px]">
                <div className="bg-white p-3 rounded-2xl text-green-600">
                  <ShoppingBasket size={32} />
                </div>
                <h3 className="text-xl font-bold">Order Online</h3>
                <p className="text-sm text-green-100">Delivery in 30 mins</p>
                <button className="w-full py-3 bg-white text-green-600 rounded-full font-bold hover:bg-green-50 transition-all">
                  Start Shopping
                </button>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 flex flex-col items-center gap-4 min-w-[280px]">
                <div className="bg-white p-3 rounded-2xl text-green-600">
                  <MapPin size={32} />
                </div>
                <h3 className="text-xl font-bold">Visit Store</h3>
                <p className="text-sm text-green-100">123 Fresh St, Downtown</p>
                <button className="w-full py-3 bg-white text-green-600 rounded-full font-bold hover:bg-green-50 transition-all">
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-1">
              <div className="bg-green-600 p-1.5 rounded-lg">
                <ShoppingBasket className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Fresh<span className="text-green-600">Cart</span></span>
            </div>
            <p className="text-sm leading-relaxed">
              Your neighborhood grocery partner. Delivering freshness and quality since 2010. We believe in sustainable farming and supporting local producers.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG', 'YT'].map(s => (
                <div key={s} className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all cursor-pointer">
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              {['About Us', 'Contact', 'Offers', 'Subscription', 'Store Locator', 'Careers'].map(item => (
                <li key={item}><a href="#" className="hover:text-green-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Categories</h4>
            <ul className="space-y-4 text-sm">
              {['Fruits & Veggies', 'Dairy & Eggs', 'Staples', 'Beverages', 'Snacks', 'Meat & Fish'].map(item => (
                <li key={item}><a href="#" className="hover:text-green-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-sm mb-6">Subscribe to get special offers and fresh updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 bg-stone-800 border-none rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-green-500 outline-none"
              />
              <button className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-green-700 transition-all">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-stone-800 text-center text-xs">
          © 2026 FreshCart Retail. All rights reserved.
        </div>
      </footer>

      {/* Sticky Mobile Elements */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <button className="p-4 bg-green-500 text-white rounded-full shadow-2xl hover:bg-green-600 transition-all flex items-center justify-center">
          <MessageCircle size={24} />
        </button>
        <button className="p-4 bg-stone-900 text-white rounded-full shadow-2xl hover:bg-stone-800 transition-all flex items-center justify-center md:hidden">
          <ShoppingBasket size={24} />
        </button>
      </div>
    </div>
  );
}
