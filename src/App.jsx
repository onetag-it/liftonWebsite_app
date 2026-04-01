import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/common/navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home/Home';
import About from './pages/About/About'; 
// 1. Import your new Gallery component
import ProjectGallery from './pages/ProjectGallery/ProjectGallery'; 
import Services from './pages/Services/Services';
import Contact from './pages/Contact/Contact';
import Updates from './pages/Updates/Updates';
import Products from './pages/Products/Products';
import './styles/app.css';

// 2. Helper component to fix scroll position on page change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* This ensures pages start at the top */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        {/* 3. Add the Gallery route to match the Link in About.jsx */}
        <Route path="/portfolio" element={<ProjectGallery />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/updates" element={<Updates />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;