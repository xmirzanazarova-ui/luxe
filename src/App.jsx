import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import Home from './page/home/Home'
import About from './page/about/About'
import Contact from './page/contact/Contact'
import Skills from './page/skills/Skills'
import Projects from './page/project/Projects'
import Servis from './page/servis/Servis'
import MainLayout from './layout/MainLayout'

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <>
      <div>
      <Routes>
        <Route path="/" element={<MainLayout cart={cart} setCart={setCart} />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/servis" element={<Servis />} />
        </Route>
      </Routes>
      </div>
    </>
  )
}