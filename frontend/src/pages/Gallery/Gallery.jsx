import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, X, ArrowRight, CheckCircle2, 
  Download, Phone, MessageCircle, ShieldCheck, 
  Zap, LayoutGrid, Building2, Home, Factory, 
  Users, Truck, Activity, DoorOpen, HandMetal, 
  Lightbulb, Cpu, Layers
} from 'lucide-react';

// --- COMPREHENSIVE DATA ---

const categories = [
  { id: 'all', label: 'All Products', icon: LayoutGrid },
  { id: 'residential', label: 'Home & Residential', icon: Home },
  { id: 'commercial', label: 'Commercial & Office', icon: Building2 },
  { id: 'industrial', label: 'Industrial & Cargo', icon: Factory },
  { id: 'hospital', label: 'Hospital Lifts', icon: Activity },
  { id: 'components', label: 'Cabins & Interiors', icon: Layers },
  { id: 'parts', label: 'Doors, Panels & Tech', icon: Cpu },
];

const products = [
  // --- ELEVATOR SYSTEMS ---
  {
    id: 1,
    category: 'residential',
    title: 'Premium Home Elevator',
    type: 'Home Lift',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a9a6fded0?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: '4-8 Passengers', speed: '0.30 - 1.5 m/s' },
    features: ['Compact Design', 'Low Power Consumption', 'Silent Operation', 'Advanced Safety'],
    description: 'A stylish and compact residential elevator designed for comfort and accessibility. Ideal for elderly family members and modern homes, blending seamlessly with contemporary architecture.'
  },
  {
    id: 2,
    category: 'residential',
    title: 'Hydraulic Elevator',
    type: 'Hydraulic System',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: 'High Load', speed: 'Standard' },
    features: ['Smooth & Quiet', 'High Load Capacity', 'Minimal Structural Modification', 'Cost-Effective'],
    description: 'A powerful and reliable lifting solution using a hydraulic system. Perfect for low-to-mid-rise buildings, offering durability and strong load-carrying capacity.'
  },
  {
    id: 3,
    category: 'residential',
    title: 'MRL Cantilever Elevator',
    type: 'MRL',
    image: 'https://images.unsplash.com/photo-1542728928-1413d1894ed1?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: '4-10 Passengers', speed: 'Up to 1.0 m/s' },
    features: ['No Machine Room', 'Space-Saving Cantilever', 'Elegant Aesthetics', 'Energy Efficient'],
    description: 'An advanced space-saving solution with Machine Room Less (MRL) technology. The cantilever design allows installation without conventional support walls.'
  },
  {
    id: 4,
    category: 'commercial',
    title: 'MRL Passenger Elevator',
    type: 'Machine Room Less',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: '4-26 Passengers', speed: '1.0 - 3.0 m/s' },
    features: ['Max Space Utilization', 'Energy Efficient', 'Smooth Performance', 'Low Maintenance'],
    description: 'A space-saving and energy-efficient elevator solution without a separate machine room. Ideal for apartments, offices, and hotels.'
  },
  {
    id: 5,
    category: 'commercial',
    title: 'Machine Room (MR) Elevator',
    type: 'Traditional MR',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: '4-26+ Passengers', speed: '1.0 - 3.0 m/s' },
    features: ['Dedicated Machine Room', 'High Durability', 'Heavy Load Handling', 'Easy Maintenance Access'],
    description: 'A traditional and highly reliable system with a dedicated machine room. Ideal for high-rise buildings and heavy traffic areas.'
  },
  {
    id: 6,
    category: 'commercial',
    title: 'Panoramic Glass Elevator',
    type: 'Panoramic',
    image: 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/1626ee8c0-905a-469b-bcf6-59067b00ed204413.png',
    specs: { capacity: '8-26 Passengers', speed: '1.0 - 1.5 m/s' },
    features: ['360° View', 'Architectural Beauty', 'Silent Ride', 'Custom Interiors'],
    description: 'An elegant glass elevator providing a luxurious panoramic view. Enhances building aesthetics while delivering smooth vertical transportation.'
  },
  {
    id: 7,
    category: 'hospital',
    title: 'Hospital Patient Elevator',
    type: 'Bed Lift',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: '13-26 Passengers / Stretcher', speed: '0.65 - 1.5 m/s' },
    features: ['Spacious Cabin', 'Vibration-Free', 'Emergency Power', 'Wide Doors'],
    description: 'Specially designed for safe transportation of patients, stretchers, and medical equipment. Features spacious cabins and advanced safety systems.'
  },
  {
    id: 8,
    category: 'industrial',
    title: 'Heavy Duty Car Elevator',
    type: 'Vehicle Lift',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: '1 Ton - 10 Tons', speed: '0.65 - 1.5 m/s' },
    features: ['High Load Capacity', 'Vehicle Safety Sensors', 'Robust Construction', 'Custom Platform Sizes'],
    description: 'A heavy-duty system for safe and efficient vehicle transportation between floors. Eliminates ramps and maximizes parking space.'
  },
  {
    id: 9,
    category: 'industrial',
    title: 'Service Dumbwaiter',
    type: 'Goods Lift',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: '50kg - 500kg', speed: '0.65 - 1.0 m/s' },
    features: ['Compact Size', 'Fast Service', 'Hygienic Design', 'Easy to Clean'],
    description: 'A compact lifting system for transporting food, documents, and lightweight goods. Improves workflow in restaurants, hotels, and offices.'
  },
  {
    id: 10,
    category: 'commercial',
    title: 'Commercial Escalator',
    type: 'Moving Staircase',
    image: 'https://images.unsplash.com/photo-1574620029302-38d5d0f6fa96?auto=format&fit=crop&q=80&w=800',
    specs: { capacity: 'Continuous Flow', speed: '0.5 - 0.75 m/s' },
    features: ['High Traffic Handling', 'Energy Saving Mode', 'Safety Sensors', 'Durable Steps'],
    description: 'A modern moving staircase system for continuous passenger movement in malls, airports, and stations.'
  },

  // --- SELECTION GALLERY (COMPONENTS) ---
  {
    id: 101,
    category: 'components',
    title: 'Luxury Cabin Designs',
    type: 'Interior',
    image: 'https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/0626ee8c0-905a-469b-bcf6-59067b00ed209503.png',
    specs: { material: 'SS 304/316, Glass, Wood', finish: 'Hairline, Mirror, Gold, Etched' },
    features: ['Elegant Modern Designs', 'Premium Finishes', 'Customizable Lighting', 'Noise Reduction'],
    description: 'Our Elevator Cabins combine safety, comfort, and modern aesthetics. Crafted with high-quality materials like Stainless Steel, Glass, and Wood to match any interior style.'
  },
  {
    id: 102,
    category: 'parts',
    title: 'Automatic Elevator Doors',
    type: 'Door System',
    image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?auto=format&fit=crop&q=80&w=800',
    specs: { type: 'Center Opening / Side Opening', safety: '2 Hr Fire Rated Available' },
    features: ['Smooth & Silent Operation', 'Advanced Safety Locking', 'Corrosion Resistant', 'Fire Rated Options'],
    description: 'Designed for maximum safety and smooth operation. Available in various finishes including Stainless Steel and Glass, with optional fire-rated capabilities.'
  },
  {
    id: 103,
    category: 'parts',
    title: 'LOP & COP Panels',
    type: 'Control Panel',
    image: 'https://images.unsplash.com/photo-1555637194-18c7a30e3b28?auto=format&fit=crop&q=80&w=800',
    specs: { display: 'LCD / Dot Matrix / Touch', material: 'SS / Glass' },
    features: ['Touch & Button Options', 'LED Displays', 'Scratch Resistant', 'User-Friendly Interface'],
    description: 'Landing and Car Operating Panels designed for reliable performance and modern aesthetics. Features responsive buttons and clear indicators.'
  },
  {
    id: 104,
    category: 'parts',
    title: 'Controllers & ARD',
    type: 'Electronics',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    specs: { system: 'Microprocessor Based', backup: 'Automatic Rescue Device' },
    features: ['Smooth Operation', 'Power Failure Safety', 'Energy Efficient', 'Real-time Monitoring'],
    description: 'Advanced microprocessor-based control systems with Automatic Rescue Device (ARD) to safely move passengers to the nearest floor during power cuts.'
  },
  {
    id: 105,
    category: 'components',
    title: 'Handrails & Accessories',
    type: 'Interior Accessory',
    image: 'https://images.unsplash.com/photo-1565538420182-3c36f8c8a78e?auto=format&fit=crop&q=80&w=800',
    specs: { material: 'Stainless Steel', finish: 'Polished / Matte' },
    features: ['Secure Grip', 'Rust Resistant', 'Modern Design', 'Easy Installation'],
    description: 'Enhance safety and comfort with our premium stainless steel handrails. Designed to be durable, rust-resistant, and aesthetically pleasing.'
  },
  {
    id: 106,
    category: 'components',
    title: 'Ceilings & Flooring',
    type: 'Interior Finish',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    specs: { lighting: 'Integrated LED', floor: 'PVC / Marble / Carpet' },
    features: ['Elegant Designs', 'Energy Efficient Lighting', 'Durable Materials', 'Custom Patterns'],
    description: 'Complete your cabin look with our designer ceilings featuring integrated LED lighting and durable, easy-to-clean flooring options.'
  }
];

