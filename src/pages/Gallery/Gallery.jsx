import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Filter, Building2, Home, Factory, Landmark } from 'lucide-react'

const galleryImages = [
  {
    id: 1,
    category: 'commercial',
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000',
  },
  {
    id: 2,
    category: 'residential',
    src: 'https://images.unsplash.com/photo-1545324418-cc1a9a6fded0?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1545324418-cc1a9a6fded0?w=1000',
  },
  {
    id: 3,
    category: 'industrial',
    src: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000',
  },
  {
    id: 4,
    category: 'commercial',
    src: 'https://images.unsplash.com/photo-1565538420182-3c36f8c8a78e?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1565538420182-3c36f8c8a78e?w=1000',
  },
  {
    id: 5,
    category: 'residential',
    src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1000',
  },
  {
    id: 6,
    category: 'hospitality',
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000',
  },
  {
    id: 7,
    category: 'industrial',
    src: 'https://images.unsplash.com/photo-1553531088-df340cf313d8?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1553531088-df340cf313d8?w=1000',
  },
  {
    id: 8,
    category: 'commercial',
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000',
  },
  {
    id: 9,
    category: 'hospitality',
    src: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=1000',
  },
  {
    id: 10,
    category: 'residential',
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000',
  },
  {
    id: 11,
    category: 'commercial',
    src: 'https://images.unsplash.com/photo-1460518451285-a30da8abb72b?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1460518451285-a30da8abb72b?w=1000',
  },
  {
    id: 12,
    category: 'industrial',
    src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=500&fit=crop',
    fullSrc: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1000',
  },
]

const categories = [
  { id: 'all', label: 'All Images', icon: Filter },
  { id: 'commercial', label: 'Commercial', icon: Building2 },
  { id: 'residential', label: 'Residential', icon: Home },
  { id: 'industrial', label: 'Industrial', icon: Factory },
  { id: 'hospitality', label: 'Hospitality', icon: Landmark },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(null)
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeCategory)

  const handleImageClick = (index) => {
    const actualIndex = galleryImages.findIndex(img => img.id === filteredImages[index].id)
    setSelectedImage(filteredImages[index])
    setCurrentIndex(actualIndex)
  }

  const handlePrevious = () => {
    const newIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1
    setSelectedImage(galleryImages[newIndex])
    setCurrentIndex(newIndex)
  }

  const handleNext = () => {
    const newIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1
    setSelectedImage(galleryImages[newIndex])
    setCurrentIndex(newIndex)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="py-12 lg:py-16 px-6 lg:px-10 xl:px-20">
        <div className="max-w-[1920px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Gallery
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              Explore our collection of completed elevator installations and projects from across India. 
              Each image showcases our commitment to quality and excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20 py-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-medium whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? 'bg-[#0040c1] text-white shadow-lg shadow-blue-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-16 lg:pb-24 px-6 lg:px-10 xl:px-20">
        <div className="max-w-[1920px] mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer h-64 sm:h-72 bg-gray-200"
                  onClick={() => handleImageClick(index)}
                >
                  <img
                    src={image.src}
                    alt={`Gallery ${image.id}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <button className="px-6 py-2 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-colors">
                      View
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-4xl max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-md"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image */}
              <div className="relative flex-1 flex items-center justify-center overflow-hidden rounded-lg">
                <img
                  src={selectedImage.fullSrc}
                  alt="Gallery"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6 text-white">
                <button
                  onClick={handlePrevious}
                  className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-full transition-all backdrop-blur-md"
                >
                  ← Previous
                </button>
                
                <span className="text-sm font-medium">
                  {currentIndex + 1} / {galleryImages.length}
                </span>

                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-full transition-all backdrop-blur-md"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
