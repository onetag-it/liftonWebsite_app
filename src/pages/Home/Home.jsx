import React, { useState, useEffect } from "react";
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
  ArrowUp,
  Target,
  Rocket,
  Handshake,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import HomeImage from "../../assets/images/home_image.jpeg";
import WhyChooseUsSectionData from "../../components/Data/WhyChooseUsSection";

export const ScrollVelocityContainer = ({ children, className = "" }) => {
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
  className = "",
}) => {
  return (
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
      {children} {/* Duplicate for seamless loop */}
    </motion.div>
  );
};

const AnimatedStats = ({ data }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={{
        visible: {
          transition: { staggerChildren: 0.2 },
        },
      }}
      className="my-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
    >
      {data.map(([val, label]) => (
        <motion.div
          key={label}
          variants={itemVariants}
          className="text-center group"
        >
          <div
            className="text-3xl lg:text-5xl font-extrabold transition-transform duration-300 group-hover:scale-110"
            style={{ color: BRAND }}
          >
            {/* Call the counter hook here */}
            {label !== "Support" ? <Counter value={val} /> : val}
          </div>
          <div className="text-xs lg:text-sm uppercase tracking-widest font-bold text-gray-400 group-hover:text-gray-600 transition-colors">
            {label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

const getIcon = (iconName, props) => {
  const IconMap = { Shield, Leaf, Award, Users, Palette, TrendingUp };
  const IconComponent = IconMap[iconName];
  return IconComponent ? <IconComponent {...props} /> : null;
};

const BRAND = "#155dfc";
const BRAND_DARK = "#0f46c7";
const BRAND_LIGHT = "#e8effe";
const BRAND_MID = "#c7d8fd";
const TEXT = "#121212";

const productCategories = [
  { name: "Passenger Lift", icon: <Building className="w-8 h-8" /> },
  { name: "Hospital Lift", icon: <Hospital className="w-8 h-8" /> },
  { name: "Panoramic Lift", icon: <Building className="w-8 h-8" /> },
  { name: "Car Lift", icon: <Car className="w-8 h-8" /> },
  { name: "MRL & Home Lift", icon: <HomeIcon className="w-8 h-8" /> },
  { name: "Goods Lift", icon: <Package className="w-8 h-8" /> },
  { name: "Escalator", icon: <ArrowUp className="w-8 h-8" /> },
];

const ProductCard = ({ product }) => {
  return (
    <div
      className="mx-4 inline-flex items-center gap-3 px-8 py-6 rounded-2xl border bg-white shadow-sm transition-all duration-300 cursor-pointer hover:shadow-xl"
      style={{ borderColor: BRAND_MID }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
        e.currentTarget.style.borderColor = BRAND;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.borderColor = BRAND_MID;
      }}
    >
      <div
        className="flex items-center justify-center w-14 h-14 rounded-xl transition-all duration-300"
        style={{ background: BRAND_LIGHT, color: BRAND }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = BRAND;
          e.currentTarget.style.color = "#fff";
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
        onMouseEnter={(e) => (e.currentTarget.style.color = BRAND)}
        onMouseLeave={(e) => (e.currentTarget.style.color = TEXT)}
      >
        {product.name}
      </span>
    </div>
  );
};

const Counter = ({ value }) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  return (
    <motion.span
      whileInView={{ opacity: 1, transition: { duration: 0.1 } }}
      onViewportEnter={() => {
        let start = 0;
        const end = numericValue;
        if (end === 0) return;
        const duration = 1.5;
        const totalFrames = duration * 60;
        const increment = end / totalFrames;

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 1000 / 60);
      }}
    >
      {count}
      {suffix}
    </motion.span>
  );
};

export const HeroSection = () => (
  <div
    className="relative min-h-[86vh] mt-6 overflow-hidden"
    style={{
      background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 55%, #dce8ff 100%)`,
      color: TEXT,
    }}
  >
    <div
      className="absolute top-6 right-20 w-96 h-96 rounded-full blur-3xl pointer-events-none"
      style={{ background: `${BRAND}18` }}
    />
    <div
      className="absolute bottom-20 left-20 w-72 h-72 rounded-full blur-3xl pointer-events-none"
      style={{ background: `${BRAND_MID}55` }}
    />

    <div className="container mx-auto px-6 py-10 lg:py-16 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 pb-20 items-center">
        <div className="space-y-8">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 border"
            style={{ background: BRAND_LIGHT, borderColor: BRAND_MID }}
          >
            <Award className="w-4 h-4" style={{ color: BRAND }} />
            <span
              className="text-sm font-semibold select-none"
              style={{ color: BRAND }}
            >
              QUALITY THAT EVERYONE RELIES UPON
            </span>
          </div>

          <div className="space-y-3 select-none">
            <h1
              className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
              style={{ color: TEXT }}
            >
              Lifton
              <span className="block" style={{ color: BRAND }}>
                Elevators
              </span>
            </h1>
            <p
              className="text-xl lg:text-2xl font-medium"
              style={{ color: "#121212" }}
            >
              Safe, Reliable & Future-Ready Elevator Solutions
            </p>
          </div>

          <p
            className="text-lg leading-relaxed max-w-xl"
            style={{ color: "#121212" }}
          >
            Lifton Elevators leverages cutting-edge technology and precision
            engineering to deliver world-class vertical mobility solutions.
            Specializing in residential, commercial, and customized lifts, the
            brand prioritizes safety and design excellence.
          </p>

          {/* <div className="grid sm:grid-cols-2 gap-4">
            {heroFeatures.map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: BRAND }}
                >
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-semibold" style={{ color: TEXT }}>
                    {f.title}
                  </h3>
                  <p className="text-sm" style={{ color: "#6b7280" }}>
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div> */}

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              className="group flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all duration-500"
              style={{
                background: "#fff",
                color: BRAND,
                boxShadow: `0 8px 28px ${BRAND}40`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = BRAND;
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#fff";
                e.currentTarget.style.color = BRAND;
              }}
            >
              Explore Products
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              className="flex items-center gap-2 px-8 py-4  rounded-full font-semibold border-2 transition-all"
              style={{
                background: BRAND,
                color: "#fff",
                borderColor: BRAND_MID,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = BRAND;
                e.currentTarget.style.color = BRAND;
                e.currentTarget.style.background = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "transparent";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.background = BRAND;
              }}
            >
              Get Free Consultation
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-square max-w-lg mx-auto">
            <div
              className="absolute inset-0 rounded-[30px] shadow-2xl overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${BRAND}, #1e3a8a)`,
              }}
            >
              {/* Hero Image */}
              <img
                src={HomeImage}
                alt="Modern Elevator Building"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Center Content (Optional - remove if you just want the image) */}
              {/* <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center p-8">
          <div
            className="w-32 h-32 mx-auto mb-4 rounded-2xl flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)" }}
          >
            <TrendingUp className="w-16 h-16 text-white" />
          </div>
          <p className="text-white font-semibold text-lg">
            Hero Image Space
          </p>
          <p
            className="text-sm mt-2"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Modern Elevator / Building Image
          </p>
        </div>
      </div> */}
            </div>

            {/* Bottom Left Card - Years of Excellence */}
            <div className="absolute -bottom-6 -left-6 bg-white  border border-gray-300 rounded-[30px] shadow-xl p-6 max-w-xs">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ background: BRAND_LIGHT }}
                >
                  <Award className="w-7 h-7" style={{ color: BRAND }} />
                </div>
                <div>
                  <p className="text-3xl font-bold" style={{ color: TEXT }}>
                    15+
                  </p>
                  <p className="text-sm text-gray-500">Years of Excellence</p>
                </div>
              </div>
            </div>

            {/* Top Right Card - ISO Certified */}
            <div className="absolute -top-8 -right-6 bg-white border border-gray-300 rounded-[30px] shadow-xl p-6">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: "#dcfce7" }}
                >
                  <Shield className="w-6 h-6" style={{ color: "#16a34a" }} />
                </div>
                <div>
                  <p className="font-bold" style={{ color: TEXT }}>
                    ISO Certified
                  </p>
                  <p className="text-xs text-gray-500">Quality Assured</p>
                </div>
              </div>
            </div>

            {/* Decorative Blur Effects */}
            <div
              className="absolute top-1/2 -right-12 w-24 h-24 rounded-full blur-xl"
              style={{ background: `${BRAND}33` }}
            />
            <div
              className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full blur-xl"
              style={{ background: `${BRAND_MID}55` }}
            />
          </div>
        </div>
      </div>
      <div className="my-40">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-black mb-4">Our Products</h2>
          <div
            className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"
            style={{ backgroundColor: BRAND }}
          />
        </motion.div>

        <div className="relative m-auto left-0">
          <ScrollVelocityContainer className="text-base font-semibold tracking-wide">
            <ScrollVelocityRow baseVelocity={15} direction={1} className="py-4">
              {productCategories.map((product, index) => (
                <ProductCard key={`row1-${index}`} product={product} />
              ))}
            </ScrollVelocityRow>

            <ScrollVelocityRow
              baseVelocity={12}
              direction={-1}
              className="py-4"
            >
              {[...productCategories].reverse().map((product, index) => (
                <ProductCard key={`row2-${index}`} product={product} />
              ))}
            </ScrollVelocityRow>
          </ScrollVelocityContainer>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-transparent  rounded-[30px] z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-transparent  rounded-[30px] z-10" />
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

