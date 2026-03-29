<<<<<<< HEAD
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import OpeningLoader from '../../components/common/OpeningLoader';
import Hero from './Hero';

const Home = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <OpeningLoader setLoading={setLoading} />}
      </AnimatePresence>

      <main className={`${loading ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
        <Hero />
        {/* Other Sections */}
      </main>
    </>
  );
};

export default Home;
=======
import React from 'react'
import heroImg from '../../assets/hero.png'

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero section */}
      <section className="relative pt-12 pb-12 bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-semibold text-blue-600 tracking-wide uppercase">Elevate Precision</span>
            <h1 className="mt-2 text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Strength and reliability, floor after floor.
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-xl">
              Lifton elevators deliver precise, safe vertical transport with engineered reliability and refined aesthetics.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a className="px-5 py-3 rounded-full bg-blue-600 text-white font-semibold" href="#">Explore Solutions</a>
              <a className="px-6 py-3 rounded-full bg-blue-100 text-blue-700 font-semibold" href="#">View Case Studies</a>
            </div>
          </div>
          <div className="flex justify-center">
            <img src={heroImg} alt="Elevator interior" className="rounded-2xl shadow-2xl w-full max-w-md" />
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-2xl font-bold mb-6">Why Choose Lifton Elevators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-lg text-center">
              <h3 className="font-semibold mb-2">Precision Engineering</h3>
              <p className="text-sm text-slate-600">Crafted to exact tolerances for reliable performance.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg text-center">
              <h3 className="font-semibold mb-2">Uncompromising Safety</h3>
              <p className="text-sm text-slate-600">Built-in safety features to protect passengers.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg text-center">
              <h3 className="font-semibold mb-2">Sustainable Innovation</h3>
              <p className="text-sm text-slate-600">Efficient systems with modern controls.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solutions */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-6 text-slate-900 text-center">Our Solutions</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: 'Commercial High-Rise', img: heroImg },
              { title: 'Residential Premium', img: heroImg },
              { title: 'Heavy Industrial', img: heroImg },
              { title: 'Healthcare Elite', img: heroImg },
            ].map((s, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm">
                <img src={s.img} alt={s.title} className="w-full h-28 object-cover" />
                <div className="p-4">
                  <h4 className="font-semibold text-slate-800">{s.title}</h4>
                  <a href="#" className="text-sm text-blue-600">View Technical Specs</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built-in Safety */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">Built-in Safety Beyond Standards</h2>
          <p className="text-slate-600 mb-6">Advanced safety features designed to protect every ride.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: 'Active Monitoring 24/7', d: 'Diagnostics every few seconds' },
              { t: 'Triple Redundant Braking', d: 'Independent safety controllers ensure safe operation' },
              { t: 'Backup Power Systems', d: 'Operate during outages' },
            ].map((it, i) => (
              <div key={i} className="bg-white rounded-lg p-6 shadow-sm text-left">
                <h4 className="font-semibold mb-2">{it.t}</h4>
                <p className="text-sm text-slate-600">{it.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stay Informed */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-2">Stay Informed</h2>
          <p className="text-slate-600 mb-6">Subscribe for updates from Lifton Elevator team.</p>
          <div className="flex justify-center">
            <input className="border rounded-l-full py-2 px-4 w-80" placeholder="Email address" />
            <button className="bg-blue-600 text-white rounded-r-full px-6 py-2">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
>>>>>>> your-branch-dev-aman
