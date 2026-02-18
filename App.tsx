
import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Wind, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  ExternalLink,
  ShoppingCart,
  Zap,
  Tag,
  ArrowRight,
  CheckCircle2,
  Info
} from 'lucide-react';
import { AC_PRODUCTS, BUSINESS_DETAILS } from './data';
import { ACProduct, SortOption } from './types';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('price-low');

  const brands = useMemo(() => ['All', ...Array.from(new Set(AC_PRODUCTS.map(p => p.brand.split(' ')[0])))], []);
  const ratings = ['All', '3', '5'];
  const types = ['All', 'Split', 'Window'];

  const filteredProducts = useMemo(() => {
    return AC_PRODUCTS.filter(product => {
      const matchesSearch = product.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrand === 'All' || product.brand.includes(selectedBrand);
      const matchesRating = selectedRating === 'All' || product.starRating.toString() === selectedRating;
      const matchesType = selectedType === 'All' || product.type === selectedType;
      return matchesSearch && matchesBrand && matchesRating && matchesType;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.starRating - a.starRating;
      if (sortBy === 'capacity') return parseInt(b.coolingCapacity) - parseInt(a.coolingCapacity);
      return 0;
    });
  }, [searchTerm, selectedBrand, selectedRating, selectedType, sortBy]);

  const handleSearchOnGoogle = (product: ACProduct) => {
    const query = `${product.brand} ${product.type} AC ${product.starRating} Star official Amazon listing`;
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-['Inter'] selection:bg-blue-100 selection:text-blue-900">
      {/* Top Utility Nav */}
      <div className="bg-slate-900 text-slate-400 py-1.5 px-4 hidden md:block border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[11px] font-bold uppercase tracking-widest">
          <div className="flex gap-6">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-blue-500" /> Authorized Brand Partner</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3 h-3 text-emerald-500" /> 100% Genuine Inventory</span>
          </div>
          <div className="flex gap-6">
            <a href={`tel:${BUSINESS_DETAILS.contacts[0]}`} className="hover:text-white transition-colors">Support: {BUSINESS_DETAILS.contacts[0]}</a>
            <a href="#" className="hover:text-white transition-colors">Help Center</a>
          </div>
        </div>
      </div>

      {/* Main Nav Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex items-center gap-2.5 flex-shrink-0 cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="bg-blue-600 p-2 rounded-lg shadow-md group-hover:scale-110 transition-transform">
                <Wind className="text-white w-6 h-6" />
              </div>
              <div>
                <span className="block text-xl font-black text-slate-900 leading-none tracking-tight">The Air Group</span>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mt-0.5">Air Solutions Hub</span>
              </div>
            </div>

            {/* Global Search (Amazon style) */}
            <div className="hidden lg:flex flex-grow max-w-2xl relative">
              <input 
                type="text" 
                placeholder="Search for Brand, Capacity or Efficiency..."
                className="w-full pl-12 pr-4 py-2.5 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            </div>

            {/* Contact Actions */}
            <div className="flex items-center gap-4">
              <a 
                href={BUSINESS_DETAILS.mapUrl}
                target="_blank"
                className="hidden sm:flex flex-col items-end gap-0.5 group"
              >
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter leading-none">Located in</span>
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1 group-hover:text-blue-600 transition-colors">
                  <MapPin className="w-3 h-3 text-blue-600" /> Jind, HR
                </span>
              </a>
              <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>
              <button 
                onClick={() => window.open(`https://wa.me/${BUSINESS_DETAILS.contacts[0].replace('-', '')}`, '_blank')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-100 transition-all flex items-center gap-2 active:scale-95"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Inquire Now</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sub Navigation (Filters) */}
        <div className="bg-slate-50 border-t border-slate-200 py-2.5 overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 whitespace-nowrap scrollbar-hide">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest px-2 border-r border-slate-300">
              <Tag className="w-3 h-3" /> Filters
            </div>
            {brands.map(brand => (
              <button 
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`text-xs font-bold transition-colors ${selectedBrand === brand ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex-grow w-full">
        {/* Banner Carousel (Static for now) */}
        <div className="mb-10 rounded-3xl overflow-hidden relative group aspect-[21/9] sm:aspect-[25/7] bg-gradient-to-br from-blue-700 to-indigo-900 shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
          <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-center text-white">
            <div className="max-w-xl">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-white/20 mb-4 inline-block">
                Exclusive Deal of the Year
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tighter mb-4 leading-tight">
                UP TO 40% OFF ON <br/>All BRANDS
              </h2>
              <p className="text-blue-100 font-medium text-sm sm:text-base mb-8 max-w-md">
                100% Copper units with guaranteed 10 years compressor warranty. Available at our Jind showroom.
              </p>
              <button className="bg-white text-blue-700 px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-blue-50 transition-colors active:scale-95">
                Explore Deals
              </button>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 p-8 hidden lg:block">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-blue-400" />
                  <span className="text-xs font-bold leading-none uppercase tracking-wider">10 YR BRAND <br/>WARRANTY</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  <span className="text-xs font-bold leading-none uppercase tracking-wider">100% COPPER <br/>GUARANTEED</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Title */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Best Selling Air Conditioners</h2>
            <p className="text-slate-500 font-medium text-sm">Recommended for you based on Jind's climate conditions</p>
          </div>
          <div className="hidden sm:flex gap-3">
            <select 
              className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 outline-none hover:border-slate-300 transition-colors cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
            >
              <option value="price-low">Sort: Price Low to High</option>
              <option value="price-high">Sort: Price High to Low</option>
              <option value="rating">Sort: Best Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid - Amazon-like clean layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Image with white background look */}
              <div className="relative aspect-square bg-slate-50 p-6 flex items-center justify-center overflow-hidden">
                <img 
                  src={product.imageUrl} 
                  alt={product.brand}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-lg"
                />
                
                {/* Amazon Choice Equivalent */}
                {product.starRating === 5 && (
                  <div className="absolute top-0 left-0">
                    <div className="bg-slate-900 text-white text-[9px] font-black py-1 px-3 rounded-br-lg shadow-md flex items-center gap-1.5 uppercase tracking-widest border-b border-r border-slate-700">
                      <span className="text-blue-400">The Air Group's</span> Choice
                    </div>
                  </div>
                )}

                {/* Star Rating Badge */}
                <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur shadow-sm border border-slate-100 px-2 py-0.5 rounded-lg flex items-center gap-1">
                   <Star className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                   <span className="text-[10px] font-black text-slate-700">{product.starRating}.0 Star</span>
                </div>

                <button 
                  onClick={() => handleSearchOnGoogle(product)}
                  className="absolute bottom-2 right-2 p-1.5 bg-white shadow-sm border border-slate-200 rounded-lg text-slate-400 hover:text-blue-600 transition-colors"
                  title="View details"
                >
                  <Info className="w-4 h-4" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4 flex-grow flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">
                  {product.brand} {product.type === 'Window' ? 'Window' : 'Split'} Air Conditioner ({product.coolingCapacity}, {product.starRating} Star, 100% Copper)
                </h3>
                
                <div className="flex items-center gap-1.5 mb-2">
                   <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3 h-3 ${i < product.starRating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} 
                      />
                    ))}
                   </div>
                   <span className="text-[10px] font-bold text-blue-600 hover:underline cursor-pointer">415 reviews</span>
                </div>

                <div className="mb-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-medium text-slate-900">₹</span>
                    <span className="text-2xl font-black text-slate-900 tracking-tight">{product.price.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                    <span className="line-through">₹{(product.price * 1.25).toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                    <span className="text-emerald-600">Save 25%</span>
                  </div>
                </div>

                <div className="space-y-1.5 mb-5">
                   <p className="text-[10px] font-bold text-slate-600 flex items-center gap-1.5">
                     <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Authorized Showroom Stock
                   </p>
                   <p className="text-[10px] font-bold text-slate-600 flex items-center gap-1.5">
                     <ShieldCheck className="w-3 h-3 text-slate-400" /> Lowest Price in Jind Guaranteed
                   </p>
                </div>

                <div className="mt-auto">
                  <button 
                    onClick={() => window.open(`https://wa.me/${BUSINESS_DETAILS.contacts[0].replace('-', '')}?text=Interested in ${product.brand} ${product.type} AC (₹${product.price})`, '_blank')}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-sm hover:shadow-md active:scale-[0.98] border border-amber-500/20"
                  >
                    Check Availability
                  </button>
                  <p className="text-[9px] text-center text-slate-400 mt-2 font-bold uppercase tracking-tighter italic">Inclusive of all taxes</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Showcase */}
        <div className="mb-20 bg-white border border-slate-200 rounded-[2.5rem] p-12 shadow-xl shadow-slate-100 overflow-hidden relative">
           <div className="absolute top-0 right-0 p-8 opacity-5">
              <Wind className="w-64 h-64" />
           </div>
           <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div>
               <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-6 uppercase">Why Jind Trusts <br/>The Air Group</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {[
                   { icon: ShieldCheck, title: "Genuine Units", desc: "Authorized dealer of 12+ premium brands" },
                   { icon: Info, title: "Expert Advice", desc: "15+ years experience in air solutions" },
                   { icon: Zap, title: "100% Copper", desc: "We only stock high-performance copper units" },
                   { icon: CheckCircle2, title: "Price Match", desc: "We guarantee the best rates in the city" }
                 ].map((item, i) => (
                   <div key={i} className="space-y-2">
                     <item.icon className="w-6 h-6 text-blue-600 mb-1" />
                     <h4 className="font-black text-sm text-slate-900 uppercase tracking-wide">{item.title}</h4>
                     <p className="text-xs font-medium text-slate-500 leading-relaxed">{item.desc}</p>
                   </div>
                 ))}
               </div>
             </div>
             <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl shadow-inner">
                <h4 className="font-black text-lg text-slate-900 mb-4 tracking-tight">Visit Our Showroom</h4>
                <p className="text-sm font-medium text-slate-600 mb-6 leading-relaxed">
                  Experience the latest inverter technology in person. Our experts will help you calculate the perfect tonnage for your space.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center shadow-sm">
                      <MapPin className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 leading-snug">{BUSINESS_DETAILS.address}</span>
                  </div>
                  <a 
                    href={BUSINESS_DETAILS.mapUrl} 
                    target="_blank"
                    className="block w-full text-center py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-colors"
                  >
                    Get Directions
                  </a>
                </div>
             </div>
           </div>
        </div>
      </main>

      {/* Footer Area */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-8 px-4 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm">
                  <Wind className="text-white w-5 h-5" />
                </div>
                <span className="text-lg font-black text-slate-900 tracking-tighter uppercase">The Air Group</span>
              </div>
              <p className="text-xs font-bold text-slate-400 leading-loose uppercase tracking-widest">
                Official Digital Catalog for Jind District. Serving comfort since 2010.
              </p>
          </div>
          
          <div>
            <h4 className="text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] mb-6">Explore</h4>
            <ul className="space-y-3 text-xs font-bold text-slate-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Window AC Series</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Split AC Series</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Corporate Solutions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] mb-6">Support</h4>
            <ul className="space-y-3 text-xs font-bold text-slate-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Installation Help</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Warranty Policy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Showroom Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] mb-6">Newsletter</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase leading-loose mb-4">Get price drop alerts in your inbox.</p>
            <div className="flex gap-2">
              <input type="text" placeholder="Your Email" className="bg-slate-100 border-none rounded-lg px-4 py-2 text-xs font-bold w-full focus:ring-1 focus:ring-blue-500 outline-none" />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-black uppercase shadow-lg shadow-blue-100 hover:bg-blue-700 transition-colors">Go</button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <p>© 2026 THE AIR GROUP JIND | ALL RIGHTS RESERVED</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600">Terms of Service</a>
            <a href="#" className="hover:text-blue-600">Cookie Settings</a>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Action */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 flex gap-3 z-50">
        <a 
          href={`tel:${BUSINESS_DETAILS.contacts[0]}`}
          className="flex-1 bg-white border border-slate-200 text-slate-900 py-3 rounded-2xl shadow-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2"
        >
          <Phone className="w-4 h-4 text-blue-600" /> Call
        </a>
        <a 
          href={`https://wa.me/${BUSINESS_DETAILS.contacts[0].replace('-', '')}`}
          className="flex-[2] bg-blue-600 text-white py-3 rounded-2xl shadow-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" /> Message Us
        </a>
      </div>
    </div>
  );
};

export default App;
