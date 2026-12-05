import React, { useRef, useEffect, useState } from 'react';
import './Carousel.css';

// ─── Carousel ────────────────────────────────────────────────────────────────
// Infinite auto-scrolling marquee for partner logos.
//
// Props:
//   items       — Array of item objects (see CarouselItem below for shape)
//   itemHeight  — Height of the carousel row in px (default 120)
//   speed       — Scroll speed multiplier; higher = faster (default 1)
//   reverse     — If true, scrolls right-to-left instead of left-to-right
//   className   — Optional extra class on the wrapper
//   showGradient— If true, adds left/right fade-out gradient overlays
//
const Carousel = ({
  items = [],
  itemHeight = 120,
  speed = 1,
  reverse = false,
  className = '',
  showGradient = true,
}) => {
  // Ref to the first (original) set of items — used to measure total scroll width
  const originalRef = useRef(null);
  // Ref to the moving track element (not strictly needed but kept for clarity)
  const trackRef = useRef(null);

  // translatePx — the exact pixel width of one full set of logos.
  // The CSS animation shifts by this amount so the duplicate set
  // seamlessly replaces the original, creating the infinite loop.
  const [translatePx, setTranslatePx] = useState(0);

  // Pause scroll on mouse hover
  const [isHovering, setIsHovering] = useState(false);

  // ready — prevents the animation from starting before we've measured the width
  const [ready, setReady] = useState(false);

  // ── Measure width after mount and after all images load ──────────────────
  useEffect(() => {
    if (!originalRef.current) return;

    const measure = () => {
      const width = originalRef.current?.scrollWidth;
      if (width && width > 0) {
        setTranslatePx(width);
        setReady(true);
      }
    };

    // Wait one animation frame so the browser completes layout before measuring
    const raf = requestAnimationFrame(() => {
      measure();

      // Also re-measure once every <img> inside the set has loaded,
      // because lazy-loaded or SVG images can change the layout width
      // after the first measurement.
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

  // Nothing to render if items list is empty
  if (!items || items.length === 0) return null;

  // ── Animation duration ────────────────────────────────────────────────────
  // Formula: translatePx / 80 / speed
  //   - translatePx/80 gives a natural baseline pace for most logo counts
  //   - dividing by speed lets the consumer fine-tune without changing CSS
  const duration = translatePx > 0 ? (translatePx / 80) / speed : 20;

  // ── Inline styles applied to the track div ────────────────────────────────
  // We use CSS custom properties (--translate-px) so the keyframe
  // always shifts by the exact measured pixel width — no hardcoding needed.
  const trackStyle =
    ready && translatePx > 0
      ? {
          '--translate-px': `-${translatePx}px`,
          animationName: reverse ? 'marquee-reverse' : 'marquee-forward',
          animationDuration: `${duration}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          // Pause on hover — the CSS class .is-hovering is not used;
          // we control play-state directly via inline style.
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
      {/* Left & Right gradient fade overlays */}
      {showGradient && (
        <>
          <div className="carousel-gradient carousel-gradient-left" />
          <div className="carousel-gradient carousel-gradient-right" />
        </>
      )}

      <div className="carousel-container" style={{ height: itemHeight }}>
        <div ref={trackRef} className="carousel-track" style={trackStyle}>

          {/* ── Original set ──────────────────────────────────────────────
              This is the set we measure with originalRef.
              Its scrollWidth becomes --translate-px for the animation.    */}
          <div ref={originalRef} className="carousel-set">
            {items.map((item, i) => (
              <CarouselItem key={`o-${i}`} item={item} itemHeight={itemHeight} />
            ))}
          </div>

          {/* ── Duplicate set ─────────────────────────────────────────────
              Visually identical to the original. As the original scrolls
              out of view, this one takes its place — creating the seamless
              infinite loop. aria-hidden hides it from screen readers.     */}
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

// ─── CarouselItem ─────────────────────────────────────────────────────────────
// Renders a single logo slot inside the carousel track.
//
// item shape:
//   src          — image source (imported asset)
//   alt          — accessibility alt text
//   label        — short display name shown below the logo on hover
//   imgClassName — optional CSS class override for the <img> tag.
//                  Use 'carousel-image carousel-image--dark-bg' for white logos
//                  that would otherwise be invisible on the light background.
//
const CarouselItem = ({ item, itemHeight }) => {
  const {
    src,
    alt = 'partner logo',
    label,
    imgClassName = 'carousel-image',
    darkBg = false,   // ADD THIS — true for white logos
  } = item;

  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <div className="carousel-item" style={{ height: itemHeight }}>
      {/* ADD darkBg class on the INNER container, not the image */}
      <div className={`carousel-item-inner ${darkBg ? 'carousel-item-inner--dark' : ''}`}>
        <img
          src={src}
          alt={alt}
          className="carousel-image"   // always use base class only
          width={150}
          height={72}
          loading="eager"
          draggable={false}
          onError={() => setFailed(true)}
        />
        {label && <span className="carousel-item-label">{label}</span>}
      </div>
    </div>
  );
};

export default Carousel;