// --- COMPONENTS ---

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2";
  const variants = {
    primary: "bg-[#0040c1] text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30",
    secondary: "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50",
    outline: "border-2 border-white text-white hover:bg-white hover:text-gray-900"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionTitle = ({ title, subtitle, centered = true }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
    {subtitle && <p className="text-gray-600 max-w-2xl mx-auto text-lg">{subtitle}</p>}
    <div className={`h-1 w-20 bg-[#0040c1] mt-4 rounded-full ${centered ? 'mx-auto' : ''}`} />
  </div>
);

export default function LiftGallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://image.qwenlm.ai/public_source/5f2939c6-2acf-49a1-a456-53b25bc5eba1/1626ee8c0-905a-469b-bcf6-59067b00ed204413.png" 
            alt="Luxury Elevator Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-20 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Lift Gallery & <br/>
              <span className="text-blue-400">Product Showcase</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Explore Premium Elevator Cabin Designs, Safety Features, Controllers & Modern Lift Solutions tailored for your building.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">View Designs</Button>
              <Button variant="outline">Download Catalogue <Download size={18} /></Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STICKY FILTER BAR */}
      <section className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-shadow duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Categories */}
            <div 
              className="flex overflow-x-auto pb-2 md:pb-0 gap-2 mask-linear-fade w-full md:w-auto no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat.id 
                      ? 'bg-[#0040c1] text-white shadow-md' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <cat.icon size={16} />
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative min-w-[250px] w-full md:w-auto">
              <input
                type="text"
                placeholder="Search designs, types..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:border-[#0040c1] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN GALLERY GRID */}
      <section className="py-16 container mx-auto px-6 lg:px-20">
        <SectionTitle 
          title={activeCategory === 'all' ? "Featured Products" : `${categories.find(c => c.id === activeCategory)?.label}`} 
          subtitle="Browse our extensive collection of high-quality elevator components and interior designs."
        />

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      Quick View
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-gray-800">
                    {product.type}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{product.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <span className="bg-gray-100 px-2 py-1 rounded truncate max-w-[120px]">{product.specs.capacity || product.specs.material}</span>
                  </div>
                  <div className="flex items-center text-[#0040c1] font-medium text-sm group-hover:gap-2 transition-all">
                    View Details <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <button 
              onClick={() => {setActiveCategory('all'); setSearchQuery('')}}
              className="mt-4 text-[#0040c1] font-medium hover:underline"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-20">
          <SectionTitle title="Why Choose Our Lifts?" centered />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Premium Quality', desc: 'We use only the highest grade materials like SS 304/316 and tempered glass.' },
              { title: 'Custom Designs', desc: 'Every cabin can be tailored to match your building\'s interior architecture.' },
              { title: 'Modern Technology', desc: 'Equipped with VVVF drives and IoT-enabled controllers for smooth performance.' },
              { title: 'Safety Certified', desc: 'All components undergo rigorous testing to meet global safety norms.' },
              { title: 'Affordable Pricing', desc: 'Direct manufacturing ensures competitive pricing without compromising quality.' },
              { title: 'Fast Installation', desc: 'Our expert team ensures quick and clean installation with minimal downtime.' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-[#0040c1]">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-20 bg-[#0040c1] relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-20 relative z-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Need a Custom Lift Design?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Get a free consultation with our design experts. We help you choose the perfect cabin, controller, and safety features for your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" className="justify-center">
              Get Free Consultation
            </Button>
            <Button variant="outline" className="justify-center border-blue-200 text-blue-50 hover:bg-blue-700 hover:text-white hover:border-blue-700">
              <MessageCircle size={18} /> WhatsApp Inquiry
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2026 Lift Gallery. All rights reserved.</p>
        </div>
      </footer>

      {/* 6. PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-auto bg-gray-100 relative">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-8 md:p-10 flex flex-col">
                  <div className="mb-6">
                    <span className="text-[#0040c1] font-bold text-sm uppercase tracking-wider">
                      {categories.find(c => c.id === selectedProduct.category)?.label}
                    </span>
                    <h2 className="text-3xl font-bold text-gray-900 mt-2">{selectedProduct.title}</h2>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(selectedProduct.specs).map(([key, value]) => (
                        <div key={key} className="bg-gray-50 p-3 rounded-lg">
                          <span className="text-xs text-gray-500 block capitalize">{key}</span>
                          <span className="font-semibold text-gray-900">{value}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Key Features:</h4>
                      <ul className="space-y-2">
                        {selectedProduct.features.map((feat, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                            <CheckCircle2 size={16} className="text-green-500" />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-auto flex gap-4">
                    <Button className="flex-1 justify-center">Request Quote</Button>
                    <Button variant="secondary" className="flex-1 justify-center">Contact Us</Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}