<<<<<<< HEAD
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home/Home.jsx';
import About from './pages/About/About.jsx';
import Services from './pages/Services/Services.jsx';
import Contact from './pages/Contact/Contact.jsx';
import OpeningLoader from './components/common/OpeningLoader.jsx';

export default function App() {
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    // Simulate a brief opening loader; you can replace with real auth/data loading.
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {loading && <OpeningLoader />}
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </>
  );
}
=======
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/common/navbar'
import Home from './pages/Home/Home'
import './styles/app.css'
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  )
}

export default App
>>>>>>> your-branch-dev-aman
