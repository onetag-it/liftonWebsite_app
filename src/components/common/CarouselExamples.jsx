import React from 'react';
import Carousel from './Carousel';

/**
 * ============================================
 * CAROUSEL EXAMPLES - Production Usage Patterns
 * ============================================
 */

// ===== EXAMPLE 1: Partner Logos (Mix SVG + JPEG) =====
export const PartnerLogosCarousel = () => {
  const partnerItems = [
    {
      type: 'svg',
      src: '/assets/logos/partner-1.svg',
      alt: 'Partner 1',
      title: 'Partner One',
    },
    {
      type: 'image',
      src: 'https://via.placeholder.com/200x80?text=Partner+2',
      alt: 'Partner 2',
      title: 'Partner Two',
    },
    {
      type: 'svg',
      src: '/assets/logos/partner-3.svg',
      alt: 'Partner 3',
      title: 'Partner Three',
    },
    {
      type: 'image',
      src: 'https://via.placeholder.com/200x80?text=Partner+4',
      alt: 'Partner 4',
      title: 'Partner Four',
    },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-8 text-center">Our Partners</h2>
      <Carousel items={partnerItems} itemHeight={100} speed={1} showGradient={true} />
    </div>
  );
};

// ===== EXAMPLE 2: Product Showcase (High-res JPEG) =====
export const ProductShowcaseCarousel = () => {
  const productItems = [
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      alt: 'Product 1',
      title: 'Elegant Design',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      alt: 'Product 2',
      title: 'Premium Quality',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      alt: 'Product 3',
      title: 'Modern Features',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
      alt: 'Product 4',
      title: 'Innovation',
    },
  ];

  return (
    <div className="w-full bg-gray-50 py-12">
      <h2 className="text-2xl font-bold mb-8 text-center">Featured Products</h2>
      <Carousel
        items={productItems}
        itemHeight={200}
        speed={1.5}
        showGradient={true}
        className="carousel-dark"
      />
    </div>
  );
};

// ===== EXAMPLE 3: Tech Stack Icons (SVG Only) =====
export const TechStackCarousel = () => {
  const techItems = [
    {
      type: 'svg',
      src: '/assets/icons/react.svg',
      alt: 'React',
      title: 'React',
    },
    {
      type: 'svg',
      src: '/assets/icons/javascript.svg',
      alt: 'JavaScript',
      title: 'JavaScript',
    },
    {
      type: 'svg',
      src: '/assets/icons/tailwind.svg',
      alt: 'Tailwind CSS',
      title: 'Tailwind',
    },
    {
      type: 'svg',
      src: '/assets/icons/nodejs.svg',
      alt: 'Node.js',
      title: 'Node.js',
    },
    {
      type: 'svg',
      src: '/assets/icons/docker.svg',
      alt: 'Docker',
      title: 'Docker',
    },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-8 text-center">Tech Stack</h2>
      <Carousel items={techItems} itemHeight={80} speed={0.8} reverse={false} />
    </div>
  );
};

// ===== EXAMPLE 4: Reverse Direction (Right to Left) =====
export const ReverseCarousel = () => {
  const items = [
    { type: 'image', src: 'https://via.placeholder.com/150x150?text=Item+1' },
    { type: 'image', src: 'https://via.placeholder.com/150x150?text=Item+2' },
    { type: 'image', src: 'https://via.placeholder.com/150x150?text=Item+3' },
    { type: 'image', src: 'https://via.placeholder.com/150x150?text=Item+4' },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-8 text-center">Right-to-Left Carousel</h2>
      <Carousel items={items} itemHeight={150} speed={1} reverse={true} />
    </div>
  );
};

// ===== EXAMPLE 5: Fast Speed Carousel =====
export const FastCarousel = () => {
  const items = [
    { type: 'image', src: 'https://via.placeholder.com/120x120?text=1' },
    { type: 'image', src: 'https://via.placeholder.com/120x120?text=2' },
    { type: 'image', src: 'https://via.placeholder.com/120x120?text=3' },
    { type: 'image', src: 'https://via.placeholder.com/120x120?text=4' },
    { type: 'image', src: 'https://via.placeholder.com/120x120?text=5' },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-8 text-center">Fast Speed (2x)</h2>
      <Carousel items={items} itemHeight={120} speed={2} />
    </div>
  );
};

// ===== EXAMPLE 6: Carousel Without Gradient =====
export const NoGradientCarousel = () => {
  const items = [
    { type: 'image', src: 'https://via.placeholder.com/180x100?text=A' },
    { type: 'image', src: 'https://via.placeholder.com/180x100?text=B' },
    { type: 'image', src: 'https://via.placeholder.com/180x100?text=C' },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-8 text-center">Without Gradient Overlay</h2>
      <Carousel items={items} itemHeight={100} showGradient={false} />
    </div>
  );
};

/**
 * ===== COMPLETE APP INTEGRATION EXAMPLE =====
 *
 * Use this as a template for your app:
 */
export const CarouselDemo = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Carousel Component Demo</h1>
          <p className="text-lg opacity-90">
            Production-ready marquee carousel with infinite scrolling
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-20">
        {/* Example 1 */}
        <section className="mb-20">
          <PartnerLogosCarousel />
        </section>

        {/* Example 2 */}
        <section className="mb-20">
          <ProductShowcaseCarousel />
        </section>

        {/* Example 3 */}
        <section className="mb-20">
          <TechStackCarousel />
        </section>

        {/* Example 4 */}
        <section className="mb-20">
          <ReverseCarousel />
        </section>

        {/* Example 5 */}
        <section className="mb-20">
          <FastCarousel />
        </section>

        {/* Example 6 */}
        <section className="mb-20">
          <NoGradientCarousel />
        </section>
      </main>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="Infinite Scrolling"
              description="Seamless loop without visible jumps. Duplicated content ensures smooth transitions."
            />
            <FeatureCard
              title="Pause on Hover"
              description="Animation pauses when user hovers, creating an interactive experience."
            />
            <FeatureCard
              title="Mixed Media Support"
              description="Handle both SVG and JPEG assets in the same carousel."
            />
            <FeatureCard
              title="Performance Optimized"
              description="CSS animations + GPU acceleration for smooth 60fps experience."
            />
            <FeatureCard
              title="Responsive Design"
              description="Adapts seamlessly to mobile, tablet, and desktop screens."
            />
            <FeatureCard
              title="Customizable"
              description="Control speed, direction, height, and gradient visibility."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

/**
 * ===== HELPER COMPONENT =====
 */
const FeatureCard = ({ title, description }) => (
  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
    <h3 className="text-lg font-semibold mb-3 text-gray-900">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
  </div>
);

export default CarouselDemo;
