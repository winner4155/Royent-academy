import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './Component/Navbar'
import About from './pages/About'
import Academics from './pages/Academics'
import Admission from './pages/Admission'
import Contact from './pages/Contact'
import Footer from './Component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

    </BrowserRouter>

  )
}

export default App
