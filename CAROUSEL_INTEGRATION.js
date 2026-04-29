/**
 * ============================================
 * CAROUSEL INTEGRATION GUIDE
 * ============================================
 *
 * This file shows how to integrate the new Carousel component
 * with your existing partnersConstants and project structure
 */

// ===== STEP 1: Update partnersConstants.js =====

/**
 * OLD FORMAT (works with framer-motion carousel)
 *
 * export const partnersItems = [
 *   '/assets/logos/partner-1.svg',
 *   '/assets/logos/partner-2.svg',
 * ];
 *
 * PROBLEM: Just strings, no metadata (alt, title)
 */

/**
 * NEW FORMAT (optimized for new Carousel)
 *
 * Update your partnersConstants.js to include metadata:
 */

// partnersConstants.js
export const partnersItems = [
  {
    type: 'svg',
    src: '/assets/logos/partner-1.svg',
    alt: 'Partner 1 Logo',
    title: 'Partner Company 1'
  },
  {
    type: 'svg',
    src: '/assets/logos/partner-2.svg',
    alt: 'Partner 2 Logo',
    title: 'Partner Company 2'
  },
  {
    type: 'image',
    src: '/assets/logos/partner-3.jpg',
    alt: 'Partner 3 Logo',
    title: 'Partner Company 3'
  },
  // ... more partners
];

// BACKWARD COMPATIBILITY: If you still need string array for other components
export const partnersItemsLegacy = partnersItems.map(item => item.src);

// ===== STEP 2: Update Components Using Carousel =====

/**
 * Before: Using old partnersItems
 */
// OLD CODE
import { partnersItems } from './partnersConstants';
import { motion } from 'framer-motion';

export function OldPartnerCarousel() {
  return (
    <motion.div
      animate={{ x: [0, -1920] }}
      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
    >
      {[...partnersItems, ...partnersItems, ...partnersItems, ...partnersItems].map((logo, index) => (
        <img key={index} src={logo} alt="Partner" />
      ))}
    </motion.div>
  );
}

/**
 * After: Using new Carousel component
 */
// NEW CODE - Much cleaner!
import Carousel from './Carousel';
import { partnersItems } from './partnersConstants';

export function NewPartnerCarousel() {
  return (
    <Carousel
      items={partnersItems}
      itemHeight={100}
      speed={1}
      showGradient={true}
    />
  );
}

// ===== STEP 3: Usage Examples by Component Type =====

/**
 * HOME PAGE HERO
 */
export function HeroSection() {
  return (
    <section className="hero-section py-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">Welcome to Lifton</h1>
        <p className="text-xl text-gray-600 mb-16">
          Trusted by leading companies worldwide
        </p>

        {/* Partner logos carousel */}
        <Carousel
          items={partnersItems}
          itemHeight={80}
          speed={1}
          showGradient={true}
          className="mb-20"
        />
      </div>
    </section>
  );
}

/**
 * SERVICES PAGE - Featured Services Carousel
 */
export function ServicesCarousel() {
  const serviceItems = [
    {
      type: 'svg',
      src: '/assets/icons/elevator.svg',
      alt: 'Elevator Service',
      title: 'Elevators'
    },
    {
      type: 'svg',
      src: '/assets/icons/escalator.svg',
      alt: 'Escalator Service',
      title: 'Escalators'
    },
    {
      type: 'svg',
      src: '/assets/icons/maintenance.svg',
      alt: 'Maintenance Service',
      title: 'Maintenance'
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">Our Services</h2>
        <Carousel
          items={serviceItems}
          itemHeight={120}
          speed={0.8}
          showGradient={false}
        />
      </div>
    </section>
  );
}

/**
 * PRODUCTS PAGE - Product Showcase
 */
export function ProductsCarousel() {
  const productItems = [
    {
      type: 'image',
      src: '/assets/images/product-1.jpg',
      alt: 'Passenger Lift',
      title: 'Passenger Lift'
    },
    {
      type: 'image',
      src: '/assets/images/product-2.jpg',
      alt: 'Freight Lift',
      title: 'Freight Lift'
    },
    {
      type: 'image',
      src: '/assets/images/product-3.jpg',
      alt: 'Medical Lift',
      title: 'Medical Lift'
    },
  ];

  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">Our Products</h2>
      <Carousel
        items={productItems}
        itemHeight={300}
        speed={1.2}
        showGradient={true}
      />
    </section>
  );
}

