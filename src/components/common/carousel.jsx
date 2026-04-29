import React, { useState, useId } from 'react';
import './Carousel.css';

/**
 * Production-grade Marquee Carousel Component
 *
 * Features:
 * - Infinite smooth scrolling (left to right)
 * - Pause on hover
 * - Supports SVG and JPEG assets
 * - Performance optimized with CSS animations
 * - All items maintain consistent height
 * - Responsive design
 *
 * @param {Array} items - Array of carousel items
 * @param {number} itemHeight - Height of carousel items (in pixels)
 * @param {number} speed - Animation speed multiplier (default: 1)
 * @param {boolean} reverse - Direction (true = right to left)
 * @param {string} className - Additional CSS classes
 * @param {boolean} showGradient - Add fade-out gradient edges
 */
const Carousel = ({
  items = [],
  itemHeight = 120,
  speed = 1,
  reverse = false,
  className = '',
  showGradient = true,
}) => {
  const [isHovering, setIsHovering] = useState(false);
  const uniqueId = useId(); // React's proper way to generate unique IDs

  if (!items || items.length === 0) {
    return (
      <div
        className="w-full bg-gray-100 flex items-center justify-center rounded-lg"
        style={{ height: itemHeight }}
      >
        <p className="text-gray-500 text-sm">No carousel items provided</p>
      </div>
    );
  }

  // Calculate animation duration based on speed
  // Lower speed value = faster animation
  const baseDuration = 30; // seconds for one full cycle
  const animationDuration = baseDuration / speed;

  // Generate unique animation keyframe ID using React's useId
  const animationId = `scroll-${uniqueId.replace(/:/g, '-')}`;

  return (
    <div className={`carousel-wrapper ${className}`} style={{ height: itemHeight }}>
      {/* Gradient overlay for fade effect at edges */}
      {showGradient && (
        <>
          <div className="carousel-gradient carousel-gradient-left" />
          <div className="carousel-gradient carousel-gradient-right" />
        </>
      )}

      {/* Main scrolling container */}
      <div
        className="carousel-container"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        style={{
          height: itemHeight,
          '--animation-id': animationId,
          '--animation-duration': `${animationDuration}s`,
          '--animation-direction': reverse ? 'reverse' : 'normal',
          '--is-paused': isHovering ? 'paused' : 'running',
        }}
      >
        {/* Create animation keyframes dynamically */}
        <style>{`
          @keyframes ${animationId} {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .carousel-track[data-animation="${animationId}"] {
            animation-name: ${animationId};
            animation-duration: var(--animation-duration);
            animation-direction: var(--animation-direction);
            animation-iteration-count: infinite;
            animation-timing-function: linear;
            animation-play-state: var(--is-paused);
          }
        `}</style>

        {/* Scrolling track - duplicated content for seamless loop */}
        <div className="carousel-track" data-animation={animationId}>
          {/* First set of items */}
          {items.map((item, index) => (
            <CarouselItem key={`original-${index}`} item={item} itemHeight={itemHeight} />
          ))}

          {/* Duplicate set for seamless loop - CRITICAL for infinite scroll */}
          {items.map((item, index) => (
            <CarouselItem key={`duplicate-${index}`} item={item} itemHeight={itemHeight} />
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Individual Carousel Item Component
 * Handles both SVG and JPEG image rendering
 *
 * @param {Object} item - Item data { type, src, alt, title }
 * @param {number} itemHeight - Height constraint for the item
 */
const CarouselItem = ({ item, itemHeight }) => {
  const { type = 'image', src, alt = 'carousel item', title } = item;

  // Determine if SVG or JPEG
  const isSvg = type === 'svg' || src?.endsWith('.svg');

  return (
    <div className="carousel-item" style={{ height: itemHeight }}>
      <div className="carousel-item-inner">
        {isSvg ? (
          // SVG rendering - can be inline or URL
          <svg
            src={src}
            alt={alt}
            className="carousel-image carousel-svg"
            viewBox={type === 'inline-svg' ? '0 0 100 100' : undefined}
            dangerouslySetInnerHTML={
              type === 'inline-svg' ? { __html: src } : undefined
            }
          />
        ) : (
          // JPEG/Image rendering
          <img
            src={src}
            alt={alt}
            className="carousel-image carousel-img"
            loading="lazy"
            onError={(e) => {
              // Fallback for broken images
              e.target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23e5e7eb' width='100' height='100'/%3E%3C/svg%3E";
            }}
          />
        )}

        {/* Optional title tooltip */}
        {title && <span className="carousel-title">{title}</span>}
      </div>
    </div>
  );
};

export default Carousel;