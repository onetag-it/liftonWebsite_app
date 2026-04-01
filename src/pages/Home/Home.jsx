// ============================================================================
// IMPORTS
// ============================================================================
import React from 'react';
import {
  ArrowRight,
  Shield,
  TrendingUp,
  Clock,
  Award,
  Leaf,
  Users,
  Palette,
  CheckCircle,
  Sparkles,
  Building,
  Home as HomeIcon,
  Package,
  Car,
  Hospital,
  ArrowUp
} from 'lucide-react';
import { motion } from 'framer-motion';

// ============================================================================
// LOCAL SCROLL VELOCITY COMPONENTS (Fix for missing @/registry/magicui import)
// ============================================================================
export const ScrollVelocityContainer = ({ children, className = '' }) => {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {children}
    </div>
  );
};

export const ScrollVelocityRow = ({ 
  children, 
  baseVelocity = 10, 
  direction = 1, 
  className = '' 
}) => {
  return (
    <motion.div
      className={`flex whitespace-nowrap ${className}`}
      animate={{
        x: direction === 1 ? ['0%', '-50%'] : ['-50%', '0%']
      }}
      transition={{
        repeat: Infinity,
        ease: 'linear',
        duration: 100 / baseVelocity
      }}
    >
      {children}
      {children} {/* Duplicate for seamless loop */}
    </motion.div>
  );
};

// ============================================================================
// BRAND TOKENS
// ============================================================================
const BRAND       = '#155dfc';
const BRAND_DARK  = '#0f46c7';
const BRAND_LIGHT = '#e8effe';
const BRAND_MID   = '#c7d8fd';
const TEXT        = '#202020';

// ============================================================================
// DATA CONSTANTS
// ============================================================================
const heroFeatures = [
  { icon: <Shield className="w-6 h-6 text-white" />,   title: 'Safety First',     description: 'Triple-redundant safety systems'   },
  { icon: <TrendingUp className="w-6 h-6 text-white" />, title: 'Energy Efficient', description: 'Save energy & time'                },
  { icon: <Clock className="w-6 h-6 text-white" />,    title: '24/7 Support',    description: 'Emergency customer support'          },
  { icon: <Award className="w-6 h-6 text-white" />,    title: 'Premium Quality', description: 'World-class standards'               },
];

const productCategories = [
  { name: 'Passenger Lift',  icon: <Building className="w-8 h-8" /> },
  { name: 'Hospital Lift',   icon: <Hospital className="w-8 h-8" /> },
  { name: 'Panoramic Lift',  icon: <Building className="w-8 h-8" /> },
  { name: 'Car Lift',        icon: <Car className="w-8 h-8" /> },
  { name: 'MRL & Home Lift', icon: <HomeIcon className="w-8 h-8" /> },
  { name: 'Goods Lift',      icon: <Package className="w-8 h-8" /> },
  { name: 'Escalator',       icon: <ArrowUp className="w-8 h-8" /> },
];

const whyChooseUsData = {
  subtitle: 'WHY CHOOSE US',
  title: 'Deserves the Safe Trust',
  description: 'Experience the peace of mind that comes with having your finances under control.',
  features: [
    {
      icon: 'shield',
      title: 'ADVANCED SAFETY SYSTEMS',
      description: 'Automatic rescue devices, overload protection & emergency alarms.',
      accentBg: '#dbeafe',
      accentText: '#2563eb'
    },
    {
      icon: 'leaf',
      title: 'ENERGY-EFFICIENT TECHNOLOGY',
      description: 'Low power consumption with eco-friendly designs.',
      accentBg: '#dcfce7',
      accentText: '#16a34a'
    },
    {
      icon: 'award',
      title: 'EXPERT ENGINEERING',
      description: 'Durable and high-performance elevators designed by professionals.',
      accentBg: '#f3e8ff',
      accentText: '#9333ea'
    },
    {
      icon: 'users',
      title: 'WELL EXPANDED SERVICE NETWORK',
      description: 'Timely installation, maintenance & customer support.',
      accentBg: '#ffedd5',
      accentText: '#ea580c'
    },
    {
      icon: 'palette',
      title: 'CUSTOMIZATION OPTIONS',
      description: 'Interiors, finishes, and sizes tailored to your lifestyle or business needs.',
      accentBg: '#fce7f3',
      accentText: '#db2777'
    }
  ],
  stats: [
    { number: '1000+', label: 'Elevators Installed', icon: 'trendingUp' },
    { number: '15+', label: 'Years Experience', icon: 'award' },
    { number: '24/7', label: 'Customer Support', icon: 'users' },
    { number: '100%', label: 'Safety Compliance', icon: 'shield' }
  ]
};

