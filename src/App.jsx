import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home/Home';
// 1. Point exactly to the About.jsx file
import About from './pages/About/About'; 
import './styles/app.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* 2. Use the name 'About' to match your import and component definition */}
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;