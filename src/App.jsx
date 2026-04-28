import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Components
import Navbar from './components/common/navbar';
import Footer from './components/common/Footer';

// Pages
import HomePage from './pages/Home/Home';
import About from './pages/About/About'; 
// 1. Import your new Gallery component
import ProjectGallery from './pages/ProjectGallery/ProjectGallery'; 
import Services from './pages/Services/Services';
import Contact from './pages/Contact/Contact';
import Updates from './pages/Updates/Updates';
import Products from './pages/Products/Products';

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
      <ScrollToTop /> 
      
      <Navbar />

      {/* REMOVED THE REDUNDANT ROUTES BLOCK FROM HERE */}

      <main className="app-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<ProjectGallery />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Fallback for 404 - Optional */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      
      <Footer />
    </Router>
  );
}

export default App;