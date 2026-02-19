import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import Features from '@pages/Features';
import Pricing from '@pages/Pricing';
import About from '@pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;