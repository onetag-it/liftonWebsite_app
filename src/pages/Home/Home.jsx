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
  CheckCircle 
} from 'lucide-react';

const Home = () => {
  return (
    <>
      <HeroSection />
      <WhyChooseUsSection />
    </>
  );
};
export default Home;

// ============================================================================
// CONSTANTS & DATA
// ============================================================================

const heroFeatures = [
  {
    icon: <Shield className="w-6 h-6 text-white" />,
    title: 'Safety First',
    description: 'Triple-redundant safety systems'
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-white" />,
    title: 'Energy Efficient',
    description: 'Save energy & time'
  },
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    title: '24/7 Support',
    description: 'Emergency customer support'
  },
  {
    icon: <Award className="w-6 h-6 text-white" />,
    title: 'Premium Quality',
    description: 'World-class standards'
  }
];

const productCategories = [
  { name: 'Passenger Lift', icon: '👥' },
  { name: 'Hospital Lift', icon: '🏥' },
  { name: 'Panoramic Lift', icon: '🏢' },
  { name: 'Car Lift', icon: '🚗' },
  { name: 'MRL & Home Lift', icon: '🏠' },
  { name: 'Goods Lift', icon: '📦' },
  { name: 'Escalator', icon: '⬆️' }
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
      color: 'blue',
      bgColor: 'bg-blue-100'
    },
    {
      icon: 'leaf',
      title: 'ENERGY-EFFICIENT TECHNOLOGY',
      description: 'Low power consumption with eco-friendly designs.',
      color: 'green',
      bgColor: 'bg-green-100'
    },
    {
      icon: 'award',
      title: 'EXPERT ENGINEERING',
      description: 'Durable and high-performance elevators designed by professionals.',
      color: 'purple',
      bgColor: 'bg-purple-100'
    },
    {
      icon: 'users',
      title: 'WELL EXPANDED SERVICE NETWORK',
      description: 'Timely installation, maintenance & customer support.',
      color: 'orange',
      bgColor: 'bg-orange-100'
    },
    {
      icon: 'palette',
      title: 'CUSTOMIZATION OPTIONS',
      description: 'Interiors, finishes, and sizes tailored to your lifestyle or business needs.',
      color: 'pink',
      bgColor: 'bg-pink-100'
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
// HERO SECTION COMPONENT
// ============================================================================
export const HeroSection = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Background Pattern
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div> */}

      {/* Decorative Elements */}
      {/* <div className="absolute top-6 right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-slate-600/10 rounded-full blur-3xl"></div> */}

      <div className="container mx-auto px-6 py-6 lg:py-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 rounded-full px-4 py-2">
              <Award className="w-4 h-4 text-blue-600" />
              <span className="text-blue-600 font-semibold text-sm">Trusted Name in Vertical Mobility</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 leading-tight">
                Redefining
                <span className="block text-blue-600">Vertical Mobility</span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-600 font-light">
                Safe, Reliable & Future-Ready Elevator Solutions
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Lifton Elevators manufactures world-class elevators by applying the latest technology and improved development skills. We blend safety, technology, and design excellence to make vertical movement effortless.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4">
              {heroFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{feature.title}</h3>
                    <p className="text-sm text-slate-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50">
                Explore Our Solutions
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 hover:border-slate-300 px-8 py-4 rounded-full font-semibold transition-all">
                Get Free Consultation
              </button>
            </div>
          </div>

          {/* Right Content - Hero Image Space */}
          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main Image Container */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-slate-800 rounded-3xl shadow-2xl overflow-hidden">
                {/* Placeholder for elevator/building image */}
                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
                      <TrendingUp className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-white font-semibold text-lg">Hero Image Space</p>
                    <p className="text-white/70 text-sm mt-2">Modern Elevator / Building Image</p>
                  </div>
                </div>
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-slate-900">15+</p>
                    <p className="text-sm text-slate-600">Years of Excellence</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">ISO Certified</p>
                    <p className="text-xs text-slate-600">Quality Assured</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-1/2 -right-12 w-24 h-24 bg-blue-600/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-slate-600/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>

        {/* Product Categories Preview */}
        <div className="mt-20 py-16 border-t border-slate-200">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold mb-2">OUR PRODUCTS</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">Comprehensive Elevator Solutions</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-x-10 gap-y-4 w-[60%] h-60 m-auto">
            {productCategories.map((product, index) => (
              <div key={index} className="group bg-gray-100/70 hover:bg-blue-50 border shadow-xs  border-slate-100 hover:border-[#b8d0ff75] rounded-xl p-4 text-center transition-all cursor-pointer">
                <div className="text-3xl mb-2">{product.icon}</div>
                <p className="text-sm font-semibold text-slate-700 group-hover:text-blue-600">{product.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// WHY CHOOSE US SECTION COMPONENT
// ============================================================================
export const WhyChooseUsSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-white via-blue-50/30 to-slate-50 overflow-hidden">
      {/* Background Pattern */}
      {/* <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div> */}

      {/* Decorative Elements */}
      <div className="absolute top-40 left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-slate-600/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 rounded-full px-4 py-2 mb-6">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span className="text-blue-600 font-semibold text-sm">{whyChooseUsData.subtitle}</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            {whyChooseUsData.title.split(' ').slice(0, 2).join(' ')}
            <span className="block text-blue-600">{whyChooseUsData.title.split(' ').slice(2).join(' ')}</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {whyChooseUsData.description}
          </p>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-blue-600"></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-blue-600"></div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {whyChooseUsData.features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-blue-200 hover:-translate-y-2"
            >
              {/* Icon Container */}
              <div className={`${feature.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className={`text-${feature.color}-600`}>
                  {feature.icon === 'shield' && <Shield className="w-8 h-8" />}
                  {feature.icon === 'leaf' && <Leaf className="w-8 h-8" />}
                  {feature.icon === 'award' && <Award className="w-8 h-8" />}
                  {feature.icon === 'users' && <Users className="w-8 h-8" />}
                  {feature.icon === 'palette' && <Palette className="w-8 h-8" />}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Corner */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-${feature.color}-100/50 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              {/* Check Icon */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <CheckCircle className={`w-6 h-6 text-${feature.color}-600`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
          {/* <div className="mt-20 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl p-2 shadow-xl border border-slate-100">
              <div className="flex items-center gap-3 px-6 py-3">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-900">Ready to Get Started?</p>
                  <p className="text-sm text-slate-600">Contact us for a free consultation</p>
                </div>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 whitespace-nowrap">
                Get Free Quote
              </button>
            </div>
          </div> */}

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {whyChooseUsData.stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white/50 rounded-2xl backdrop-blur-sm border border-slate-100">
              <div className="flex justify-center mb-3 text-blue-600">
                {stat.icon === 'trendingUp' && <TrendingUp className="w-5 h-5" />}
                {stat.icon === 'award' && <Award className="w-5 h-5" />}
                {stat.icon === 'users' && <Users className="w-5 h-5" />}
                {stat.icon === 'shield' && <Shield className="w-5 h-5" />}
              </div>
              <p className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">{stat.number}</p>
              <p className="text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};