// ============================================================================
// CHILD COMPONENT: ProductCard
// ============================================================================
const ProductCard = ({ product }) => {
  return (
    <div
      className="mx-4 inline-flex items-center gap-3 px-8 py-6 rounded-2xl border bg-white shadow-sm transition-all duration-300 cursor-pointer hover:shadow-xl"
      style={{ borderColor: BRAND_MID }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
        e.currentTarget.style.borderColor = BRAND;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.borderColor = BRAND_MID;
      }}
    >
      <div 
        className="flex items-center justify-center w-14 h-14 rounded-xl transition-all duration-300"
        style={{ background: BRAND_LIGHT, color: BRAND }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = BRAND;
          e.currentTarget.style.color = '#fff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = BRAND_LIGHT;
          e.currentTarget.style.color = BRAND;
        }}
      >
        {product.icon}
      </div>
      <span 
        className="text-lg font-semibold whitespace-nowrap transition-colors duration-300" 
        style={{ color: TEXT }}
        onMouseEnter={(e) => e.currentTarget.style.color = BRAND}
        onMouseLeave={(e) => e.currentTarget.style.color = TEXT}
      >
        {product.name}
      </span>
    </div>
  );
};

// ============================================================================
// HERO SECTION
// ============================================================================
export const HeroSection = () => (
  <div
    className="relative min-h-[86vh] overflow-hidden"
    style={{ background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 55%, #dce8ff 100%)`, color: TEXT }}
  >
    <div className="absolute top-6 right-20 w-96 h-96 rounded-full blur-3xl pointer-events-none"
      style={{ background: `${BRAND}18` }} />
    <div className="absolute bottom-20 left-20 w-72 h-72 rounded-full blur-3xl pointer-events-none"
      style={{ background: `${BRAND_MID}55` }} />

    <div className="container mx-auto px-6 py-10 lg:py-16 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 pb-20 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border"
            style={{ background: BRAND_LIGHT, borderColor: BRAND_MID }}>
            <Award className="w-4 h-4" style={{ color: BRAND }} />
            <span className="text-sm font-semibold" style={{ color: BRAND }}>Trusted Name in Vertical Mobility</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight" style={{ color: TEXT }}>
              Redefining
              <span className="block" style={{ color: BRAND }}>Vertical Mobility</span>
            </h1>
            <p className="text-xl lg:text-2xl font-light" style={{ color: '#4b5563' }}>
              Safe, Reliable & Future-Ready Elevator Solutions
            </p>
          </div>

          <p className="text-lg leading-relaxed max-w-xl" style={{ color: '#4b5563' }}>
            Lifton Elevators manufactures world-class elevators by applying the latest technology
            and improved development skills. We blend safety, technology, and design excellence
            to make vertical movement effortless.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {heroFeatures.map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: BRAND }}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-semibold" style={{ color: TEXT }}>{f.title}</h3>
                  <p className="text-sm" style={{ color: '#6b7280' }}>{f.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              className="group flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all"
              style={{ background: BRAND, color: '#fff', boxShadow: `0 8px 28px ${BRAND}40` }}
              onMouseEnter={e => e.currentTarget.style.background = BRAND_DARK}
              onMouseLeave={e => e.currentTarget.style.background = BRAND}
            >
              Explore Our Solutions
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 transition-all"
              style={{ background: '#fff', color: TEXT, borderColor: BRAND_MID }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = BRAND; e.currentTarget.style.background = BRAND_LIGHT; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = BRAND_MID; e.currentTarget.style.background = '#fff'; }}
            >
              Get Free Consultation
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-square max-w-lg mx-auto">
            <div className="absolute inset-0 rounded-3xl shadow-2xl overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${BRAND}, #1e3a8a)` }}>
              <div className="absolute inset-0 flex items-center justify-center"
                style={{ background: '#e2e8f0' }}>
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                    style={{ background: 'rgba(255,255,255,0.2)' }}>
                    <TrendingUp className="w-16 h-16 text-white" />
                  </div>
                  <p className="text-white font-semibold text-lg">Hero Image Space</p>
                  <p className="text-sm mt-2" style={{ color: 'rgba(255,255,255,0.7)' }}>Modern Elevator / Building Image</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ background: BRAND_LIGHT }}>
                  <Award className="w-7 h-7" style={{ color: BRAND }} />
                </div>
                <div>
                  <p className="text-3xl font-bold" style={{ color: TEXT }}>15+</p>
                  <p className="text-sm text-gray-500">Years of Excellence</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: '#dcfce7' }}>
                  <Shield className="w-6 h-6" style={{ color: '#16a34a' }} />
                </div>
                <div>
                  <p className="font-bold" style={{ color: TEXT }}>ISO Certified</p>
                  <p className="text-xs text-gray-500">Quality Assured</p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-12 w-24 h-24 rounded-full blur-xl"
              style={{ background: `${BRAND}33` }} />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full blur-xl"
              style={{ background: `${BRAND_MID}55` }} />
          </div>
        </div>
      </div>
            <div className="my-40">
          <div className="text-center mb-8">
            <p className="text-[30px] font-bold" style={{ color: BRAND }}>OUR PRODUCTS</p>
            <h3 className="text-2xl font-bold" style={{ color: TEXT }}>Comprehensive Elevator Solutions</h3>
          </div>

          <div className="relative  m-auto left-0">
            <ScrollVelocityContainer className="text-base font-semibold tracking-wide">
              <ScrollVelocityRow baseVelocity={15} direction={1} className="py-4">
                {productCategories.map((product, index) => (
                  <ProductCard key={`row1-${index}`} product={product} />
                ))}
              </ScrollVelocityRow>

              <ScrollVelocityRow baseVelocity={12} direction={-1} className="py-4">
                {[...productCategories].reverse().map((product, index) => (
                  <ProductCard key={`row2-${index}`} product={product} />
                ))}
              </ScrollVelocityRow>
            </ScrollVelocityContainer>

            <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white via-white/5 to-transparent  rounded-[30px] z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white via-white/5 to-transparent  rounded-[30px] z-10" />
          </div>
        </div>
      {/* <div className="mt-20 py-16 border-t" style={{ borderColor: BRAND_MID }}>
        <div className="text-center mb-12">
          <p className="font-semibold mb-2" style={{ color: BRAND }}>OUR PRODUCTS</p>
          <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: TEXT }}>
            Comprehensive Elevator Solutions
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {productCategories.map((p, i) => (
            <div
              key={i}
              className="rounded-xl p-4 text-center cursor-pointer transition-all border"
              style={{ background: '#f3f4f6', borderColor: '#e5e7eb' }}
              onMouseEnter={e => {
                e.currentTarget.style.background = BRAND_LIGHT;
                e.currentTarget.style.borderColor = BRAND_MID;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#f3f4f6';
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}
            >
              <div className="text-3xl mb-2">{p.icon}</div>
              <p className="text-sm font-semibold" style={{ color: TEXT }}>{p.name}</p>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  </div>
);

// ============================================================================
// WHY CHOOSE US SECTION
// ============================================================================
export const WhyChooseUsSection = () => {
  return (
    <section
      className="relative overflow-hidden py-20"
      style={{ background: `linear-gradient(135deg, #fff 0%, ${BRAND_LIGHT} 50%, #f8faff 100%)`, color: TEXT }}
    >
      <div className="absolute top-40 left-20 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: `${BRAND}18` }} />
      <div className="absolute bottom-40 right-20 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: `${BRAND_MID}44` }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
            style={{ background: BRAND_LIGHT, borderColor: BRAND_MID }}>
            <TrendingUp className="w-4 h-4" style={{ color: BRAND }} />
            <span className="text-sm font-semibold" style={{ color: BRAND }}>{whyChooseUsData.subtitle}</span>
          </div>

          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight" style={{ color: TEXT }}>
            {whyChooseUsData.title.split(' ').slice(0, 2).join(' ')}{' '}
            <span style={{ color: BRAND }}>{whyChooseUsData.title.split(' ').slice(2).join(' ')}</span>
          </h2>

          <p className="text-xl max-w-2xl mx-auto" style={{ color: '#4b5563' }}>
            {whyChooseUsData.description}
          </p>

          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="h-px w-24" style={{ background: `linear-gradient(to right, transparent, ${BRAND})` }} />
            <div className="w-2 h-2 rounded-full" style={{ background: BRAND }} />
            <div className="h-px w-24" style={{ background: `linear-gradient(to left, transparent, ${BRAND})` }} />
          </div>
        </div>

        

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {whyChooseUsData.features.map((f, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-3xl p-8 shadow-lg border transition-all duration-300"
              style={{ borderColor: '#f1f5f9' }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = `0 20px 40px ${BRAND}22`;
                e.currentTarget.style.borderColor = BRAND_MID;
                e.currentTarget.style.transform = 'translateY(-8px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.borderColor = '#f1f5f9';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300"
                style={{ background: f.accentBg }}>
                {f.icon === 'shield'  && <Shield  className="w-8 h-8" style={{ color: f.accentText }} />}
                {f.icon === 'leaf'    && <Leaf    className="w-8 h-8" style={{ color: f.accentText }} />}
                {f.icon === 'award'   && <Award   className="w-8 h-8" style={{ color: f.accentText }} />}
                {f.icon === 'users'   && <Users   className="w-8 h-8" style={{ color: f.accentText }} />}
                {f.icon === 'palette' && <Palette className="w-8 h-8" style={{ color: f.accentText }} />}
              </div>

              <h3 className="text-xl font-bold mb-3 transition-colors" style={{ color: TEXT }}
                onMouseEnter={e => e.currentTarget.style.color = BRAND}
                onMouseLeave={e => e.currentTarget.style.color = TEXT}>
                {f.title}
              </h3>
              <p className="leading-relaxed" style={{ color: '#6b7280' }}>{f.description}</p>

              <div className="absolute top-0 right-0 w-20 h-20 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(135deg, ${f.accentBg}, transparent)` }} />

              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <CheckCircle className="w-6 h-6" style={{ color: f.accentText }} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {whyChooseUsData.stats.map((s, i) => (
            <div key={i} className="text-center p-6 rounded-2xl border"
              style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(8px)', borderColor: BRAND_MID }}>
              <div className="flex justify-center mb-3" style={{ color: BRAND }}>
                {s.icon === 'trendingUp' && <TrendingUp className="w-5 h-5" />}
                {s.icon === 'award'      && <Award      className="w-5 h-5" />}
                {s.icon === 'users'      && <Users      className="w-5 h-5" />}
                {s.icon === 'shield'     && <Shield     className="w-5 h-5" />}
              </div>
              <p className="text-3xl lg:text-4xl font-bold mb-1" style={{ color: TEXT }}>{s.number}</p>
              <p className="text-sm" style={{ color: '#6b7280' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SERVICES SECTION
// ============================================================================
export const Services = () => {
  const scrollToSection = (index) => {
    window.scrollTo({ top: index * window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section
      className="h-full w-full flex items-center justify-center relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 50%, #dce8ff 100%)` }}
    >
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: BRAND_MID }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: BRAND_LIGHT }} />

     <div className="container mx-auto mt-12 px-6 relative z-10">
  <div className="max-w-5xl min-h-[70vh] mx-auto text-center">  {/* Changed h-[70vh] to min-h-[70vh] */}
    <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 border"
      style={{ background: `${BRAND_LIGHT}cc`, borderColor: BRAND_MID }}>
      <Sparkles size={20} style={{ color: BRAND }} />
      <span className="text-sm font-medium" style={{ color: BRAND }}>Next-Generation Elevator Solutions</span>
    </div>

    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: TEXT }}>
      Elevating Your World with{' '}
      <span style={{
        background: `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Intelligent Innovation
      </span>
    </h1>

    <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed" style={{ color: '#4b5563' }}>
      Experience the future of vertical transportation with cutting-edge safety,
      unmatched performance, and sustainable design that adapts to your every need.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button
        onClick={() => scrollToSection(1)}
        className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105"
        style={{ background: BRAND, color: '#fff', boxShadow: `0 8px 32px ${BRAND}44` }}
        onMouseEnter={e => e.currentTarget.style.background = BRAND_DARK}
        onMouseLeave={e => e.currentTarget.style.background = BRAND}
      >
        Explore Services <ArrowRight size={20} />
      </button>
      <button
        className="px-8 py-4 bg-white rounded-full font-semibold text-lg border-2 transition-all"
        style={{ color: BRAND, borderColor: BRAND_MID }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = BRAND; e.currentTarget.style.background = BRAND_LIGHT; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = BRAND_MID; e.currentTarget.style.background = '#fff'; }}
      >
        View Portfolio
      </button>
    </div>

    <div className="my-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
      {[['15+', 'Years Experience'], ['5000+', 'Installations'], ['24/7', 'Support']].map(([val, label]) => (
        <div key={label} className="text-center">
          <div className="text-3xl font-bold" style={{ color: BRAND }}>{val}</div>
          <div className="text-sm" style={{ color: '#6b7280' }}>{label}</div>
        </div>
      ))}
    </div>
  </div>
</div>

    </section>
  );
};

// ============================================================================
// DEFAULT EXPORT: Home Page (ONLY ONCE - at the end)
// ============================================================================
const Home = () => (
  <>
    <HeroSection />
    <WhyChooseUsSection />
    <Services />
  </>
);

export default Home;