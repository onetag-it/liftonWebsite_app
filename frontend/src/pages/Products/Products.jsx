import React, { useState, useEffect} from 'react';
import productsData from '../../components/Data/productsData';
import { motion } from 'framer-motion';
import Logo from '../../assets/logos/Logo.svg';
const Products = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const i = parseInt(entry.target.dataset.index);
          setActiveIndex(i);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.product-row').forEach(r => observer.observe(r));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#f8f7f446] text-[#0d0d0d] font-sans">

      {/* Logo Background - Fixed Full Screen */}
      <img 
        src={Logo} 
        alt="Lifton Logo" 
        className="fixed inset-0 w-[95vw] mx-auto top-1/2  bottom-1/2 transform -translate-y-1/2 h-auto object-cover opacity-[0.2] select-none pointer-events-none -z-10"
      />

      {/* Hero Section */}
      <section className="h-[250px] flex flex-col items-center justify-center text-center relative">
        <span className="text-[14px] font-semibold tracking-[.4em] uppercase text-[#202020] mb-4">The Lifton Collection</span>
        <h1 className="font-sans text-5xl md:text-7xl font-[#202020] tracking-tighter">
          Vertical <span className="text-[#155dfc]">Intelligence</span>
        </h1>
        <p className="text-gray-800 mt-4 max-w-md font-light text-sm md:text-base">
          Precision-engineered transport solutions for every building type.
        </p>
      </section>

      {/* SIDE NAV DOTS */}
      {/* <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {productsData.map((_, i) => (
          <button
            key={i}
            onClick={() => document.querySelectorAll('.product-row')[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className={`rounded-full transition-all duration-300 border-none cursor-pointer ${
              i === activeIndex ? 'w-[6px] h-7 bg-[#155dfc]' : 'w-[6px] h-[6px] bg-gray-300'
            }`}
          />
        ))}
      </div> */}

      {/* PRODUCTS */}
      <div className="max-w-7xl w-full mx-auto px-6  mb-20 flex flex-col gap-6">
        {productsData.map((p, i) => (
          <motion.div
            key={p.n}
            data-index={i}
            className={`product-row grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white/5 backdrop-blur-sm border border-gray-200  p-4 rounded-[30px] min-h-[460px] ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* IMAGE */}
            <div className="relative rounded-3xl overflow-hidden bg-[#e8e6df] group">
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-[450px] object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute top-4 left-4 text-[10px] font-bold tracking-widest uppercase text-white px-3 py-1.5 rounded-full bg-white/25">
                {p.tag}
              </span>
              <span className="absolute top-4 right-4 font-sans text-5xl font-black text-white/35">{p.n}</span>
              <div className="absolute bottom-5 left-5">
                <h3 className="font-sans text-xl font-bold text-white">{p.name}</h3>
                <p className="text-xs text-white/60 uppercase tracking-wider mt-1">{p.cat}</p>
              </div>
            </div>

            {/* INFO */}
            <div className="bg-white/5 backdrop-blur-sm  rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[.15em] uppercase mb-3" style={{ color: p.ac }}>{p.tag} / {p.cat}</p>
                <h2 className="font-sans text-2xl font-bold leading-tight mb-3">{p.name}</h2>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{p.desc}</p>

                <div className="flex gap-5 py-4 border-t border-b border-[#f0eee8] mb-5">
                  <div><p className="text-[10px] tracking-widest uppercase text-gray-600">Capacity</p><p className="font-sans text-sm font-bold">{p.cap}</p></div>
                  <div><p className="text-[10px] tracking-widest uppercase text-gray-600">Speed</p><p className="font-sans text-sm font-bold">{p.spd}</p></div>
                </div>

                <ul className="flex flex-col gap-2 mb-6">
                  {p.feats.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.ac }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3">
                <button className="px-5 py-2.5 rounded-full text-white text-xs font-bold tracking-wide bg-[#155dfc] hover:bg-[#013db6] transition-colors cursor-pointer">
                  View Specs →
                </button>
                <button className="px-5 py-2.5 rounded-full border border-gray-200 text-xs font-bold hover:border-[#] transition-colors">
                  Brochure
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default Products;