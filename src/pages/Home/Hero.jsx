<<<<<<< HEAD
import React from 'react';

export default function Hero(){
  return (
    <div style={{ textAlign: 'center', padding: '2rem', border: '1px solid #eee', borderRadius: '8px' }}>
      <h1 style={{ fontSize: '2rem', margin: '0 0 1rem' }}>Welcome to Our Website</h1>
      <p>Building with Vite, React, Tailwind, GSAP, Lenis, Framer Motion, and Router.</p>
    </div>
  );
}
=======

import React from 'react';
import PrimaryButton from '../../components/ui/PrimaryButton';
import heroImage from '../../assets/hero.png';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Start Managing Your Finance — With Our Tool
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg">
              Simplify your financial life. Our intuitive app makes managing your money effortless.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <PrimaryButton>Get Started Free</PrimaryButton>
              <PrimaryButton variant="outline">Learn More</PrimaryButton>
            </div>
            <div className="mt-12 flex items-center space-x-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-300 border-2 border-white"></div>
                ))}
              </div>
              <div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  <span className="font-semibold text-slate-900">2.3M+</span> Trusted to use by millions users over 140 countries
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl transform rotate-3"></div>
            <img 
              src={heroImage || 'https://placehold.co/600x800/3b82f6/ffffff?text=Finance+App'} 
              alt="Finance App" 
              className="relative rounded-3xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
>>>>>>> your-branch-dev-aman
