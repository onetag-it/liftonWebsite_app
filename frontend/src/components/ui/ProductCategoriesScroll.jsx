// ============================================================================
// IMPORTS
// ============================================================================
import React from 'react';
import {
  Building,
  Home,
  Package,
  Car,
  Hospital,
  ArrowUp
} from 'lucide-react';
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/registry/magicui/scroll-based-velocity";

// ============================================================================
// BRAND COLORS
// ============================================================================
const BRAND = '#2563eb';
const BRAND_LIGHT = '#dbeafe';
const BRAND_MID = '#93c5fd';
const TEXT = '#0f172a';

// ============================================================================
// PRODUCT CATEGORIES DATA
// ============================================================================
const productCategories = [
  { name: 'Passenger Lift', icon: <Building className="w-8 h-8" /> },
  { name: 'Hospital Lift', icon: <Hospital className="w-8 h-8" /> },
  { name: 'Panoramic Lift', icon: <Building className="w-8 h-8" /> },
  { name: 'Car Lift', icon: <Car className="w-8 h-8" /> },
  { name: 'MRL & Home Lift', icon: <Home className="w-8 h-8" /> },
  { name: 'Goods Lift', icon: <Package className="w-8 h-8" /> },
  { name: 'Escalator', icon: <ArrowUp className="w-8 h-8" /> }
];

// ============================================================================
// PRODUCT CATEGORIES SCROLL COMPONENT
// ============================================================================
export const ProductCategoriesScroll = () => {
  return (
    <section className="relative py-20 overflow-hidden bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Glow blobs */}
      <div 
        className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: `${BRAND}10` }} 
      />
      <div 
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: `${BRAND_MID}30` }} 
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold mb-2" style={{ color: BRAND }}>OUR PRODUCTS</p>
          <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: TEXT }}>
            Comprehensive Elevator Solutions
          </h2>
        </div>

        {/* Scroll Velocity Container */}
        <div className="relative">
          <ScrollVelocityContainer className="text-base font-semibold tracking-wide">
            
            {/* Row 1 - Left to Right */}
            <ScrollVelocityRow baseVelocity={15} direction={1} className="py-4">
              {productCategories.map((product, index) => (
                <ProductCard key={`row1-${index}`} product={product} />
              ))}
            </ScrollVelocityRow>

            {/* Row 2 - Right to Left */}
            <ScrollVelocityRow baseVelocity={12} direction={-1} className="py-4">
              {[...productCategories].reverse().map((product, index) => (
                <ProductCard key={`row2-${index}`} product={product} />
              ))}
            </ScrollVelocityRow>

          </ScrollVelocityContainer>

          {/* Fade Edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// PRODUCT CARD COMPONENT (Child Element)
// ============================================================================
const ProductCard = ({ product }) => {
  return (
    <div
      className="mx-4 inline-flex items-center gap-3 px-8 py-6 rounded-2xl border bg-white shadow-sm transition-all duration-300 cursor-pointer hover:shadow-xl"
      style={{ borderColor: BRAND_MID }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
        e.currentTarget.style.borderColor = BRAND;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.borderColor = BRAND_MID;
      }}
    >
      {/* Icon Container */}
      <div 
        className="flex items-center justify-center w-14 h-14 rounded-xl transition-all duration-300"
        style={{ background: BRAND_LIGHT, color: BRAND }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = BRAND;
          e.currentTarget.style.color = '#fff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = BRAND_LIGHT;
          e.currentTarget.style.color = BRAND;
        }}
      >
        {product.icon}
      </div>

      {/* Product Name */}
      <span 
        className="text-lg font-semibold whitespace-nowrap transition-colors duration-300" 
        style={{ color: TEXT }}
        onMouseEnter={(e) => e.currentTarget.style.color = BRAND}
        onMouseLeave={(e) => e.currentTarget.style.color = TEXT}
      >
        {product.name}
      </span>
    </div>
  );
};

export default ProductCategoriesScroll;