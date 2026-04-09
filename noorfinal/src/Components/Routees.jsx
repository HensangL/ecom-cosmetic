import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Aboutus from '../pages/Aboutus'

function Routees() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
      </Routes>
    </div>
  )
}

export default Routees