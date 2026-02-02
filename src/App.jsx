import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Product from './pages/Product.jsx'
import Nav from './components/Nav.jsx'
import Mens from './components/Mens.jsx'
import Random from './pages/Random.jsx'
import Courses from './pages/Courses.jsx'
import Dsa from './pages/Dsa.jsx'
import Notfound from './pages/Notfound.jsx'

const App = () => {
  return (
    <div >
      <Nav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/product' element={<Product />} />
        <Route path='/product/mens' element={<Mens />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/about/:id' element={<Random />} />
        <Route path='/courses/dsa' element={<Dsa />} />

        <Route path='/*' element={<Notfound />}/>

        
      </Routes>
      {/* <h1 className='text-3xl underline font-bold absolute text-white top-1/2 left-1/2 -translate-1/2 '>Hello Guys </h1> */}
    </div>
  )
}

export default App