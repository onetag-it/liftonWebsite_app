import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Components
import Navbar from './components/common/navbar';
import Footer from './components/common/Footer';

// Pages
import HomePage from './pages/Home/Home';
import About from './pages/About/About'; 
import ProjectGallery from './pages/ProjectGallery/ProjectGallery'; 
import Gallery from './pages/Gallery/Gallery';
import Services from './pages/Services/Services';
import Contact from './pages/Contact/Contact';
import Updates from './pages/Updates/Updates';
import Products from './pages/Products/Products';
import Career from './components/Career/career';

// Global Styles
import './styles/app.css';

/**
 * Helper component to force scroll to the top of the page 
 * whenever the URL path changes.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    // Standard window reset for cross-browser compatibility
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // 'instant' ensures the user doesn't see a scroll-up animation on page load
    });
  }, [pathname]);
  
  return null;
};

function App() {
  return (
    <Router>
      {/* 1. Global Utilities */}
      <ScrollToTop /> 
      
      {/* 2. Navigation */}
      <Navbar />
      
      {/* 3. Page Routes */}
      <main className="app-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          
          {/* Matches Link in About.jsx for your Portfolio/Gallery */}
          <Route path="/portfolio" element={<ProjectGallery />} />
          
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Career />} />
          
          {/* Fallback for 404 - Optional */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      
      {/* 4. Footer */}
      <Footer />
    </Router>
  );
}

export default App;