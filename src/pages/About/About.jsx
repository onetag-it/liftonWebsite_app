import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, ArrowRight, Building2, Factory,
  Quote, ChevronLeft, ChevronRight
} from 'lucide-react';

// Swiper Imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css/bundle';

// 1. IMPORT TESTIMONIAL DATA
import { testimonials } from '../../components/Data/AboutPageTestimonials';

// --- HELPER COMPONENT: STAT COUNTER ---
const StatCounter = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  // Change once: true to once: false
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      const duration = 2000;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    } else {
      // Optional: Reset count to 0 when it goes out of view 
      // so it starts from zero again when scrolling back
      setCount(0);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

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
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div {...fadeIn} className="w-full lg:w-1/2">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-4 block underline decoration-2 underline-offset-8">
              Lifton
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#0A1D56] leading-[0.9] mb-8">
              Precision in <br /> Motion.
            </h1>

            <div className="text-slate-500 max-w-xl leading-relaxed border-l-2 border-slate-200 pl-6 space-y-4">
              <p>
                Lifton Elevators manufactures elevators by applying the latest technology
                and improved elevator development skills. Our high-end compact machine room
                elevators incorporate energy-saving technologies that contribute directly
                to a better global environment.
              </p>
              <p className="font-medium text-slate-600">
                LIFTON ELEVATORS is a trusted name in vertical mobility solutions, committed
                to delivering world-class elevators and lifts that blend safety, technology,
                and design excellence.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            className="w-full lg:w-1/2 rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80"
              alt="Modern Architecture"
              className="w-full h-[400px] lg:h-[600px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
<section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
  <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
    {[
      { label: "Installations", value: 2500, suffix: "+" },
      { label: "Cities Reached", value: 45, suffix: "+" },
      { label: "Safety Tests", value: 100, suffix: "%" },
      { label: "Support Hours", value: 24, suffix: "/7" },
    ].map((stat, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 30 }} // Reduced y for subtler motion
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-100px" }} // Changed to once: false
        transition={{ 
          duration: 0.8, 
          delay: i * 0.2, // Increased delay from 0.1 to 0.2 for better visual pacing
          ease: "easeOut" 
        }}
        className="text-center"
      >
        <div className="text-4xl md:text-6xl font-black text-[#0A1D56] mb-2 flex items-center justify-center">
          <StatCounter value={stat.value} />
          <span>{stat.suffix}</span>
        </div>
        <p className="text-blue-600 text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">
          {stat.label}
        </p>
      </motion.div>
    ))}
  </div>
