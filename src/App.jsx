import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home.jsx'
import Shop from './pages/Shop/Shop.jsx'
import Cart from './pages/Cart.jsx'
import Contact from './pages/contact.jsx'
import Nav from './components/nav/Nav.jsx'
import Footer from './components/nav/Footer/Footer.jsx'

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Shop' element={<Shop />} />
        <Route path='/Cart' element={<Cart />} />
        <Route path='/Contact' element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
