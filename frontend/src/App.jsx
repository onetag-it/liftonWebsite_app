import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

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

// Global Styles
import './styles/app.css';

/**
 * Scroll to top on route change
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />

      <Navbar />

      <main className="app-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<ProjectGallery />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/contact" element={<Contact />} />

          {/* Fallback for 404 */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;