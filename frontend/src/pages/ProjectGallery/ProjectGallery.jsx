import { handleImageError } from "../../config/images";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Maximize2, X } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import the external data
import { projects, categories } from '../../components/Data/ProjectGalleryData'

const ProjectGallery = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImg, setSelectedImg] = useState(null);

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.cat === filter);

  return (
    <div className="min-h-screen bg-[#F9F9FF] pt-24 md:pt-32 pb-16 md:pb-24 font-sans overflow-x-hidden">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 md:mb-16">
          <div className="text-center md:text-left w-full md:w-auto">
            <Link to="/about" className="inline-flex items-center gap-2 text-blue-600 font-bold mb-4 hover:gap-4 transition-all group">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
              <span className="text-sm md:text-base">Back to About</span>
            </Link>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#0A1D56] tracking-tight">Our Portfolio</h1>
            <p className="text-slate-500 mt-3 text-base md:text-lg max-w-md">
              Detailed gallery of our global vertical mobility installations.
            </p>
          </div>

         {/* Filter Pills */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === cat
                    ? 'bg-[#0A1D56] text-white shadow-lg'
                    : 'bg-white text-slate-500 hover:bg-slate-100'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
        </div>

        {/* Gallery Grid - Fixed: Jiggling issue solved with layout="position" */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[600px]"
        >
          <AnimatePresence mode='popLayout' initial={false}>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout="position" 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  type: "spring",
                  stiffness: 260,
                  damping: 25,
                  mass: 1
                }}
                className="group relative h-[350px] md:h-[400px] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden bg-slate-200 cursor-pointer shadow-md hover:shadow-2xl transition-all"
                onClick={() => setSelectedImg(project)}
              >
                <img
                  onError={handleImageError}
                  loading="lazy"
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Card Overlay - Responsive opacity */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D56]/90 via-[#0A1D56]/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-10">
                  <div className="flex justify-between items-end">
                    <div className="transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-widest block mb-1">
                        {project.cat}
                      </span>
                      <h3 className="text-white text-xl md:text-2xl font-bold leading-tight">
                        {project.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white shrink-0 ml-4 border border-white/30">
                      <Maximize2 size={18} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Overlay - Fully Fullscreen & Responsive */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImg(null)}
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:rotate-90 transition-transform p-2 z-[110]"
              onClick={() => setSelectedImg(null)}
            >
              <X size={32} md:size={40} />
            </button>
            
            {/* Image Container */}
            <div className="relative w-full max-w-5xl h-full flex flex-col items-center justify-center">
                <motion.img
                  onError={handleImageError}
                  loading="eager"
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  src={selectedImg.img}
                  className="max-w-full max-h-[70vh] md:max-h-[85vh] rounded-xl md:rounded-2xl object-contain shadow-2xl"
                />
                
                {/* Details Container */}
                <div className="mt-6 text-white text-center md:text-left w-full max-w-md md:max-w-none">
                  <p className="text-blue-400 font-black uppercase tracking-widest text-xs md:text-sm mb-1">
                    {selectedImg.cat}
                  </p>
                  <h2 className="text-2xl md:text-4xl font-bold leading-tight">{selectedImg.title}</h2>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectGallery;