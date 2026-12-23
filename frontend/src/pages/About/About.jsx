import { handleImageError, imageUrl } from "../../config/images";
import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, ArrowRight, Building2, Factory,
  Quote, ChevronLeft, ChevronRight, CheckCircle2,
  Cpu, Wrench, Eye, Target, Sparkles, Award,
  Sliders, PhoneCall, Layers, ArrowUpRight,
  Radio, Fingerprint, ScanFace, KeyRound, Video,
  RadioTower, Phone, HandMetal, Bell, Zap
} from 'lucide-react';

// Swiper Imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css/bundle';

// Import Testimonial Data
import { testimonials } from '../../components/Data/AboutPageTestimonials';
const homeImg = imageUrl("images/home_image.webp");

// ============================================
// 3D ICON COMPONENT (Modern Isometric Badge)
// ============================================
const ThreeDIconBadge = ({ 
  icon: Icon, 
  gradient = "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", 
  glowColor = "#2563eb", 
  borderHighlight = "rgba(147, 197, 253, 0.6)", 
  size = "md" 
}) => {
  const sizeMap = {
    sm: { container: "w-11 h-11", icon: "w-5 h-5", radius: "rounded-xl", translateZ: "12px" },
    md: { container: "w-14 h-14", icon: "w-6 h-6", radius: "rounded-2xl", translateZ: "16px" },
    lg: { container: "w-16 h-16", icon: "w-8 h-8", radius: "rounded-2xl", translateZ: "20px" },
    xl: { container: "w-20 h-20", icon: "w-9 h-9", radius: "rounded-[1.4rem]", translateZ: "22px" }
  };

  const current = sizeMap[size] || sizeMap.md;

  return (
    <div className="relative group/icon perspective-1000 inline-block">
      {/* Ambient Radial Underglow */}
      <div
        className={`absolute inset-0 ${current.radius} blur-lg opacity-40 transition-opacity duration-500 group-hover:opacity-80`}
        style={{ backgroundColor: glowColor }}
      />

      {/* 3D Tilted Base Tile */}
      <motion.div
        whileHover={{
          rotateX: 12,
          rotateY: -12,
          y: -4,
          boxShadow: `0 20px 30px -10px ${glowColor}60, inset 0 2px 2px rgba(255, 255, 255, 0.7)`
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`relative ${current.container} ${current.radius} flex items-center justify-center transition-all duration-300`}
        style={{
          background: gradient,
          border: `1.5px solid ${borderHighlight}`,
          boxShadow: `0 12px 24px -6px ${glowColor}40, 0 4px 10px -2px ${glowColor}25, inset 0 1px 1px rgba(255,255,255,0.7), inset 0 -4px 8px rgba(0,0,0,0.25)`,
          transformStyle: "preserve-3d"
        }}
      >
        {/* Specular Curved Highlight */}
        <div className={`absolute top-0 left-0 right-0 h-1/2 ${current.radius} bg-gradient-to-b from-white/35 to-transparent pointer-events-none`} />

        {/* Floating 3D Foreground Icon */}
        <div
          className="relative z-10 transition-transform duration-300 group-hover/icon:scale-110 drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)]"
          style={{ transform: `translateZ(${current.translateZ})` }}
        >
          {Icon && <Icon className={`${current.icon} text-white stroke-[2.2]`} />}
        </div>
      </motion.div>
    </div>
  );
};

// --- HELPER COMPONENT: STAT COUNTER ---
const StatCounter = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value, 10);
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
      return () => {
        clearInterval(timer);
        setCount(0);
      };
    }
  }, [isInView, value]);

  return <span ref={ref}>{(isInView ? count : 0).toLocaleString()}</span>;
};

