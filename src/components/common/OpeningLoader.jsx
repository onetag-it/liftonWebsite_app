import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
// Fixed the import path to match your folder structure
import ShinyText from '../ui/ShinyText'; 

const OpeningLoader = ({ setLoading }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); 
    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <motion.div
      initial={{ x: 0 }}
      exit={{ x: "100%" }} 
      transition={{ 
        duration: 0.8, 
        ease: [0.76, 0, 0.24, 1] 
      }}
      className="fixed inset-0 z-[9999] w-screen h-screen flex items-center justify-center overflow-hidden bg-[#2245e3]"
    >
      {/* SOLID GRID PATTERN */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), 
                            linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)`, 
          backgroundSize: '100px 100px',
          backgroundPosition: 'bottom left'
        }}
      ></div>

      <div className="relative z-10 flex items-center gap-4">
        {/* Logo Icon */}
        <div className="flex flex-col gap-[2px]">
          <div className="flex gap-[2px]">
            <div className="w-5 h-5 bg-white rounded-tr-full"></div>
            <div className="w-5 h-5 bg-transparent"></div>
          </div>
          <div className="flex gap-[2px]">
            <div className="w-5 h-5 bg-white rounded-bl-full"></div>
            <div className="w-5 h-5 bg-white rounded-tr-full"></div>
          </div>
        </div>

        {/* Shiny Text */}
        <h1 className="text-5xl font-bold tracking-tight font-sans lowercase flex items-center">
          <ShinyText 
            text="lifton" 
            speed={1.5} 
            color="#ffffff" 
            shineColor="#a1b5ff" 
          />
          <ShinyText 
            text="elevator" 
            speed={1.5} 
            color="#ffffff" 
            shineColor="#a1b5ff" 
            className="font-normal"
            delay={0.2} 
          />
        </h1>
      </div>
    </motion.div>
  );
};

export default OpeningLoader;