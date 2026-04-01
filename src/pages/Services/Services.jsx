import React, { useState } from 'react';
import {
  Shield, Zap, Wind, VolumeX, TrendingUp, Building2, Phone, Palette,
  AlertTriangle, Cpu, Wifi, BarChart3, Clock, CheckCircle2, ArrowRight,
  ChevronDown, Sparkles, Leaf, Thermometer, Weight, Pin, X
} from 'lucide-react';
import { catalogData } from '../../components/Data/elevatorData';

const BRAND = '#155dfc';
const BRAND_DARK = '#0f46c7';
const BRAND_LIGHT = '#e8effe';
const BRAND_MID = '#c7d8fd';

const ServicesPage = () => {
  // Accordion State Management
  const [activeCategory, setActiveCategory] = useState('cabins');
  const [lockedCategory, setLockedCategory] = useState(null);

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  // --- Hover & Lock Mix Logic ---
  const handleMouseEnter = (key) => {
    if (!lockedCategory) {
      setActiveCategory(key);
    }
  };

  const handleMouseLeave = () => {
    if (!lockedCategory) {
      setActiveCategory(null);
    }
  };

  const togglePin = (e, key) => {
    e.stopPropagation();
    if (lockedCategory === key) {
      setLockedCategory(null);
    } else {
      setLockedCategory(key);
      setActiveCategory(key);
    }
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", color: '#202020', backgroundColor: '#fff' }} className=" mt-[-22px] overflow-x-hidden">

      {/* ===== SECTION 1: HERO ===== */}
      <section className="min-h-screen w-full top-12 flex items-center justify-center relative overflow-hidden pb-20"
        style={{ background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 50%, #dce8ff 100%)` }}>
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-50" style={{ background: BRAND_MID }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-40" style={{ background: BRAND_LIGHT }} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto mt-[-110px] text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 border"
              style={{ background: `${BRAND_LIGHT}cc`, borderColor: BRAND_MID }}>
              <Sparkles size={20} style={{ color: BRAND }} />
              <span className="text-sm font-medium" style={{ color: BRAND }}>Next-Generation Elevator Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: '#202020' }}>
              Elevating Your World with{' '}
              <span style={{ background: `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Intelligent Innovation
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Experience the future of vertical transportation with cutting-edge safety,
              unmatched performance, and sustainable design that adapts to your every need.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={scrollDown}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105"
                style={{ background: BRAND, color: '#fff', boxShadow: `0 8px 32px ${BRAND}44` }}
                onMouseEnter={e => e.currentTarget.style.background = BRAND_DARK}
                onMouseLeave={e => e.currentTarget.style.background = BRAND}
              >
                Explore Services <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white rounded-full font-semibold text-lg transition-all border-2"
                style={{ color: BRAND, borderColor: BRAND_MID }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = BRAND; e.currentTarget.style.background = BRAND_LIGHT; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = BRAND_MID; e.currentTarget.style.background = '#fff'; }}>
                View Portfolio
              </button>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[['15+', 'Years Experience'], ['5000+', 'Installations'], ['24/7', 'Support']].map(([val, label]) => (
                <div key={label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold" style={{ color: BRAND }}>{val}</div>
                  <div className="text-xs sm:text-sm text-gray-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button onClick={scrollDown} className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} style={{ color: BRAND }} />
        </button>
      </section>

      {/* ===== SECTION 2: SAFETY ===== */}
      <section className="w-full py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: '#fff0f0' }}>
                <Shield size={18} style={{ color: '#e53e3e' }} />
                <span className="text-sm font-semibold" style={{ color: '#e53e3e' }}>Safety First</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: '#202020' }}>
                Advanced Safety Systems for{' '}
                <span style={{ color: BRAND }}>Ultimate Protection</span>
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our elevators feature state-of-the-art seismic detection, emergency response systems,
                and redundant safety mechanisms to ensure passenger safety in any situation.
              </p>

              <div className="space-y-4">
                {[
                  { Icon: AlertTriangle, title: 'Earthquake Auto-Stop Detection', desc: 'P-wave sensors detect seismic activity and automatically stop at the nearest safe floor' },
                  { Icon: Phone, title: '24/7 Emergency Contact', desc: 'Direct emergency communication with instant response team activation' },
                  { Icon: CheckCircle2, title: 'Multi-Layer Safety Protocols', desc: 'Redundant braking systems, overspeed governors, and door safety sensors' },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="flex gap-4 p-4 rounded-2xl border transition-shadow hover:shadow-lg"
                    style={{ background: `linear-gradient(90deg, ${BRAND_LIGHT}, #fff)`, borderColor: BRAND_MID }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: BRAND }}>
                      <Icon className="text-white" size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base mb-1">{title}</h3>
                      <p className="text-gray-600 text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-10 lg:mt-0">
              <div className="absolute inset-0 rounded-3xl transform rotate-3 opacity-20"
                style={{ background: `linear-gradient(135deg, ${BRAND}, ${BRAND_DARK})` }} />
              <div className="relative bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border" style={{ borderColor: BRAND_LIGHT }}>
                <div className="grid grid-cols-2 gap-4">
                  {[['0.3s', 'Emergency Response'], ['99.9%', 'Safety Rating'], ['ISO', 'Certified'], ['24/7', 'Monitoring']].map(([val, label]) => (
                    <div key={label} className="text-center p-4 sm:p-6 rounded-2xl" style={{ background: BRAND_LIGHT }}>
                      <div className="text-3xl font-bold mb-1" style={{ color: BRAND }}>{val}</div>
                      <div className="text-xs sm:text-sm text-gray-600">{label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-5 rounded-2xl text-white text-center"
                  style={{ background: `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})` }}>
                  <div className="text-xl sm:text-2xl font-bold mb-1">Emergency Button</div>
                  <div className="text-sm opacity-90">Direct line to rescue team</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: PERFORMANCE ===== */}
      <section className="w-full py-20" style={{ background: `linear-gradient(180deg, ${BRAND_LIGHT} 0%, #fff 100%)` }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: '#202020' }}>
              Engineered for <span style={{ color: BRAND }}>Peak Performance</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From residential to high-rise commercial, our elevators deliver exceptional speed,
              capacity, and smooth operation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              { Icon: Weight, title: 'Weight Capacity', desc: 'Customizable from 450kg to 5000kg+ for any building requirement',
                rows: [['Residential', '450–1000kg'], ['Commercial', '1000–2500kg'], ['Industrial', '2500–5000kg+']] },
              { Icon: TrendingUp, title: 'High-Speed Operation', desc: 'Advanced motor systems for rapid, smooth vertical transportation',
                rows: [['Standard', '1.0–1.6 m/s'], ['High-Speed', '2.0–4.0 m/s'], ['Express', '5.0–10.0 m/s']] },
              { Icon: Building2, title: 'Floor Count', desc: 'Solutions for buildings from 2 floors to 100+ stories',
                rows: [['Low-Rise', '2–7 floors'], ['Mid-Rise', '8–20 floors'], ['High-Rise', '20–100+ floors']] },
            ].map(({ Icon, title, desc, rows }) => (
              <div key={title} className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border hover:shadow-2xl transition-shadow"
                style={{ borderColor: BRAND_LIGHT }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: BRAND_LIGHT }}>
                  <Icon size={28} style={{ color: BRAND }} />
                </div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-600 text-sm mb-4">{desc}</p>
                <div className="space-y-2">
                  {rows.map(([label, val]) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-gray-500">{label}</span>
                      <span className="font-semibold">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {[['Ultra-Smooth Ride', 'Variable frequency drive technology'], ['Precision Leveling', 'Plus/minus 3mm accuracy at every floor']].map(([title, sub]) => (
              <div key={title} className="bg-white/80 p-5 rounded-2xl border flex items-center gap-4" style={{ borderColor: BRAND_MID }}>
                <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#e6faf0' }}>
                  <CheckCircle2 size={22} style={{ color: '#38a169' }} />
                </div>
                <div>
                  <div className="font-semibold">{title}</div>
                  <div className="text-sm text-gray-600">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: SMART TECH ===== */}
      <section className="w-full py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 rounded-3xl transform -rotate-3 opacity-20"
                style={{ background: `linear-gradient(135deg, ${BRAND}, #7c3aed)` }} />
              <div className="relative p-6 sm:p-8 rounded-3xl border" style={{ background: `linear-gradient(135deg, ${BRAND_LIGHT}, #fff)`, borderColor: BRAND_MID }}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { Icon: Wifi, label: 'IoT Connected' },
                    { Icon: Cpu, label: 'AI Powered' },
                    { Icon: BarChart3, label: 'Real-Time Data' },
                    { Icon: Clock, label: '24/7 Monitoring' },
                  ].map(({ Icon, label }) => (
                    <div key={label} className="bg-white p-4 rounded-2xl shadow-lg">
                      <Icon size={26} style={{ color: BRAND }} className="mb-2" />
                      <div className="font-semibold text-sm">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: '#f3f0ff' }}>
                <Cpu size={18} style={{ color: '#7c3aed' }} />
                <span className="text-sm font-semibold" style={{ color: '#7c3aed' }}>Smart Technology</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: '#202020' }}>
                IoT-Enabled <span style={{ color: BRAND }}>Intelligent Systems</span>
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Harness the power of AI and IoT for predictive maintenance, real-time monitoring,
                and optimized performance that keeps your elevator running at peak efficiency.
              </p>

              <div className="space-y-3">
                {[
                  { Icon: BarChart3, title: 'Predictive Maintenance', desc: 'Machine learning algorithms predict component failures before they occur, reducing downtime by up to 50%' },
                  { Icon: Wifi, title: 'Remote Monitoring', desc: 'Cloud-based dashboard for real-time performance tracking and instant alerts' },
                  { Icon: TrendingUp, title: 'Smart Destination Control', desc: 'AI-powered traffic management reduces wait times and improves energy efficiency' },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4 p-4 rounded-xl transition-colors"
                    onMouseEnter={e => e.currentTarget.style.background = BRAND_LIGHT}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: BRAND }}>
                      <Icon className="text-white" size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{title}</h4>
                      <p className="text-gray-600 text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: DESIGN ===== */}
    {/* ===== SECTION 5: DESIGN CATALOG ===== */}
      <section className="w-full py-24 bg-gray-50/50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Design <span style={{ color: BRAND }}>Catalog</span></h2>
            <p className="text-gray-500 max-w-xl mx-auto text-center">Hover to preview styles, click the pin to lock your choice.</p>
          </div>
          <div className="flex flex-col gap-6">
            {Object.keys(catalogData).map((key) => {
              const section = catalogData[key];
              const isCurrentlyActive = activeCategory === key;
              const isCurrentlyLocked = lockedCategory === key;

              return (
                <div key={key} onMouseEnter={() => handleMouseEnter(key)} onMouseLeave={handleMouseLeave}
                  className={`border-2 rounded-[2rem] transition-all duration-500 ${isCurrentlyActive ? 'bg-white shadow-2xl border-blue-100' : 'bg-white border-gray-100 opacity-80'}`}>
                  <div className="w-full flex items-center justify-between p-6 md:p-8">
                    <div className="flex items-center gap-6 text-left">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isCurrentlyActive ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                         <Palette size={28} />
                      </div>
                      <div>
                        <span className="text-xl md:text-2xl font-bold block">{section.title}</span>
                        {isCurrentlyLocked && <span className="text-[10px] text-blue-600 font-bold uppercase bg-blue-50 px-2 py-0.5 rounded">Pinned</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={(e) => togglePin(e, key)} className={`p-3 rounded-xl border-2 transition-all ${isCurrentlyLocked ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-100 text-gray-400 hover:text-blue-600'}`}>
                        {isCurrentlyLocked ? <X size={20} /> : <Pin size={20} />}
                      </button>
                      <ChevronDown className={`transition-transform duration-300 ${isCurrentlyActive ? 'rotate-180 text-blue-600' : 'text-gray-300'}`} size={24} />
                    </div>
                  </div>
                  <div className={`overflow-hidden transition-all duration-500 ${isCurrentlyActive ? 'max-h-[5000px] opacity-100 pb-10' : 'max-h-0 opacity-0'}`}>
                    <div className="px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                      {section.items.map((item) => (
                        <div key={item.id} className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all">
                          <div className="h-48 relative overflow-hidden flex items-center justify-center">
                             {key.includes('shades') ? (
                               <div className="w-full h-full" style={{ backgroundColor: item.hex, background: `linear-gradient(135deg, ${item.hex} 0%, rgba(255,255,255,0.3) 100%)` }} />
                             ) : (
                               <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    onError={(e) => { e.target.src = "https://via.placeholder.com/400x400?text=Liftone+Design"; }} />
                             )}
                          </div>
                          <div className="p-5">
                            <h4 className="font-bold text-lg">{item.title}</h4>
                            <p className="text-gray-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== SECTION 6: EFFICIENCY ===== */}
      <section className="w-full py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: '#f0fff4' }}>
                <Leaf size={18} style={{ color: '#38a169' }} />
                <span className="text-sm font-semibold" style={{ color: '#38a169' }}>Sustainability</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: '#202020' }}>
                Energy Efficient and <span style={{ color: BRAND }}>Eco-Friendly</span>
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our regenerative drive technology and smart systems reduce energy consumption
                by up to 40% while maintaining superior performance and comfort.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { Icon: Zap, val: '40%', label: 'Energy Savings', bg: '#f0fff4', col: '#38a169', border: '#c6f6d5' },
                  { Icon: VolumeX, val: '45dB', label: 'Sound Level', bg: BRAND_LIGHT, col: BRAND, border: BRAND_MID },
                  { Icon: Wind, val: '100%', label: 'Fresh Air Circulation', bg: '#fffbeb', col: '#d97706', border: '#fde68a' },
                  { Icon: Thermometer, val: '22°C', label: 'Optimal Climate', bg: '#f3f0ff', col: '#7c3aed', border: '#ddd6fe' },
                ].map(({ Icon, val, label, bg, col, border }) => (
                  <div key={label} className="p-5 rounded-2xl border" style={{ background: `linear-gradient(135deg, ${bg}, #fff)`, borderColor: border }}>
                    <Icon size={28} style={{ color: col }} className="mb-2" />
                    <div className="text-2xl font-bold mb-1" style={{ color: col }}>{val}</div>
                    <div className="text-xs text-gray-600">{label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {['Regenerative drive technology', 'LED lighting throughout', 'Standby power reduction mode', 'Advanced ventilation system'].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={18} style={{ color: '#38a169' }} />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-10 lg:mt-0">
              <div className="absolute inset-0 rounded-3xl transform rotate-3 opacity-20"
                style={{ background: `linear-gradient(135deg, #38a169, ${BRAND})` }} />
              <div className="relative bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border" style={{ borderColor: BRAND_LIGHT }}>
                <h3 className="text-xl font-bold mb-6 text-center">Efficiency Comparison</h3>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Traditional Elevator</span>
                      <span className="text-sm font-bold">100%</span>
                    </div>
                    <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gray-400 w-full rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Our Smart Elevator</span>
                      <span className="text-sm font-bold" style={{ color: '#38a169' }}>60%</span>
                    </div>
                    <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full w-3/5 rounded-full"
                        style={{ background: `linear-gradient(90deg, #38a169, ${BRAND})` }} />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Annual Savings</span>
                      <span className="text-2xl font-bold" style={{ color: '#38a169' }}>$2,400+</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[['A++', 'Energy Rating'], ['ISO', '14001 Certified'], ['LEED', 'Compliant']].map(([val, label]) => (
                    <div key={label} className="p-3 rounded-xl" style={{ background: BRAND_LIGHT }}>
                      <div className="text-xl font-bold" style={{ color: BRAND }}>{val}</div>
                      <div className="text-xs text-gray-600">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 7: CONTACT ===== */}
      <section className="w-full py-20 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)` }}>
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Elevate Your Building?</h2>
            <p className="text-lg md:text-xl mb-12 opacity-90">
              Get a free consultation and discover how our advanced elevator solutions
              can transform your space.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-10">
              {[
                { Icon: Phone, label: 'Emergency Hotline', val: '1-800-ELEVATE', sub: '24/7 Available' },
                { Icon: Clock, label: 'Response Time', val: '< 30 Min', sub: 'Urban Areas' },
                { Icon: Shield, label: 'Warranty', val: '5 Years', sub: 'Full Coverage' },
              ].map(({ Icon, label, val, sub }) => (
                <div key={label} className="p-5 rounded-2xl border border-white/20"
                  style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}>
                  <Icon className="mx-auto mb-3" size={28} />
                  <div className="font-semibold text-sm mb-1">{label}</div>
                  <div className="text-xl font-bold">{val}</div>
                  <div className="text-xs opacity-75">{sub}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl"
                style={{ color: BRAND }}
                onMouseEnter={e => e.currentTarget.style.background = BRAND_LIGHT}
                onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                Schedule Free Consultation
              </button>
              <button className="px-8 py-4 rounded-full font-bold text-lg transition-all border-2 border-white text-white"
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                Download Brochure
              </button>
            </div>

            <div className="mt-10 pt-8 border-t border-white/20">
              <div className="flex flex-wrap justify-center gap-6 text-sm opacity-75">
                {['Free Site Survey', 'No Obligation Quote', 'Expert Consultation'].map(item => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={16} /> {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ServicesPage;