const About = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const solutions = [
    { label: "Passenger Elevators", to: "/products#machine-room-elevator" },
    { label: "Home Elevators", to: "/products#home-elevator" },
    { label: "MRL Elevators", to: "/products#machine-room-less-mrl-elevator" },
    { label: "Hospital Elevators", to: "/products#hospital-elevators" },
    { label: "Panoramic & Glass Elevators", to: "/products#panoramic-elevator" },
    { label: "Hydraulic Elevators", to: "/products?subcategory=Hydraulic%20Elevator#home-elevator" },
    { label: "Car Elevators", to: "/products#car-elevator" },
    { label: "Dumbwaiters", to: "/products#dumbwaiter-elevators" },
    { label: "Elevator Modernization & Upgradation", to: "/services?category=upgradation#services" },
    { label: "Annual Maintenance Contracts (AMC)", to: "/services?category=amc#services" }
  ];

  // Smart Tech with individual icons and unique 3D colors
  const smartTechItems = [
    { name: "RFID & Smart Card Access", icon: Radio, gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)", glow: "#2563eb", border: "rgba(147, 197, 253, 0.6)" },
    { name: "Biometric Access", icon: Fingerprint, gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)", glow: "#0891b2", border: "rgba(165, 243, 252, 0.6)" },
    { name: "Face Recognition", icon: ScanFace, gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)", glow: "#7c3aed", border: "rgba(196, 181, 253, 0.6)" },
    { name: "Password / PIN Access", icon: KeyRound, gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", glow: "#d97706", border: "rgba(253, 230, 138, 0.6)" },
    { name: "CCTV Surveillance", icon: Video, gradient: "linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)", glow: "#dc2626", border: "rgba(254, 202, 202, 0.6)" },
    { name: "GSM Communication", icon: RadioTower, gradient: "linear-gradient(135deg, #10b981 0%, #047857 100%)", glow: "#059669", border: "rgba(110, 231, 183, 0.6)" },
    { name: "Intercom Systems", icon: Phone, gradient: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)", glow: "#4f46e5", border: "rgba(199, 210, 254, 0.6)" },
    { name: "Touchless Controls", icon: HandMetal, gradient: "linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)", glow: "#0d9488", border: "rgba(153, 246, 228, 0.6)" },
    { name: "Emergency Alarm", icon: Bell, gradient: "linear-gradient(135deg, #f97316 0%, #c2410c 100%)", glow: "#ea580c", border: "rgba(254, 215, 170, 0.6)" },
    { name: "ARD Systems", icon: Zap, gradient: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)", glow: "#db2777", border: "rgba(251, 207, 232, 0.6)" }
  ];

  const processSteps = [
    "Consultation", "Site Survey", "Design", "Engineering",
    "Manufacturing", "Installation", "Testing", "Commissioning", "AMC & Service"
  ];

  const compliancePoints = [
    "Compliance with applicable Indian elevator safety standards",
    "Quality-tested elevator components",
    "Advanced safety and protection systems",
    "Proper installation and commissioning practices",
    "Regular maintenance and preventive service",
    "Reliable emergency and safety systems",
    "Focus on passenger safety and smooth operation"
  ];

  // 5 Pillars with distinct 3D Palettes
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Safety First",
      desc: "Essential safety interlocks and protective systems to guarantee passenger well-being at all times.",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      glow: "#2563eb",
      border: "rgba(147, 197, 253, 0.6)"
    },
    {
      icon: Award,
      title: "Quality Without Compromise",
      desc: "From durable cabin interiors to robust hoist mechanisms, we adhere to rigorous manufacturing specs.",
      gradient: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
      glow: "#059669",
      border: "rgba(110, 231, 183, 0.6)"
    },
    {
      icon: Cpu,
      title: "Advanced Technology",
      desc: "Continuous integration of ARD, GSM, touchless sensors, smart dispatching, and biometric controls.",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
      glow: "#7c3aed",
      border: "rgba(196, 181, 253, 0.6)"
    },
    {
      icon: Sliders,
      title: "Designed for You",
      desc: "Customized cabin finishes, lighting, panels, and handrails tailored to your architectural style.",
      gradient: "linear-gradient(135deg, #f97316 0%, #c2410c 100%)",
      glow: "#ea580c",
      border: "rgba(254, 215, 170, 0.6)"
    },
    {
      icon: Wrench,
      title: "Reliable Service",
      desc: "Preventive AMC schedules, rapid-response breakdown support, and modernization packages.",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)",
      glow: "#0891b2",
      border: "rgba(165, 243, 252, 0.6)"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F9FF] font-sans text-slate-900 overflow-x-hidden">

      {/* 1. HERO SECTION */}
      <section className="pt-32 pb-16 px-6 container mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div {...fadeIn} className="w-full lg:w-1/2">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-4 block underline decoration-2 underline-offset-8">
              Lifton Elevators
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#0A1D56] leading-tight md:leading-[1.1] mb-8">
              Elevating Standards. <br className="hidden sm:inline" />
              Building Trust.
            </h1>

            <div className="max-w-xl space-y-4 border-l-2 border-slate-200 pl-6 text-slate-500 leading-relaxed mb-8">
              <p>
                At Lifton Elevators, we believe an elevator is more than just a means of moving people between floors. It is an essential part of every modern building—combining safety, technology, comfort, reliability, and design.
              </p>
              <p>
                We provide complete elevator solutions for residential, commercial, industrial, healthcare, and institutional projects. From consultation and design to manufacturing, installation, testing, commissioning, and after-sales service, our team works closely with customers to deliver solutions tailored to their exact needs.
              </p>
              <p className="font-medium text-slate-700">
                With a strong focus on quality engineering, advanced technology, and customer satisfaction, Lifton Elevators continues to build long-term relationships by delivering dependable vertical transportation solutions.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-[#0A1D56] hover:bg-blue-600 text-white px-8 py-3.5 rounded-full font-bold text-sm flex items-center gap-2 transition-all shadow-md group"
              >
                Explore Our Elevators
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="bg-white hover:bg-slate-50 text-[#0A1D56] border border-slate-200 px-8 py-3.5 rounded-full font-bold text-sm flex items-center gap-2 transition-all shadow-sm"
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 rounded-[2.5rem] overflow-hidden shadow-2xl relative"
          >
            <img
              onError={handleImageError}
              loading="eager"
              fetchPriority="high"
              src={homeImg}
              alt="Modern Architecture"
              className="w-full h-[450px] lg:h-[620px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D56]/80 via-transparent to-transparent flex items-end p-8 md:p-12">
              <div className="text-white">
                <span className="text-blue-300 uppercase tracking-widest text-xs font-bold block mb-1">Standard IS 17900</span>
                <p className="text-2xl font-bold">Engineering Safe Vertical Mobility</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Installations", value: 2454, suffix: "+" },
            { label: "Cities Reached", value: 21, suffix: "+" },
            { label: "Safety Tests", value: 100, suffix: "%" },
            { label: "Support Hours", value: 24, suffix: "/7" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: "easeOut" }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-[#0A1D56] mb-2 flex items-center justify-center">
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

      {/* 3. MISSION & VISION (3D ICON BADGES) */}
      <section className="py-20 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            {...fadeIn}
            whileHover={{ y: -6 }}
            className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden transition-all duration-300"
          >
            <div className="mb-6">
              <ThreeDIconBadge
                icon={Target}
                gradient="linear-gradient(135deg, #10b981 0%, #047857 100%)"
                glowColor="#059669"
                borderHighlight="rgba(110, 231, 183, 0.6)"
                size="lg"
              />
            </div>
            <h3 className="text-2xl font-bold text-[#0A1D56] mb-4">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              To provide safe, reliable, and technologically advanced elevator solutions that make vertical mobility smarter, smoother, and more comfortable.
            </p>
          </motion.div>

          <motion.div
            {...fadeIn}
            whileHover={{ y: -6 }}
            className="bg-[#0A1D56] text-white p-8 md:p-12 rounded-[2rem] shadow-xl relative overflow-hidden transition-all duration-300"
          >
            <div className="mb-6">
              <ThreeDIconBadge
                icon={Eye}
                gradient="linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
                glowColor="#2563eb"
                borderHighlight="rgba(147, 197, 253, 0.6)"
                size="lg"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-blue-100/90 leading-relaxed">
              To become a trusted and innovative elevator brand, recognized for engineering excellence, premium design, advanced technology, and exceptional customer service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. CORE PILLARS & VALUES (3D MULTI-COLORED BADGES) */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Why Choose Us</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0A1D56] mt-2">The Pillars of Our Craft</h2>
            <p className="text-slate-500 mt-4 text-sm md:text-base">
              Every system is engineered from the ground up to ensure structural integrity and long-term peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between group transition-all duration-300"
              >
                <div>
                  <div className="mb-6">
                    <ThreeDIconBadge
                      icon={pillar.icon}
                      gradient={pillar.gradient}
                      glowColor={pillar.glow}
                      borderHighlight={pillar.border}
                      size="md"
                    />
                  </div>
                  <h4 className="text-lg font-bold text-[#0A1D56] mb-3 group-hover:text-blue-600 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. IS 17900 SAFETY & REGULATION COMPLIANCE */}
      <section className="py-24 container mx-auto px-6">
        <div className="bg-[#0A1D56] rounded-[2.5rem] p-8 md:p-16 text-white shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-4 border border-blue-400/30">
                Lift Regulation Act IS 17900
              </span>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                Designed with Safety at the Core
              </h2>
              <p className="text-blue-100/80 mb-6 leading-relaxed">
                At Lifton Elevators, safety is our highest priority. Our elevator systems are designed, engineered, and manufactured in accordance with the applicable requirements of <strong className="text-white">IS 17900</strong>—the Indian Standard for lift construction and installation.
              </p>
              <p className="text-blue-100/70 text-sm leading-relaxed mb-8">
                We combine quality-tested components, failsafe braking systems, and certified engineering workflows to deliver safe, reliable operation on every trip.
              </p>
              <div className="flex items-center gap-3 text-blue-300 font-semibold text-sm">
                <ThreeDIconBadge
                  icon={ShieldCheck}
                  gradient="linear-gradient(135deg, #10b981 0%, #047857 100%)"
                  glowColor="#059669"
                  borderHighlight="rgba(110, 231, 183, 0.6)"
                  size="sm"
                />
                <span>Zero Compromise on Passenger Security</span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <ThreeDIconBadge
                  icon={Sparkles}
                  gradient="linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
                  glowColor="#2563eb"
                  borderHighlight="rgba(147, 197, 253, 0.6)"
                  size="sm"
                />
                <h4 className="text-xl font-bold text-white">
                  Our Commitment
                </h4>
              </div>
              <ul className="space-y-3.5">
                {compliancePoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-blue-100/90">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMPLETE ELEVATOR SOLUTIONS SUITE */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Our Offerings</span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#0A1D56] mt-2">Complete Elevator Solutions</h2>
            </div>
            <Link
              to="/products"
              className="text-blue-600 font-bold text-sm flex items-center gap-2 hover:translate-x-1 transition-transform"
            >
              Browse Full Catalog <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {solutions.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ scale: 1.02, y: -2 }}
                className="bg-[#F9F9FF] p-6 rounded-2xl border border-slate-100 group hover:bg-[#0A1D56] hover:text-white transition-all shadow-sm"
              >
                <Link
                  to={item.to}
                  className="flex items-center justify-between gap-2 font-semibold text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  <span className="transition-colors">{item.label}</span>
                  <ArrowUpRight size={18} className="text-slate-400 group-hover:text-blue-400 transition-colors shrink-0" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SMART & SECURE ELEVATOR TECHNOLOGY (3D PILL BADGES) */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Intelligent Integration</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0A1D56] mt-2">Smart & Secure Technology</h2>
          <p className="text-slate-500 mt-4 text-sm md:text-base">
            Modern buildings demand seamless connectivity and enhanced security. We integrate high-precision smart tech into every system.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
          {smartTechItems.map((tech, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -4, scale: 1.03 }}
              className="bg-white border border-slate-200 text-[#0A1D56] px-4 py-2.5 rounded-2xl text-xs md:text-sm font-semibold shadow-sm hover:border-blue-400 hover:shadow-md transition-all flex items-center gap-3 cursor-pointer"
            >
              <ThreeDIconBadge
                icon={tech.icon}
                gradient={tech.gradient}
                glowColor={tech.glow}
                borderHighlight={tech.border}
                size="sm"
              />
              <span>{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. FROM CONCEPT TO COMPLETION (PROCESS) */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Lifecycle Support</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0A1D56] mt-2">From Concept to Completion</h2>
            <p className="text-slate-500 mt-3 text-sm">
              Our experienced team coordinates every stage for a dependable, transparent experience.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3 text-center">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 group-hover:border-blue-500 group-hover:shadow-md transition-all h-full flex flex-col items-center justify-center">
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">
                    0{idx + 1}
                  </span>
                  <p className="font-bold text-[#0A1D56] text-xs sm:text-sm">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS (3D QUOTE BADGE) */}
      <section className="py-20 md:py-32 bg-white overflow-hidden">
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
            <button className="swiper-prev absolute left-[-60px] lg:left-[-80px] top-1/2 -translate-y-1/2 z-10 text-slate-300 hover:text-blue-600 transition-all hidden lg:flex">
              <ChevronLeft size={40} strokeWidth={1.5} />
            </button>
            <button className="swiper-next absolute right-[-60px] lg:right-[-80px] top-1/2 -translate-y-1/2 z-10 text-slate-300 hover:text-blue-600 transition-all hidden lg:flex">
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
                  <div className="bg-[#F9F9FF] p-8 md:p-16 rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center text-center mx-2 md:mx-4 h-auto min-h-fit md:min-h-[400px]">
                    <div className="w-full flex-grow flex flex-col items-center">
                      <div className="mb-6 md:mb-8 shrink-0">
                        <ThreeDIconBadge
                          icon={Quote}
                          gradient="linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
                          glowColor="#2563eb"
                          borderHighlight="rgba(147, 197, 253, 0.6)"
                          size="md"
                        />
                      </div>
                      <p className="text-lg md:text-2xl text-slate-700 leading-relaxed italic mb-6 md:mb-8 max-w-full break-words">
                        "{item.text}"
                      </p>
                    </div>

                    <div className="flex flex-col items-center gap-3 md:gap-4 mt-4 shrink-0 border-t border-slate-200/60 pt-6 w-full">
                      <img
                        onError={handleImageError}
                        loading="lazy"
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

      {/* 10. CALL TO ACTION */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="bg-gradient-to-br from-[#0A1D56] to-blue-950 rounded-[2.5rem] md:rounded-[4rem] p-10 md:p-20 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="max-w-3xl mx-auto relative z-10">
              <span className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-3 block">
                Lifton Elevators
              </span>
              <h2 className="text-3xl md:text-6xl font-bold mb-6">
                Smart Mobility. Safe Journeys. Superior Elevation.
              </h2>
              <p className="text-blue-100/80 text-sm md:text-base leading-relaxed mb-10">
                Whether it is a private residence, residential high-rise, hospital, commercial complex, or industrial facility, Lifton Elevators delivers engineered vertical mobility built to perform for years to come.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/products"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-sm transition-all flex items-center gap-2 shadow-lg"
                >
                  Explore Our Elevators <ArrowRight size={18} />
                </Link>
                <Link
                  to="/contact"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-sm transition-all flex items-center gap-2"
                >
                  <PhoneCall size={18} /> Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;