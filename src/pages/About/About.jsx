import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Zap, 
  Settings, 
  ArrowRight, 
  Building2, 
  Factory,
  Quote
} from 'lucide-react';

const About = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="min-h-screen bg-[#F9F9FF] font-sans text-slate-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="pt-32 pb-16 px-6 container mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div {...fadeIn} className="w-full md:w-1/2">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-4 block underline decoration-2 underline-offset-8">
              Lifton Mobility
            </span>
            <h1 className="text-6xl md:text-8xl font-bold text-[#0A1D56] leading-[0.9] mb-8">
              Precision in <br/> Motion.
            </h1>
            <p className="text-slate-500 max-w-sm leading-relaxed border-l-2 border-slate-200 pl-6">
              Establishing the framework for modern architecture through seamless vertical movement and engineering.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            className="w-full md:w-1/2 rounded-[2rem] overflow-hidden shadow-2xl"
          >
             <img 
               src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80" 
               alt="Modern Architecture" 
               className="w-full h-[350px] md:h-[500px] object-cover" 
             />
          </motion.div>
        </div>
      </section>

      {/* 2. STATS STRIP (The Bridge) */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Installations", value: "2,500+" },
            { label: "Cities Reached", value: "45+" },
            { label: "Safety Tests", value: "100%" },
            { label: "Support", value: "24/7" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-5xl font-black text-[#0A1D56] mb-1">{stat.value}</div>
              <p className="text-blue-600 text-[10px] md:text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OUR MISSION (Bento Grid) */}
      <section className="py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
           <h2 className="text-4xl md:text-5xl font-bold text-[#0A1D56]">The Lifton <br/>Philosophy</h2>
           <p className="text-slate-500 max-w-xs">Crafting the future of vertical transit through three core pillars.</p>
        </div>
        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-8 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-50 hover:shadow-xl transition-all duration-500">
            <Building2 className="text-blue-600 mb-6" size={32} />
            <h3 className="text-2xl font-bold mb-4 text-[#0A1D56]">Architectural Seamlessness</h3>
            <p className="text-slate-500 leading-relaxed">Integrating elevators into the very DNA of the structure, ensuring long-term value and aesthetic integrity for high-end developments.</p>
          </div>
          <div className="md:col-span-4 bg-blue-600 p-8 md:p-12 rounded-3xl text-white shadow-xl flex flex-col justify-center">
            <ShieldCheck className="text-blue-200 mb-6" size={32} />
            <h3 className="text-2xl font-bold mb-4">Unwavering Safety</h3>
            <p className="text-blue-100">Every motion is tracked and managed by advanced safety protocols, ensuring total peace of mind for every passenger.</p>
          </div>
          <div className="md:col-span-4 bg-slate-200 p-8 md:p-12 rounded-3xl min-h-[250px] flex flex-col justify-end">
             <Factory className="text-slate-600 mb-6" size={32} />
             <h3 className="text-2xl font-bold text-[#0A1D56]">Fluid Logistics</h3>
          </div>
          <div className="md:col-span-8 rounded-3xl overflow-hidden min-h-[300px]">
             <img src="https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Logistics" />
          </div>
        </div>
      </section>

      {/* 4. ENGINEERING EVOLUTION (Timeline) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-4xl font-bold text-[#0A1D56]">Engineering Evolution</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-100 hidden md:block"></div>
          {[ 
            { year: "1884", title: "The Foundation", text: "Roots in industrial lifting equipment and heavy-duty engineering." },
            { year: "2001", title: "Global Expansion", text: "Introduction of eco-friendly Machine Room-Less (MRL) technology." },
            { year: "2026", title: "The Smart Era", text: "AI-driven predictive maintenance and ultra-efficient mobility." }
          ].map((item, idx) => (
            <motion.div key={idx} {...fadeIn} className={`flex flex-col md:flex-row items-center mb-20 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2 p-6 text-center md:text-left">
                <span className="text-6xl font-black text-slate-100 block mb-2">{item.year}</span>
                <h4 className="text-xl font-bold mb-2 text-[#0A1D56]">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{item.text}</p>
              </div>
              <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-md z-10 hidden md:block"></div>
              <div className="md:w-1/2"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. PROJECT GALLERY */}
      <section className="py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
           <div>
              <h2 className="text-4xl font-bold text-[#0A1D56]">Portfolio</h2>
              <p className="text-slate-500 mt-2">Witness our precision across global skylines.</p>
           </div>
           <button className="bg-[#0A1D56] text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-blue-600 transition-all shadow-lg text-sm font-bold">
             View All Projects <ArrowRight size={18}/>
           </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <motion.div whileHover={{y: -10}} className="h-[450px] rounded-3xl bg-slate-200 overflow-hidden shadow-lg">
             <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Commercial" />
           </motion.div>
           <motion.div whileHover={{y: -10}} className="h-[450px] rounded-3xl bg-slate-200 overflow-hidden shadow-lg md:translate-y-12">
             <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Interior" />
           </motion.div>
           <motion.div whileHover={{y: -10}} className="h-[450px] rounded-3xl bg-slate-200 overflow-hidden shadow-lg">
             <img src="https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Residential" />
           </motion.div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-blue-600 font-bold mb-12 uppercase tracking-widest text-center text-xs">Testimonials</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100 relative">
                <Quote className="text-blue-100 absolute top-8 left-8" size={48} />
                <p className="relative z-10 text-slate-600 leading-relaxed italic mb-6">"Lifton Elevators transformed our commercial complex. Their MRL technology is silent, fast, and remarkably energy-efficient."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                    <img src="https://i.pravatar.cc/100?img=33" alt="Client" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Estate Manager</p>
                    <p className="text-blue-600 text-[10px] uppercase font-bold">Skyline Heights</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100 relative">
                <Quote className="text-blue-100 absolute top-8 left-8" size={48} />
                <p className="relative z-10 text-slate-600 leading-relaxed italic mb-6">"The customization options allowed us to match the elevator interior perfectly with our hotel's luxury lobby aesthetic."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                    <img src="https://i.pravatar.cc/100?img=12" alt="Client" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Chief Architect</p>
                    <p className="text-blue-600 text-[10px] uppercase font-bold">Grand Plaza</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ARCHITECTS OF MOTION (Team) */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1D56]">Architects of Motion</h2>
          <p className="text-slate-500 mt-2 italic">Directly powering the next generation of transport</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {[11, 12, 13, 14].map((i) => (
            <motion.div key={i} whileHover={{y: -5}} className="group">
              <div className="bg-slate-200 aspect-[4/5] rounded-[2rem] mb-4 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 shadow-md">
                <img src={`https://i.pravatar.cc/400?img=${i}`} alt="Team" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700" />
              </div>
              <h5 className="font-bold text-lg text-center">Senior Engineer</h5>
              <p className="text-blue-600 text-[10px] font-bold uppercase tracking-widest text-center">Department Head</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. SUSTAINABILITY (FULLY RESPONSIVE FIX) */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 bg-[#0A1D56] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl">
            {/* Text Side - Always shows first on Mobile via 'order' if needed, but standard grid works best here */}
            <div className="p-10 md:p-16 lg:p-24 text-white flex flex-col justify-center order-2 lg:order-1">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Sustainability <br className="hidden md:block"/> by Design.</h2>
              <p className="text-blue-100/80 mb-10 max-w-md leading-relaxed">
                Our modern solutions are engineered to save energy and time, contributing to a sustainable global environment through 100% recyclable components.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
                <div>
                  <div className="text-3xl md:text-4xl font-black text-white italic">40%</div>
                  <p className="text-blue-300 text-[10px] md:text-xs font-bold uppercase tracking-widest mt-2">Energy Reduction</p>
                </div>
                <div>
                  <div className="text-4xl md:text-4xl font-black text-white italic">85%</div>
                  <p className="text-blue-300 text-[10px] md:text-xs font-bold uppercase tracking-widest mt-2">Recyclable</p>
                </div>
              </div>
              <motion.button whileTap={{scale: 0.95}} className="mt-12 w-fit bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full font-bold flex items-center gap-3 transition-all">
                 Request Inquiry <ArrowRight size={20} />
              </motion.button>
            </div>
            
            {/* Image Side - Fixed height for mobile, covers space for desktop */}
            <div className="h-[300px] lg:h-auto order-1 lg:order-2 relative">
               <img 
                 src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80" 
                 className="w-full h-full object-cover absolute inset-0" 
                 alt="Eco-friendly manufacturing" 
               />
               <div className="absolute inset-0 bg-blue-900/20 lg:bg-transparent"></div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;