import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import BaZiInput from './pages/BaZiInput'
import YiJingInput from './pages/YiJingInput'
import './App.css'

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Spotlight effect logic - Global
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <Router>
      <div className="app-container" style={{ '--mouse-x': `${mousePos.x}px`, '--mouse-y': `${mousePos.y}px` }}>

        {/* Global Decorations */}
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="spotlight"></div>

        <Routes>
          <Route path="/" element={<Home mousePos={mousePos} />} />
          <Route path="/bazi" element={<BaZiInput />} />
          <Route path="/yijing" element={<YiJingInput />} />
        </Routes>

      </div>
    </Router>
  )
}

export default App
