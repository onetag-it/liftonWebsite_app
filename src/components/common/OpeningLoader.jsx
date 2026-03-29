import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
// Fixed the import path to match your folder structure
import ShinyText from '../ui/ShinyText'; 
import { motion } from 'motion/react';
import ShinyText from '../ui/ShinyText'; 
import { cn } from '../../utils/helpers'; 
import GridPattern from '../ui/GridPattern'; 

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
      transition={{ duration:8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9999] w-screen h-screen flex items-center justify-center overflow-hidden bg-[#2245e3]"
    >
      {/* GRID: Forced white color */}
      <GridPattern
        width={60}
        height={60}
        strokeDasharray={"4 2"}
        className={cn(
          "stroke-white text-white opacity-100", // Increased opacity to ensure visibility
          "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]"
        )}
      />

      <div className="relative z-10 flex items-center gap-4">
        {/* LOGO ICON - ALL BOXES SET TO SOLID WHITE */}
        <div className="flex flex-col gap-[3px]">
          <div className="flex gap-[3px]">
            {/* Top Left */}
            <div className="w-5 h-5 bg-white rounded-tr-full"></div>
            {/* Top Right (Empty space) */}
            <div className="w-5 h-5 bg-transparent border border-white/20 rounded-sm"></div>
          </div>
          <div className="flex gap-[3px]">
            {/* Bottom Left */}
            <div className="w-5 h-5 bg-white rounded-bl-full"></div>
            {/* Bottom Right */}
            <div className="w-5 h-5 bg-white rounded-tr-full"></div>
          </div>
        </div>

        {/* SHINY TEXT */}
        <h1 className="text-5xl font-bold tracking-tight font-sans lowercase flex items-center">
          <ShinyText 
            text="lifton" 
            speed={1.5} 
            color="#ffffff" 
            shineColor="#cbd5ff" 
          />
          <ShinyText 
            text="elevator" 
            speed={1.5} 
            color="#ffffff" 
            shineColor="#cbd5ff" 
            className="font-normal" 
            delay={0.2} 
          />
        </h1>
      </div>
    </motion.div>
  );
};

export default OpeningLoader;