import React from 'react';
import Carousel from './Carousel';

/**
 * ============================================
 * PARTNER ASSET RESOLVER (Auto-detects all files)
 * ============================================
 */
// 1. Eagerly scan and load every image in the Partners directory
const partnerFiles = import.meta.glob(
  '../../assets/images/Partners/*.*',
  { eager: true, import: 'default' }
);

// Diagnostic: see all detected paths in Browser Console (F12)
if (process.env.NODE_ENV !== 'production') {
  console.log('Lifton Partners Loaded:', Object.keys(partnerFiles));
}

// 2. Helper to format filenames into clean display titles
const formatTitle = (filepath) => {
  const filename = filepath.split('/').pop() || '';
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/[._-]+/g, ' ')
    .replace(/\b(svg|png|jpg|jpeg|logo)\b/gi, '')
    .trim();
};

// 3. Map all detected image assets directly into carousel items
export const dynamicPartnerItems = Object.entries(partnerFiles)
  .filter(([path]) => !path.endsWith('.gitkeep')) // ignore .gitkeep
  .map(([path, src]) => {
    const isSvg = path.toLowerCase().endsWith('.svg');
    const label = formatTitle(path);

    return {
      type: isSvg ? 'svg' : 'image',
      src,
      alt: label,
      title: label,
    };
  });

/**
 * ============================================
 * CAROUSEL USAGE PATTERNS
 * ============================================
 */

// ===== EXAMPLE 1: Real Partner Logos =====
export const PartnerLogosCarousel = () => {
  return (
    <div className="w-full py-8">
      <div className="text-center mb-8">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase mb-2 bg-blue-100 text-blue-900 border border-blue-200 shadow-sm">
          Trusted Relationships
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-900">
          Our Valued Partners & Clients
        </h2>
      </div>

      {dynamicPartnerItems.length > 0 ? (
        <Carousel
          items={dynamicPartnerItems}
          itemHeight={90}
          speed={1}
          showGradient={true}
        />
      ) : (
        <div className="text-center py-6 text-sm text-amber-700 bg-amber-50 rounded-xl border border-amber-200 max-w-md mx-auto">
          No partner images found. Verify files exist in <code>assets/images/Partners/</code>.
        </div>
      )}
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
      title: 'Passenger Elevators',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      alt: 'Product 2',
      title: 'Glass Observation Lifts',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      alt: 'Product 3',
      title: 'Hospital Stretcher Lifts',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
      alt: 'Product 4',
      title: 'Industrial Freight Elevators',
    },
  ];

  return (
    <div className="w-full bg-gradient-to-r from-blue-50/60 via-purple-50/40 to-amber-50/50 py-12 rounded-3xl border border-slate-200/60">
      <h2 className="text-2xl font-bold mb-8 text-center text-slate-900">
        Featured Configurations
      </h2>
      <Carousel
        items={productItems}
        itemHeight={180}
        speed={1.2}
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
      <h2 className="text-2xl font-bold mb-8 text-center text-slate-900">
        Monitoring & Telemetry Architecture
      </h2>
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
      <h2 className="text-2xl font-bold mb-8 text-center text-slate-900">
        Right-to-Left Continuous Flow
      </h2>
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
      <h2 className="text-2xl font-bold mb-8 text-center text-slate-900">
        High Velocity Display (2x)
      </h2>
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
      <h2 className="text-2xl font-bold mb-8 text-center text-slate-900">
        Direct Marquee (No Edge Fade)
      </h2>
      <Carousel items={items} itemHeight={100} showGradient={false} />
    </div>
  );
};

/**
 * ============================================
 * COMPLETE APP INTEGRATION DEMO
 * ============================================
 */
export const CarouselDemo = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 via-indigo-700 to-amber-600 text-white py-14 shadow-lg">
        <div className="max-w-7xl mx-auto px-6">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 mb-3 border border-white/30">
            UI Showcase
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-3">
            Infinite Marquee Showcase
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl leading-relaxed">
            Hardware-accelerated continuous loops featuring real partner assets, auto-paused hover states, and adaptive responsive heights.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        <section>
          <PartnerLogosCarousel />
        </section>

        <section>
          <ProductShowcaseCarousel />
        </section>

        <section>
          <TechStackCarousel />
        </section>

        <section className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md">
            <ReverseCarousel />
          </div>
          <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md">
            <FastCarousel />
          </div>
        </section>

        <section className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md">
          <NoGradientCarousel />
        </section>
      </main>

      {/* Features Section */}
      <section className="bg-white/80 border-t border-slate-200/60 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-black mb-10 text-center text-slate-900">
            Key Architecture Points
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              title="Vite Glob Asset Bundling"
              description="Directly resolves local SVG and PNG logos through Vite's eager bundler, avoiding 404s in production builds."
            />
            <FeatureCard
              title="Seamless Endless Loop"
              description="Duplicated node tracks prevent visual snapbacks and provide continuous smooth horizontal translation."
            />
            <FeatureCard
              title="Interactive Hover Freeze"
              description="CSS animation-play-state toggles to paused on pointer enter to let users examine logos or click details."
            />
            <FeatureCard
              title="Mixed Aspect Formats"
              description="Handles SVG vectors, PNG transparency, and photographic JPG assets with consistent vertical centering."
            />
            <FeatureCard
              title="GPU Smooth Rendering"
              description="Operates purely on transform3d and will-change: transform to guarantee a steady 60fps render cycle."
            />
            <FeatureCard
              title="Configurable Velocity"
              description="Easily customize speed multipliers, marquee direction, edge fade gradients, and item track heights."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ title, description }) => (
  <div className="bg-[#FAF8F5] rounded-2xl border border-amber-900/10 p-6 shadow-sm hover:shadow-md transition">
    <h3 className="text-base font-bold mb-2 text-slate-900">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
  </div>
);

export default CarouselDemo;