import React, { useRef, useEffect, useState } from 'react';
import './Carousel.css';

const Carousel = ({
  items = [],
  itemHeight = 120,
  speed = 1,
  reverse = false,
  className = '',
  showGradient = true,
}) => {
  const originalRef = useRef(null);
  const trackRef = useRef(null);
  const [translatePx, setTranslatePx] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!originalRef.current) return;

    const measure = () => {
      const width = originalRef.current?.scrollWidth;
      if (width && width > 0) {
        setTranslatePx(width);
        setReady(true);
      }
    };

    // Wait one frame so layout is complete, then measure
    const raf = requestAnimationFrame(() => {
      measure();

      const images = originalRef.current?.querySelectorAll('img') || [];
      let pending = 0;

      images.forEach((img) => {
        if (!img.complete) {
          pending++;
          const done = () => {
            pending--;
            if (pending === 0) measure();
            img.removeEventListener('load', done);
            img.removeEventListener('error', done);
          };
          img.addEventListener('load', done);
          img.addEventListener('error', done);
        }
      });
    });

    return () => cancelAnimationFrame(raf);
  }, [items]);

  if (!items || items.length === 0) return null;

  // Speed: lower number = faster. translatePx/80 gives a natural feel
  const duration = translatePx > 0 ? (translatePx / 80) / speed : 20;

  const trackStyle =
    ready && translatePx > 0
      ? {
          '--translate-px': `-${translatePx}px`,
          animationName: reverse ? 'marquee-reverse' : 'marquee-forward',
          animationDuration: `${duration}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          animationPlayState: isHovering ? 'paused' : 'running',
        }
      : {};

  return (
    <div
      className={`carousel-wrapper ${className}`}
      style={{ height: itemHeight }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {showGradient && (
        <>
          <div className="carousel-gradient carousel-gradient-left" />
          <div className="carousel-gradient carousel-gradient-right" />
        </>
      )}

      <div className="carousel-container" style={{ height: itemHeight }}>
        <div ref={trackRef} className="carousel-track" style={trackStyle}>

          {/* Original set — measured for exact width */}
          <div ref={originalRef} className="carousel-set">
            {items.map((item, i) => (
              <CarouselItem key={`o-${i}`} item={item} itemHeight={itemHeight} />
            ))}
          </div>

          {/* Duplicate — must be visually identical to original */}
          <div className="carousel-set" aria-hidden="true">
            {items.map((item, i) => (
              <CarouselItem key={`d-${i}`} item={item} itemHeight={itemHeight} />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

const CarouselItem = ({ item, itemHeight }) => {
  const { src, alt = 'partner logo' } = item;
  const [failed, setFailed] = useState(false);

  // If image truly fails, hide the entire slot so it takes no space
  if (failed) return null;

  return (
    <div className="carousel-item" style={{ height: itemHeight }}>
      <div className="carousel-item-inner">
        <img
          src={src}
          alt={alt}
          className="carousel-image"
          /**
           * FIX for SVG files: explicitly set width + height so the browser
           * has intrinsic dimensions to work with. SVGs without these attributes
           * in the <svg> tag render as 0×0 inside <img> on some browsers.
           */
          width={150}
          height={72}
          loading="eager"
          draggable={false}
          onError={() => setFailed(true)}
        />
      </div>
    </div>
  );
};

export default Carousel;