</section>

      {/* 3. OUR MISSION */}
      <section className="py-16 md:py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 gap-6 text-center md:text-left">
          <div className="w-full">
            <h2 className="text-3xl md:text-5xl font-bold text-[#0A1D56] leading-tight">
              The Lifton <br className="hidden md:block" /> Philosophy
            </h2>
          </div>
          <p className="hidden md:block text-slate-500 max-w-xs border-l-2 border-blue-600 pl-4">
            Crafting the future of vertical transit through three core pillars.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-8 bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-all"
          >
            <Building2 className="text-blue-600 mb-6" size={32} />
            <h3 className="text-xl md:text-2xl font-bold mb-4 text-[#0A1D56]">Architectural Seamlessness</h3>
            <p className="text-slate-500 leading-relaxed text-sm md:text-base">
              Integrating elevators into the very DNA of the structure, ensuring long-term value and aesthetic integrity.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-4 bg-[#0A1D56] p-8 md:p-12 rounded-[2rem] text-white shadow-xl flex flex-col justify-center"
          >
            <ShieldCheck className="text-blue-400 mb-6" size={32} />
            <h3 className="text-xl md:text-2xl font-bold mb-4">Unwavering Safety</h3>
            <p className="text-blue-100/80 text-sm">
              Every motion is tracked and managed by advanced safety protocols.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-4 bg-slate-100 p-8 md:p-12 rounded-[2rem] flex flex-col justify-between group"
          >
            <div>
              <Factory className="text-slate-600 mb-6 group-hover:text-blue-600 transition-colors" size={32} />
              <h3 className="text-xl md:text-2xl font-bold text-[#0A1D56] mb-2">Fluid Logistics</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Optimizing traffic flow with intelligent dispatching systems.
              </p>
            </div>
          </motion.div>

          <motion.div className="md:col-span-8 rounded-[2rem] overflow-hidden h-[250px] md:h-auto shadow-lg bg-slate-200">
            <img
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80"
              className="w-full h-full object-cover"
              alt="Logistics Technology"
            />
          </motion.div>
        </div>
      </section>

      {/* 4. ENGINEERING EVOLUTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-4xl font-bold text-[#0A1D56]">Engineering Evolution</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-100 hidden md:block"></div>
          {[
            { year: "1884", title: "The Foundation", text: "Roots in industrial lifting equipment." },
            { year: "2001", title: "Global Expansion", text: "Introduction of MRL technology." },
            { year: "2026", title: "The Smart Era", text: "AI-driven predictive maintenance." }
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

      {/* 5. PROJECT GALLERY LINKED */}
      <section className="py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-6 text-center md:text-left">
          <div>
            <h2 className="text-4xl font-bold text-[#0A1D56]">Portfolio</h2>
            <p className="text-slate-500 mt-2">Witness our precision across global skylines.</p>
          </div>
          <Link
            to="/portfolio"
            className="bg-[#0A1D56] text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-blue-600 transition-all shadow-lg text-sm font-bold group"
          >
            View All Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { cat: "Commercial", title: "Modern Hubs", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80" },
            { cat: "Hospitality", title: "Hotel Interiors", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80", shift: true },
            { cat: "Residential", title: "Luxury Living", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80" }
          ].map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className={`h-[450px] rounded-3xl bg-slate-200 overflow-hidden shadow-lg relative group ${project.shift ? 'md:translate-y-12' : ''}`}
            >
              <img src={project.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={project.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D56]/80 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-8 left-8 text-white z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0">
                <p className="text-blue-400 text-xs font-black uppercase tracking-widest mb-2">{project.cat}</p>
                <p className="font-bold text-2xl">{project.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION - UPDATED */}
      <section className="py-20 md:py-32 bg-slate-50 overflow-hidden">
        <style dangerouslySetInnerHTML={{ __html: `
          .testimonial-swiper {
            padding-bottom: 50px !important; 
          }
          .testimonial-swiper .swiper-pagination-bullets {
            bottom: 0px !important;
          }
          .testimonial-swiper .swiper-pagination-bullet-active {
            background: #2563eb !important;
          }
        `}} />

        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-3">Testimonials</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-[#0A1D56]">Voices of Trust</h3>
          </div>

          <div className="max-w-5xl mx-auto relative group">
            <button className="swiper-prev absolute left-[-80px] top-1/2 -translate-y-1/2 z-10 text-slate-300 hover:text-blue-600 transition-all hidden lg:flex">
              <ChevronLeft size={40} strokeWidth={1.5} />
            </button>
            <button className="swiper-next absolute right-[-80px] top-1/2 -translate-y-1/2 z-10 text-slate-300 hover:text-blue-600 transition-all hidden lg:flex">
              <ChevronRight size={40} strokeWidth={1.5} />
            </button>

            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={20}
              loop={true}
              autoHeight={true} 
              grabCursor={true}
              centeredSlides={true}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true, dynamicBullets: true }}
              navigation={{ nextEl: '.swiper-next', prevEl: '.swiper-prev' }}
              className="testimonial-swiper"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  {/* h-auto + min-h ensure dynamic resizing */}
                  <div className="bg-white p-8 md:p-16 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col items-center text-center mx-2 md:mx-4 
                                  h-auto min-h-fit md:min-h-[400px] transition-all">
                    
                    <div className="w-full flex-grow flex flex-col items-center">
                      <div className="bg-blue-50 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-6 md:mb-8 shrink-0">
                        <Quote className="text-blue-600 w-6 h-6 md:w-8 md:h-8" />
                      </div>

                      <p className="text-lg md:text-2xl text-slate-700 leading-relaxed italic mb-6 md:mb-8 max-w-full break-words">
                        "{item.text}"
                      </p>
                    </div>

                    {/* mt-auto removed to prevent pushing to bottom of fixed container */}
                    <div className="flex flex-col items-center gap-3 md:gap-4 mt-4 shrink-0 border-t border-slate-50 pt-6 w-full">
                      <img 
                        src={item.image} 
                        className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-blue-100 shadow-sm object-cover" 
                        alt={item.author} 
                      />
                      <div>
                        <p className="font-bold text-base md:text-lg text-[#0A1D56]">{item.author}</p>
                        <p className="text-blue-600 text-[10px] md:text-xs uppercase font-black tracking-widest mt-1">
                          {item.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* 7. ARCHITECTS OF MOTION */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1D56]">Architects of Motion</h2>
          <p className="text-slate-500 mt-2 italic">Directly powering the next generation of transport</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {[11, 12, 13, 14].map((i) => (
            <motion.div key={i} whileHover={{ y: -5 }} className="group text-center">
              <div className="bg-slate-200 aspect-[4/5] rounded-[2rem] mb-4 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 shadow-md">
                <img src={`https://i.pravatar.cc/400?img=${i}`} alt="Team" className="w-full h-full object-cover" />
              </div>
              <h5 className="font-bold text-lg text-[#0A1D56]">Senior Engineer</h5>
              <p className="text-blue-600 text-[10px] font-bold uppercase tracking-widest">Department Head</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. SUSTAINABILITY */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 bg-[#0A1D56] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl">
            <div className="p-10 md:p-16 lg:p-24 text-white flex flex-col justify-center order-2 lg:order-1">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Sustainability <br /> by Design.</h2>
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
                <div>
                  <div className="text-3xl md:text-4xl font-black italic">40%</div>
                  <p className="text-blue-300 text-[10px] font-bold uppercase tracking-widest mt-2">Energy Reduction</p>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-black italic">85%</div>
                  <p className="text-blue-300 text-[10px] font-bold uppercase tracking-widest mt-2">Recyclable</p>
                </div>
              </div>
              <motion.button whileTap={{ scale: 0.95 }} className="mt-12 w-fit bg-blue-600 text-white px-10 py-4 rounded-full font-bold flex items-center gap-3 transition-all hover:bg-blue-700">
                Request Inquiry <ArrowRight size={20} />
              </motion.button>
            </div>
            <div className="h-[300px] lg:h-auto order-1 lg:order-2 relative">
              <img src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80" className="w-full h-full object-cover absolute inset-0" alt="Eco" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;