import { handleImageError, imageUrl, brandFallback } from "../../config/images";
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import productsData from '../../components/Data/productsData';
import { motion, AnimatePresence } from 'framer-motion';
const Logo = imageUrl("logos/Logo.svg");
import { 
  X, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  Layers, 
  Building2, 
  Gauge, 
  Weight, 
  Sparkles 
} from 'lucide-react';

// ============================================
// 3D ICON COMPONENT
// ============================================
const ThreeDIconBadge = ({
  icon: Icon = Building2,
  gradient = 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
  glowColor = '#2563eb',
  borderHighlight = 'rgba(147, 197, 253, 0.6)',
  size = 'md'
}) => {
  const sizeMap = {
    sm: { container: 'w-10 h-10', icon: 'w-5 h-5', radius: 'rounded-xl', translateZ: '12px' },
    md: { container: 'w-13 h-13 p-3', icon: 'w-6 h-6', radius: 'rounded-2xl', translateZ: '16px' },
    lg: { container: 'w-16 h-16', icon: 'w-8 h-8', radius: 'rounded-2xl', translateZ: '20px' }
  };

  const current = sizeMap[size] || sizeMap.md;

  return (
    <div className="relative group/icon perspective-1000 inline-block">
      <div
        className={`absolute inset-0 ${current.radius} blur-lg opacity-35 transition-opacity duration-500 group-hover/icon:opacity-75`}
        style={{ backgroundColor: glowColor }}
      />
      <motion.div
        whileHover={{
          rotateX: 12,
          rotateY: -12,
          y: -3,
          boxShadow: `0 18px 28px -8px ${glowColor}50, inset 0 2px 2px rgba(255, 255, 255, 0.6)`
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`relative ${current.container} ${current.radius} flex items-center justify-center transition-all duration-300`}
        style={{
          background: gradient,
          border: `1.5px solid ${borderHighlight}`,
          boxShadow: `0 10px 20px -5px ${glowColor}35, inset 0 1px 1px rgba(255,255,255,0.7), inset 0 -3px 6px rgba(0,0,0,0.25)`,
          transformStyle: 'preserve-3d'
        }}
      >
        <div className={`absolute top-0 left-0 right-0 h-1/2 ${current.radius} bg-gradient-to-b from-white/30 to-transparent pointer-events-none`} />
        <div
          className="relative z-10 drop-shadow-[0_4px_4px_rgba(0,0,0,0.35)]"
          style={{ transform: `translateZ(${current.translateZ})` }}
        >
          {Icon && <Icon className={`${current.icon} text-white stroke-[2.2]`} />}
        </div>
      </motion.div>
    </div>
  );
};

// ============================================
// PRODUCT CARD
// ============================================
const ProductCard = ({ product, index, onOpenSpecs, initialSubCategory }) => {
  const subCategories = product.subCategories || [];
  const [activeSubCatIndex, setActiveSubCatIndex] = useState(() =>
    subCategories.findIndex((subCategory) =>
      subCategory.name.toLowerCase() === initialSubCategory?.toLowerCase()
    )
  );
  const hasSubCategories = subCategories.length > 0;
  
  // If activeSubCatIndex === -1, use parent product info; otherwise use the selected subcategory
  const isOverview = activeSubCatIndex === -1;
  const currentSubCat = (!isOverview && hasSubCategories) ? subCategories[activeSubCatIndex] : null;

  // Active images: Subcategory images if selected, else parent product images/img
  const imageList = (!isOverview && currentSubCat?.images && currentSubCat.images.length > 0)
    ? currentSubCat.images
    : (Array.isArray(product.images) && product.images.length > 0)
      ? product.images
      : [product.img].filter(Boolean);

  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Reset active image index whenever the subcategory tab switches
  useEffect(() => {
    setActiveImgIndex(0);
  }, [activeSubCatIndex]);

  // Active Specifications & Content
  const currentCapacity = currentSubCat ? currentSubCat.cap : product.cap;
  const currentSpeed = currentSubCat ? currentSubCat.spd : product.spd;
  const currentFeatures = currentSubCat ? currentSubCat.feats : (product.feats || []);
  const currentDesc = currentSubCat ? currentSubCat.desc : product.desc;
  const currentTitleTag = currentSubCat ? currentSubCat.name : product.name;

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev + 1) % imageList.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
  };

  return (
    <motion.div
      id={product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}
      data-index={index}
      className={`product-row grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/70 backdrop-blur-md border border-gray-200/80 p-6 md:p-8 rounded-[36px] shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.06)] transition-all duration-500 ${
        index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* 1. MULTI-IMAGE GALLERY */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="relative rounded-3xl overflow-hidden bg-[#e8e6df] group shadow-inner min-h-[380px] lg:h-[430px]">
          <AnimatePresence mode="wait">
            <motion.img
              onError={handleImageError}
              loading={index === 0 ? "eager" : "lazy"}
              key={`${activeSubCatIndex}-${activeImgIndex}`}
              src={imageList[activeImgIndex]}
              alt={`${product.name} preview ${activeImgIndex + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.3 }}
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

          {/* Top Tag & Number */}
          <span className="absolute top-4 left-4 text-[10px] font-bold tracking-widest uppercase text-white px-3.5 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/20">
            {product.tag}
          </span>
          <span className="absolute top-3 right-5 font-sans text-5xl font-black text-white/30 select-none">
            {product.n}
          </span>

          {/* Navigation Arrows */}
          {imageList.length > 1 && (
            <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={prevImage}
                className="pointer-events-auto p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-all hover:scale-110"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={nextImage}
                className="pointer-events-auto p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-all hover:scale-110"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}

          {/* Bottom Card Title Info */}
          <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-sm">
                {product.name}
              </h3>
              <p className="text-xs text-white/80 font-medium uppercase tracking-wider mt-0.5">
                {currentSubCat ? currentSubCat.name : product.cat}
              </p>
            </div>

            {imageList.length > 1 && (
              <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-white/90 text-[10px] font-bold border border-white/10">
                {activeImgIndex + 1} / {imageList.length}
              </span>
            )}
          </div>
        </div>

        {/* Thumbnail Selector Strip */}
        {imageList.length > 1 && (
          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
            {imageList.map((imgSrc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImgIndex(idx)}
                className={`relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
                  activeImgIndex === idx
                    ? 'border-[#155dfc] scale-105 shadow-md'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  onError={handleImageError}
                  loading="lazy"
                  src={imgSrc}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. PRODUCT DETAILS & SUBCATEGORIES */}
      <div className="lg:col-span-7 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <ThreeDIconBadge
              icon={Building2}
              gradient={`linear-gradient(135deg, ${product.ac || '#2563eb'} 0%, #0f46c7 100%)`}
              glowColor={product.ac || '#2563eb'}
              borderHighlight="rgba(199, 216, 253, 0.6)"
              size="sm"
            />
            <div>
              <p className="text-[11px] font-bold tracking-[.15em] uppercase" style={{ color: product.ac || '#155dfc' }}>
                {product.tag} &bull; {product.cat}
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0d0d0d] tracking-tight">
                {product.name}
              </h2>
            </div>
          </div>

          {/* Subcategories Switcher Tabs */}
          {hasSubCategories && (
            <div className="mb-5 bg-blue-50/40 p-3 rounded-2xl border border-blue-100/60">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-gray-600">
                <Layers size={14} className="text-[#155dfc]" />
                <span>Select View / Sub-Category:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {/* 1. Overview Tab (Shows main Home Elevator description first) */}
                <button
                  type="button"
                  onClick={() => setActiveSubCatIndex(-1)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                    isOverview
                      ? 'bg-[#155dfc] text-white border-[#155dfc] shadow-sm shadow-blue-500/20'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50/50'
                  }`}
                >
                  Overview ({product.name})
                </button>

                {/* 2. Sub-Category Tabs */}
                {subCategories.map((sub, sIdx) => {
                  const isSelected = activeSubCatIndex === sIdx;
                  return (
                    <button
                      key={sub.name || sIdx}
                      type="button"
                      onClick={() => setActiveSubCatIndex(sIdx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                        isSelected
                          ? 'bg-[#155dfc] text-white border-[#155dfc] shadow-sm shadow-blue-500/20'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50/50'
                      }`}
                    >
                      {sub.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Active Subtitle if viewing subcategory */}
          {currentSubCat && (
            <div className="mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#155dfc] bg-blue-50 px-2.5 py-1 rounded-md">
                Sub-Category: {currentSubCat.name}
              </span>
            </div>
          )}

          {/* Description (Shows Home Elevator description first, or Sub-Category once clicked) */}
          <p className="text-sm text-gray-600 leading-relaxed mb-6 font-normal whitespace-pre-line">
            {currentDesc}
          </p>

          {/* Quick Specs Bar */}
          <div className="grid grid-cols-2 gap-4 py-3.5 px-5 bg-gray-50/80 rounded-2xl border border-gray-100 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-50 text-[#155dfc]">
                <Weight size={18} />
              </div>
              <div>
                <p className="text-[10px] tracking-widest uppercase font-semibold text-gray-500">Capacity</p>
                <p className="text-sm font-bold text-gray-900">{currentCapacity}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-50 text-[#155dfc]">
                <Gauge size={18} />
              </div>
              <div>
                <p className="text-[10px] tracking-widest uppercase font-semibold text-gray-500">Speed</p>
                <p className="text-sm font-bold text-gray-900">{currentSpeed}</p>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="mb-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2.5">
              {currentSubCat ? `${currentSubCat.name} Features` : 'Key Features & Engineering Highlights'}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentFeatures.map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-xs text-gray-700 bg-white/80 p-2.5 rounded-xl border border-gray-100 shadow-2xs">
                  <CheckCircle2 size={15} className="text-[#155dfc] shrink-0" />
                  <span className="font-medium">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* View Specs Trigger */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={() => onOpenSpecs({ 
              ...product, 
              activeSubCat: currentSubCat, 
              activeSubIndex: activeSubCatIndex,
              activeImages: imageList 
            })}
            className="px-6 py-2.5 rounded-full text-white text-xs font-bold tracking-wide bg-[#155dfc] hover:bg-[#0f46c7] transition-all cursor-pointer shadow-md shadow-blue-500/20 hover:scale-102"
          >
            View Specifications &rarr;
          </button>
          <a
            href="/contact"
            className="px-6 py-2.5 rounded-full border border-gray-200 text-xs font-bold text-gray-800 hover:border-gray-400 hover:bg-gray-50 transition-all text-center"
          >
            Request Quotation
          </a>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================
// MAIN PAGE & SPECIFICATION MODAL
// ============================================
const Products = () => {
  const location = useLocation();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const initialSubCategory = new URLSearchParams(location.search).get('subcategory');
  // -1 indicates Overview
  const [modalSubIndex, setModalSubIndex] = useState(-1);

  useEffect(() => {
    const targetId = decodeURIComponent(location.hash.slice(1));
    if (!targetId) return undefined;

    const timeoutId = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [location.hash]);

  // Sync subcategory index when modal opens
  useEffect(() => {
    if (selectedProduct) {
      setModalSubIndex(selectedProduct.activeSubIndex !== undefined ? selectedProduct.activeSubIndex : -1);
    }
  }, [selectedProduct]);

  const isModalOverview = modalSubIndex === -1;
  const activeModalSub = (!isModalOverview && selectedProduct?.subCategories)
    ? selectedProduct.subCategories[modalSubIndex]
    : null;

  const modalImages = activeModalSub?.images || selectedProduct?.images || [selectedProduct?.img].filter(Boolean);

  return (
    <div className="bg-[#ffffff] text-[#0d0d0d] font-sans relative min-h-screen">
      {/* Background Watermark */}
      {/* <img
        onError={handleImageError}
        loading="eager"
        data-image-fallback={brandFallback}
        src={Logo}
        alt="Lifton Logo"
        className="fixed inset-0 w-[95vw] mx-auto top-1/2 bottom-1/2 transform -translate-y-1/2 h-auto object-cover opacity-[0.06] select-none pointer-events-none -z-10"
      /> */}

      {/* Hero Header */}
      <section className="pt-24 pb-16 px-6 flex flex-col items-center justify-center text-center relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-4">
          <Sparkles size={16} className="text-[#155dfc]" />
          <span className="text-[12px] font-bold tracking-widest uppercase text-[#155dfc]">
            The Lifton Elevator Portfolio
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#0A1D56] tracking-tight">
          Vertical <span className="text-[#155dfc]">Intelligence</span>
        </h1>
        <p className="text-gray-600 mt-4 max-w-xl text-sm md:text-base leading-relaxed">
          Engineered vertical transport solutions tailored for homes, hospitals, 
          panoramic architecture, and commercial facilities.
        </p>
      </section>

      {/* Product List */}
      <div className="max-w-7xl w-full mx-auto px-6 mb-24 flex flex-col gap-10">
        {productsData.map((p, i) => (
          <ProductCard
            key={p.n || i}
            product={p}
            index={i}
            initialSubCategory={initialSubCategory}
            onOpenSpecs={setSelectedProduct}
          />
        ))}
      </div>

      {/* DETAILED SPECIFICATIONS MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white rounded-[32px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Title & Tag */}
              <div className="mb-6 pr-10">
                <p className="text-[11px] font-bold tracking-widest uppercase mb-1.5" style={{ color: selectedProduct.ac || '#155dfc' }}>
                  {selectedProduct.tag} &bull; {selectedProduct.cat}
                </p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                  {selectedProduct.name}
                  {activeModalSub && (
                    <span className="text-lg font-semibold text-blue-600 ml-2">
                      &mdash; {activeModalSub.name}
                    </span>
                  )}
                </h2>
              </div>

              {/* Modal Sub-Category Tabs */}
              {selectedProduct.subCategories && selectedProduct.subCategories.length > 0 && (
                <div className="mb-6 pb-4 border-b border-gray-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                    Select View / Sub-Category:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {/* Overview Tab */}
                    <button
                      type="button"
                      onClick={() => setModalSubIndex(-1)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                        modalSubIndex === -1
                          ? 'bg-[#155dfc] text-white border-[#155dfc]'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      Overview ({selectedProduct.name})
                    </button>

                    {/* Subcategories */}
                    {selectedProduct.subCategories.map((sub, sIdx) => (
                      <button
                        key={sub.name}
                        type="button"
                        onClick={() => setModalSubIndex(sIdx)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                          modalSubIndex === sIdx
                            ? 'bg-[#155dfc] text-white border-[#155dfc]'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3-4 Image Previews */}
              {modalImages.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2.5">
                    {activeModalSub ? `${activeModalSub.name} Previews` : 'Product Previews & Gallery'}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {modalImages.map((imgUrl, idx) => (
                      <div key={idx} className="h-28 rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
                        <img
                          onError={handleImageError}
                          loading="lazy"
                          src={imgUrl}
                          alt={`View ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specs Badge Bar */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 mb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block">Capacity</span>
                  <span className="text-base font-bold text-gray-900">
                    {activeModalSub ? activeModalSub.cap : selectedProduct.cap}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block">Speed</span>
                  <span className="text-base font-bold text-gray-900">
                    {activeModalSub ? activeModalSub.spd : selectedProduct.spd}
                  </span>
                </div>
              </div>

              {/* Detailed Description */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2">
                  {activeModalSub ? `${activeModalSub.name} Description` : 'Description & Scope'}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-line">
                  {activeModalSub ? activeModalSub.desc : selectedProduct.desc}
                </p>
              </div>

              {/* Key Features List */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3">Key Features & Highlights</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(activeModalSub ? activeModalSub.feats : (selectedProduct.feats || [])).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-gray-50 p-3 rounded-xl border border-gray-100 text-xs text-gray-700">
                      <CheckCircle2 size={16} className="text-[#155dfc] shrink-0 mt-0.5" />
                      <span className="font-medium">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-6 py-2.5 rounded-full border border-gray-200 text-xs font-bold hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <a
                  href="/contact"
                  className="px-6 py-2.5 rounded-full bg-[#155dfc] text-white text-xs font-bold hover:bg-[#0f46c7] transition-colors"
                >
                  Request Technical Drawing
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;