import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { pagePaths } from './routes.js';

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
// import Updates from './pages/Updates/Updates';
import Products from './pages/Products/Products';
import Career from './components/Career/career';

// Global Styles
import './styles/App.css';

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
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToTop /> 
      
      <Navbar />

      {/* REMOVED THE REDUNDANT ROUTES BLOCK FROM HERE */}

      <main className="app-content">
        <Routes>
          <Route path={pagePaths.home} element={<HomePage />} />
          <Route path={pagePaths.about} element={<About />} />
          <Route path={pagePaths.portfolio} element={<ProjectGallery />} />
          <Route path={pagePaths.gallery} element={<Gallery />} />
          <Route path={pagePaths.services} element={<Services />} />  
          <Route path={pagePaths.products} element={<Products />} />
          {/* <Route path={pagePaths.updates} element={<Updates />} /> */}
          <Route path={pagePaths.contact} element={<Contact />} />
          <Route path={pagePaths.careers} element={<Career />} />
          
          {/* Fallback for 404 - Optional */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      
      <Footer />
    </Router>
  );
}

export default App;