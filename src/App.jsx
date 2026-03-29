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
