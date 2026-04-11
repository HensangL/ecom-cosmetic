import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Aboutus from '../pages/Aboutus'
import Login from '../pages/Login'

function Routees() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default Routees