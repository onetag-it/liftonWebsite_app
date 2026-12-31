import { handleImageError, imageUrl } from "../../config/images";
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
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
  ArrowUp,
  Target,
  Rocket,
  Handshake,
} from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform, useInView } from "framer-motion";
import WhyChooseUsSectionData from "../../components/Data/WhyChooseUsSection";
const Cover_Image = imageUrl("images/Cover_background/Cover_background1.jpg");

// ============================================
// CONSTANTS
// ============================================
const BRAND = "#155dfc";
const BRAND_DARK = "#0f46c7";
const BRAND_LIGHT = "#e8effe";
const BRAND_MID = "#c7d8fd";
const TEXT = "#121212";

const MotionLink = motion(Link);

// ============================================
// 3D ICON COMPONENT (Modern Isometric Visual)
// ============================================
const ThreeDIconBadge = ({ icon: Icon, gradient, glowColor, borderHighlight }) => (
  <div className="relative group/icon perspective-1000">
    {/* Ambient Glow */}
    <div
      className="absolute inset-0 rounded-2xl blur-xl opacity-40 transition-opacity duration-500 group-hover:opacity-75"
      style={{ backgroundColor: glowColor }}
    />

    {/* 3D Base Tile */}
    <motion.div
      whileHover={{
        rotateX: 12,
        rotateY: -12,
        y: -4,
        boxShadow: `0 24px 38px -10px ${glowColor}50, inset 0 2px 2px rgba(255, 255, 255, 0.6)`,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative w-20 h-20 rounded-2xl flex items-center justify-center p-4 transition-all duration-300"
      style={{
        background: gradient,
        border: `1.5px solid ${borderHighlight}`,
        boxShadow: `0 14px 28px -6px ${glowColor}40, 0 6px 12px -4px ${glowColor}25, inset 0 1px 1px rgba(255,255,255,0.7), inset 0 -4px 8px rgba(0,0,0,0.25)`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Light Reflection Curve */}
      <div className="absolute top-0 left-0 right-0 h-1/2 rounded-t-2xl bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />

      {/* Floating 3D Foreground Icon */}
      <div
        className="relative z-10 transition-transform duration-300 group-hover/icon:scale-110 drop-shadow-[0_6px_6px_rgba(0,0,0,0.35)]"
        style={{ transform: "translateZ(20px)" }}
      >
        <Icon className="w-9 h-9 text-white stroke-[2.2]" />
      </div>
    </motion.div>
  </div>
);

// ============================================
// HELPER COMPONENTS
// ============================================
export const ScrollVelocityContainer = ({ children, className = "" }) => (
  <div className={`relative w-full overflow-hidden ${className}`}>
    {children}
  </div>
);

export const ScrollVelocityRow = ({
  children,
  baseVelocity = 10,
  direction = 1,
  className = "",
}) => (
  <motion.div
    className={`flex whitespace-nowrap ${className}`}
    animate={{
      x: direction === 1 ? ["0%", "-50%"] : ["-50%", "0%"],
    }}
    transition={{
      repeat: Infinity,
      ease: "linear",
      duration: 100 / baseVelocity,
    }}
  >
    {children}
    {children}
  </motion.div>
);

const Counter = ({ value }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const isInView = useInView(counterRef, { once: true, amount: 0.5 });

  const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = numericValue;
    if (end === 0) {
      setCount(0);
      return;
    }

    const duration = 1500;
    const startTime = performance.now();
    let animationFrame;

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      start = easeOut * end;
      setCount(Math.floor(start));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [isInView, numericValue]);

  return (
    <span ref={counterRef} style={{ color: BRAND }}>
      {count}
      {suffix}
    </span>
  );
};

const AnimatedStats = ({ data }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const isNumeric = (str) => {
    const textValues = ["24/7", "24x7", "N/A", "TBD"];
    if (textValues.includes(str)) return false;
    return /^[\d+]+$/.test(str);
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={{
        visible: { transition: { staggerChildren: 0.2 } },
      }}
      className="my-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
    >
      {data.map(([val, label]) => {
        const isNumber = isNumeric(val);

        return (
          <motion.div
            key={label}
            variants={itemVariants}
            className="text-center group"
          >
            <div
              className="text-3xl lg:text-5xl font-extrabold transition-transform duration-300 group-hover:scale-110"
              style={{ color: BRAND }}
            >
              {isNumber ? (
                <Counter value={val} />
              ) : (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ color: BRAND }}
                >
                  {val}
                </motion.span>
              )}
            </div>
            <div className="text-xs lg:text-sm uppercase tracking-widest font-bold text-gray-400 group-hover:text-gray-600 transition-colors">
              {label}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

const getIcon = (iconName, props) => {
  const IconMap = {
    Shield,
    Leaf,
    Award,
    Users,
    Palette,
    TrendingUp,
    Clock,
    CheckCircle,
    Sparkles,
    Building,
    HomeIcon,
    Package,
    Car,
    Hospital,
    ArrowUp,
    Target,
    Rocket,
    Handshake,
  };
  const IconComponent = IconMap[iconName];
  return IconComponent ? <IconComponent {...props} /> : null;
};

// ============================================
// DATA & SECTIONS
// ============================================

export const HeroSection = () => (
  <div className="relative min-h-screen h-full w-full overflow-hidden flex items-center">
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: `url("${Cover_Image}")`,
        backgroundColor: "#0A1D56",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
    <div className="absolute inset-0 bg-black/40 z-1" />

    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-3xl mt-[-80px] ml-4 md:ml-20 space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tighter text-white drop-shadow-md">
            Lifton
            <span className="block" style={{ color: BRAND }}>
              Elevators
            </span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl pt-2 font-medium text-white/90">
            Future-ready mobility powered by cutting-edge technology and uncompromising safety.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/about"
            className="group flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all duration-500 bg-white text-[#155dfc] hover:bg-[#155dfc] hover:text-white"
          >
            Learn More
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 transition-all bg-[#155dfc] text-white border-[#c7d8fd] hover:bg-white hover:text-[#155dfc] hover:border-[#155dfc]"
          >
            Get Free Consultation
          </Link>
        </div>
      </div>
    </div>
  </div>
);

// ✅ Updated Mission, Vision & Commitment Section with 3D Icons and Custom Colors
export const MissionVisionCommitment = () => {
  const data = [
    {
      title: "Our Vision",
      description:
        "To provide safe, reliable and technologically advanced elevator solutions that make vertical mobility smarter, smoother and more comfortable.",
      icon: Target,
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      // glowColor: "#2563eb",
      borderHighlight: "rgba(147, 197, 253, 0.6)",
      accentText: "#2563eb",
      cardAccentBg: "rgba(37, 99, 235, 0.04)",
    },
    {
      title: "Our Mission",
      description:
        "To deliver elevators that combine cutting-edge technology with elegant design, ensuring safety, durability, and 24/7 emergency support.",
      icon: Rocket,
      gradient: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
      // glowColor: "#059669",
      borderHighlight: "rgba(110, 231, 183, 0.6)",
      accentText: "#059669",
      cardAccentBg: "rgba(5, 150, 105, 0.04)",
    },
    {
      title: "Our Commitment",
      description:
        "To become a trusted and innovative elevator brand, recognized for engineering excellence, premium design, advanced technology and exceptional customer service.",
      icon: Handshake,
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
      // glowColor: "#7c3aed",
      borderHighlight: "rgba(196, 181, 253, 0.6)",
      accentText: "#7c3aed",
      cardAccentBg: "rgba(124, 58, 237, 0.04)",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  return (
    <section className="relative py-24 px-6 overflow-hidden bg-[#fafafa]">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-black mb-4">About Us</h2>
        <div className="w-20 h-1.5 mx-auto rounded-full" style={{ backgroundColor: BRAND }} />
      </motion.div>

      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-lg text-xs font-bold tracking-widest uppercase mb-4 shadow-sm"
              style={{ background: "white", color: BRAND, border: `1px solid ${BRAND}20` }}
            >
              Core Philosophy
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight" style={{ color: TEXT }}>
              Elevating Standards.
              <br />
              <span style={{ color: BRAND }}>Building Trust.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 max-w-sm text-lg border-l-2 pl-6 border-[#155dfc]/70"
          >
            Lifton Elevators delivers end-to-end, customized vertical mobility solutions for residential,
            commercial, and industrial spaces. We integrate advanced technology, safety, and quality
            engineering from initial design to dedicated after-sales care.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {data.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -12 }}
              className="relative group bg-white p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-500"
              style={{
                borderRadius: index % 2 === 0 ? "40px 10px 40px 10px" : "10px 40px 10px 40px",
                border: "1px solid #f0f0f0",
              }}
            >
              {/* 3D Icon Component */}
              <div className="mb-8">
                <ThreeDIconBadge
                  icon={item.icon}
                  gradient={item.gradient}
                  glowColor={item.glowColor}
                  borderHighlight={item.borderHighlight}
                />
              </div>

              <h3 className="text-2xl font-bold mb-5 tracking-tight" style={{ color: TEXT }}>
                {item.title}
              </h3>

              <p className="text-gray-500 leading-relaxed text-md mb-6">{item.description}</p>

              <span
                className="absolute bottom-8 right-10 text-6xl font-black opacity-[0.05] select-none"
                style={{ color: item.accentText }}
              >
                0{index + 1}
              </span>

              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: item.accentText }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export const WhyChooseUsSection = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const [openAccordions, setOpenAccordions] = useState({});

  const toggleAccordion = (idx) => {
    setOpenAccordions((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      className="relative overflow-hidden py-24"
      style={{ background: `linear-gradient(135deg, #fff 0%, ${BRAND_LIGHT} 50%, #f8faff 100%)`, color: TEXT }}
    >
      <motion.div
        className="absolute top-0 left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none opacity-20"
        style={{ background: BRAND, y: y1 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.2 }}
        transition={{ duration: 1.5 }}
      />

      <motion.div
        className="absolute bottom-0 right-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none opacity-20"
        style={{ background: BRAND_MID, y: y2 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.2 }}
        transition={{ duration: 1.5 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-black mb-4">Why Choose Us</h2>
          <div className="w-20 h-1.5 mx-auto rounded-full" style={{ backgroundColor: BRAND }} />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-start">
          {WhyChooseUsSectionData.map((f, i) => {
            const isOpen = Boolean(openAccordions[i]);

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                onClick={f.isAccordion ? () => toggleAccordion(i) : undefined}
                className={`group relative bg-white rounded-[40px] p-10 shadow-lg border transition-all duration-500 overflow-hidden hover:-translate-y-2 md:min-h-[310px] flex flex-col ${
                  f.isAccordion ? "cursor-pointer" : ""
                }`}
                style={{ borderColor: "#f1f5f9", "--current-icon-bg": f.bgColor }}
              >
                {f.image ? (
                  <div
                    className="w-full h-24 rounded-2xl flex items-center justify-center p-2 mb-5 transition-transform duration-300 group-hover:scale-105"
                    style={{ background: "var(--current-icon-bg)" }}
                  >
                    <img
                      onError={handleImageError}
                      loading="lazy"
                      src={f.image}
                      alt={f.title}
                      className="max-h-full w-auto object-contain"
                    />
                  </div>
                ) : (
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: "var(--current-icon-bg)" }}
                  >
                    {getIcon(f.iconName, { className: "w-8 h-8", style: { color: f.accentColor } })}
                  </div>
                )}

                <h3 className="text-xl font-bold mb-3">{f.title}</h3>

                {f.isAccordion ? (
                  <div className="flex-1 flex flex-col justify-between">
                    {f.showPreview ? (
                      <motion.div
                        layout="position"
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      >
                        <p
                          className={`text-gray-500 text-sm leading-relaxed ${
                            isOpen ? "" : "line-clamp-2"
                          }`}
                        >
                          {f.description}
                        </p>
                      </motion.div>
                    ) : (
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}

                    <div className="pt-3 mt-auto">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleAccordion(i);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#155dfc] hover:text-[#0f46c7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155dfc]/40 rounded cursor-pointer"
                      >
                        <span>{isOpen ? "Read Less" : "Read More"}</span>
                        <ChevronDown
                          className="w-4 h-4 transition-transform duration-300"
                          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                        />
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
                )}

                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const Services = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const statsData = [
    ["11+", "Years Experience"],
    ["1059", "Installations"],
    ["24/7", "Support"],
  ];

  return (
    <section
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden py-20"
      style={{ background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 50%, #dce8ff 100%)` }}
    >
      <motion.div
        className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[100px] opacity-20 pointer-events-none"
        style={{ background: BRAND_MID, y: y1 }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 pointer-events-none"
        style={{ background: BRAND_LIGHT, y: y2 }}
      />

      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${BRAND} 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-5xl mx-auto text-center flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full mb-8 border shadow-sm bg-white"
            style={{ borderColor: BRAND_MID }}
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles size={20} style={{ color: BRAND }} />
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: BRAND }}>
              Next-Generation Elevator Solutions
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-7xl font-black mb-8 leading-[1.05] tracking-tight"
            style={{ color: TEXT }}
          >
            Smooth Operation Starts with{" "}
            <span
              style={{
                background: `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Expert Service
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed text-gray-600"
          >
            Experience the future of vertical transportation with cutting-edge safety, unmatched
            performance, and sustainable design that adapts to your every need.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <MotionLink
              to="/services"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-3 px-10 py-4 rounded-full font-bold text-lg transition-all no-underline focus:outline-none focus:ring-4 focus:ring-[#155dfc]/30"
              style={{ background: BRAND, color: "#fff", boxShadow: `0 12px 36px ${BRAND}33` }}
            >
              Explore Services
              <ArrowRight size={20} />
            </MotionLink>

            <MotionLink
              to="/portfolio"
              whileHover={{ scale: 1.05, background: BRAND_LIGHT }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white rounded-full font-bold text-lg border-2 transition-all no-underline focus:outline-none focus:ring-4 focus:ring-[#155dfc]/30"
              style={{ color: BRAND, borderColor: BRAND_MID }}
            >
              View Portfolio
            </MotionLink>
          </motion.div>

          <AnimatedStats data={statsData} />
        </motion.div>
      </div>
    </section>
  );
};

// ============================================
// MAIN COMPONENT
// ============================================
const Home = () => (
  <>
    <HeroSection />
    <MissionVisionCommitment />
    <WhyChooseUsSection />
    <Services />
  </>
);

export default Home;