export const MissionVisionCommitment = () => {
  // Use your BRAND variables or the hex codes from your theme
  const BRAND = "#155dfc";
  const TEXT = "#121212";

  const data = [
    {
      title: "Our Vision",
      description:
        "To redefine vertical mobility with safe, reliable, and future-ready elevator solutions that enhance the lifestyle and efficiency of our customers.",
      icon: <Target className="w-8 h-8" />,
      accent: "#155dfc",
      bg: "rgba(21, 93, 252, 0.05)",
    },
    {
      title: "Our Mission",
      description:
        "To deliver elevators that combine cutting-edge technology with elegant design, ensuring safety, durability, and 24/7 emergency support.",
      icon: <Rocket className="w-8 h-8" />,
      accent: "#16a34a",
      bg: "rgba(22, 163, 74, 0.05)",
    },
    {
      title: "Our Commitment",
      description:
        "At LIFTON ELEVATORS,Customer satisfaction is our priority. From consultation to after-sales, we ensure a smooth, reliable experience for the future of mobility.",
      icon: <Handshake className="w-8 h-8" />,
      accent: "#8b5cf6",
      bg: "rgba(139, 92, 246, 0.05)",
    },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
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
        <div
          className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"
          style={{ backgroundColor: BRAND }}
        />
      </motion.div>

      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-lg text-xs font-bold tracking-widest uppercase mb-4 shadow-sm"
              style={{
                background: "white",
                color: BRAND,
                border: `1px solid ${BRAND}20`,
              }}
            >
              Core Philosophy
            </span>
            <h2
              className="text-4xl md:text-6xl font-extrabold tracking-tight"
              style={{ color: TEXT }}
            >
              Excellence in <br />
              <span style={{ color: BRAND }}>Vertical Mobility</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 max-w-sm text-lg border-l-2 pl-6 border-[#155dfc]/70"
          >
            We don't just build elevators; we create seamless connections
            between floors and people.
          </motion.p>
        </div>

        {/* Cards Grid */}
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
                borderRadius:
                  index % 2 === 0
                    ? "40px 10px 40px 10px"
                    : "10px 40px 10px 40px",
                border: "1px solid #f0f0f0",
              }}
            >
              {/* Floating Icon Box */}
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500"
                style={{ background: item.bg, color: item.accent }}
              >
                {item.icon}
              </div>

              <h3
                className="text-2xl font-bold mb-5 tracking-tight"
                style={{ color: TEXT }}
              >
                {item.title}
              </h3>

              <p className="text-gray-500 leading-relaxed text-md mb-6">
                {item.description}
              </p>

              {/* Decorative Number/Index */}
              <span
                className="absolute bottom-8 right-10 text-6xl font-black opacity-[0.03] select-none"
                style={{ color: item.accent }}
              >
                0{index + 1}
              </span>

              {/* Bottom Line Accent */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: item.accent }}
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

  // Parallax offsets: y1 moves up, y2 moves down
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section
      className="relative overflow-hidden py-24"
      style={{
        background: `linear-gradient(135deg, #fff 0%, ${BRAND_LIGHT} 50%, #f8faff 100%)`,
        color: TEXT,
      }}
    >
      {/* Top-Left Parallax Blob */}
      <motion.div
        className="absolute top-0 left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none opacity-20"
        style={{ background: BRAND, y: y1 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.2 }}
        transition={{ duration: 1.5 }}
      />

      {/* Bottom-Right Parallax Blob (Added this back in) */}
      <motion.div
        className="absolute bottom-0 right-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none opacity-20"
        style={{ background: BRAND_MID, y: y2 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.2 }}
        transition={{ duration: 1.5 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Added a Header Animation */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-black mb-4">Why Choose Us</h2>
          <div
            className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"
            style={{ backgroundColor: BRAND }}
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {WhyChooseUsSectionData.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }} // Staggered entrance
              className="group relative bg-white rounded-[40px] p-10 shadow-lg border transition-all duration-500 cursor-pointer overflow-hidden"
              style={{
                borderColor: "#f1f5f9",
                "--current-icon-bg": f.bgColor,
              }}
              whileHover={{ y: -10 }} // Built-in hover animation
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-300 group-hover:scale-110"
                style={{ background: "var(--current-icon-bg)" }}
              >
                {getIcon(f.iconName, {
                  className: "w-8 h-8",
                  style: { color: f.accentColor },
                })}
              </div>
              <h3 className="text-xl font-bold mb-4">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {f.description}
              </p>

              {/* Subtle hover overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Services = () => {
  // Use scroll hook to track scroll position
  const { scrollYProgress } = useScroll();

  // Create parallax transforms: blobs move in opposite vertical directions
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const scrollToSection = (index) => {
    window.scrollTo({ top: index * window.innerHeight, behavior: "smooth" });
  };

  // Variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay between each item
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const statsData = [
    ["15+", "Years Experience"],
    ["5000+", "Installations"],
    ["24/7", "Support"],
  ];

  return (
    <section
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 50%, #dce8ff 100%)`,
      }}
    >
      {/* Parallax Blobs */}
      <motion.div
        className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[100px] opacity-20 pointer-events-none"
        style={{ background: BRAND_MID, y: y1 }} // Parallax 'y1' applied
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 pointer-events-none"
        style={{ background: BRAND_LIGHT, y: y2 }} // Parallax 'y2' applied
      />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${BRAND} 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10 py-20">
        <motion.div
          className="max-w-5xl mx-auto text-center flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full mb-8 border shadow-sm"
            style={{ background: "white", borderColor: BRAND_MID }}
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles size={20} style={{ color: BRAND }} />
            <span
              className="text-xs font-black uppercase tracking-widest"
              style={{ color: BRAND }}
            >
              Next-Generation Elevator Solutions
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.05] tracking-tight"
            style={{ color: TEXT }}
          >
            Elevating Your World with{" "}
            <span
              style={{
                background: `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Intelligent Innovation
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed text-gray-600"
          >
            Experience the future of vertical transportation with cutting-edge
            safety, unmatched performance, and sustainable design that adapts to
            your every need.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.button
              onClick={() => scrollToSection(1)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-3 px-10 py-4 rounded-full font-bold text-lg transition-all"
              style={{
                background: BRAND,
                color: "#fff",
                boxShadow: `0 12px 36px ${BRAND}33`,
              }}
            >
              Explore Services <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, background: BRAND_LIGHT }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white rounded-full font-bold text-lg border-2 transition-all"
              style={{ color: BRAND, borderColor: BRAND_MID }}
            >
              View Portfolio
            </motion.button>
          </motion.div>

          {/* Staggered Stats with CountUp */}
          <AnimatedStats data={statsData} />
        </motion.div>
      </div>
    </section>
  );
};

const Home = () => (
  <>
    <HeroSection />
    <MissionVisionCommitment />
    <WhyChooseUsSection />
    <Services />
  </>
);
export default Home;