/**
 * FOOTER - Lightweight Partner Logos
 */
export function FooterPartnersSection() {
  return (
    <section className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-xl font-bold mb-8 text-center">Trusted By</h3>
        <Carousel
          items={partnersItems}
          itemHeight={60}
          speed={0.5}  // Slower, more subtle
          showGradient={true}
        />
      </div>
    </section>
  );
}

// ===== STEP 4: API Integration Pattern =====

/**
 * For dynamic content from API
 */
import { useState, useEffect } from 'react';

export function DynamicPartnersCarousel() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const response = await fetch('/api/partners');
        const data = await response.json();

        // Transform API response to Carousel format
        const formattedPartners = data.map(partner => ({
          type: partner.logoFormat === 'svg' ? 'svg' : 'image',
          src: partner.logoUrl,
          alt: partner.name,
          title: partner.name
        }));

        setPartners(formattedPartners);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  if (loading) {
    return <div className="h-32 bg-gray-100 animate-pulse rounded" />;
  }

  if (error) {
    return <div className="h-32 flex items-center justify-center text-red-500">Error: {error}</div>;
  }

  return (
    <Carousel
      items={partners}
      itemHeight={100}
      speed={1}
      showGradient={true}
    />
  );
}

// ===== STEP 5: Performance Optimization Patterns =====

/**
 * Memoized carousel for performance
 */
import { memo } from 'react';

const MemoizedCarousel = memo(Carousel);

export function OptimizedCarousel({ items, ...props }) {
  return <MemoizedCarousel items={items} {...props} />;
}

/**
 * With error boundary
 */
import React from 'react';

export class CarouselErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Carousel Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-red-50 border border-red-200 rounded p-4">
          <p className="text-red-800">Carousel failed to load</p>
        </div>
      );
    }

    return <Carousel {...this.props} />;
  }
}

// ===== STEP 6: Advanced Customization =====

/**
 * Custom Carousel with theme variants
 */
export function ThemedCarousel({ items, variant = 'light', ...props }) {
  const variants = {
    light: {
      className: 'bg-white border border-gray-200',
      itemHeight: 100,
    },
    dark: {
      className: 'bg-gray-900 border border-gray-700',
      itemHeight: 100,
    },
    minimal: {
      className: 'bg-transparent',
      itemHeight: 80,
      showGradient: false,
    },
  };

  const config = variants[variant];

  return (
    <div className={config.className}>
      <Carousel
        items={items}
        itemHeight={config.itemHeight}
        showGradient={config.showGradient !== false}
        {...props}
      />
    </div>
  );
}

// Usage:
// <ThemedCarousel items={partners} variant="dark" speed={1.5} />

// ===== STEP 7: Export for Other Modules =====

/**
 * Create a carousel config module for consistency
 */
// carouselConfig.js
export const CAROUSEL_PRESETS = {
  PARTNER_LOGOS: {
    itemHeight: 100,
    speed: 1,
    showGradient: true,
  },
  PRODUCT_SHOWCASE: {
    itemHeight: 250,
    speed: 1.2,
    showGradient: true,
  },
  SERVICE_ICONS: {
    itemHeight: 120,
    speed: 0.8,
    showGradient: false,
  },
  FOOTER_MINIMAL: {
    itemHeight: 60,
    speed: 0.5,
    showGradient: false,
  },
};

/**
 * Usage:
 *
 * import { CAROUSEL_PRESETS } from './carouselConfig';
 *
 * <Carousel
 *   items={partners}
 *   {...CAROUSEL_PRESETS.PARTNER_LOGOS}
 * />
 */

// ===== MIGRATION CHECKLIST =====

/**
 * If migrating from old Carousel (framer-motion based):
 *
 * [ ] Update partnersConstants.js format to object array
 * [ ] Remove 'import { motion } from framer-motion'
 * [ ] Replace old carousel component with new Carousel
 * [ ] Remove manual duplication ([...items, ...items])
 * [ ] Test pause-on-hover functionality
 * [ ] Verify animation smoothness on mobile
 * [ ] Check bundle size reduction (remove framer-motion if unused)
 * [ ] Update CSS if using custom styles
 * [ ] Test accessibility (keyboard, screen readers)
 */
