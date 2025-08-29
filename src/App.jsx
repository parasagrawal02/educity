import React from 'react'
import Navbar from './components/navbar/navbar'
import Hero from './components/Hero/hero'
import Program from './components/program/program'
import Title from './components/title/title'
import About from './components/about/About'
import Campus from './components/campus/campus'
import Testimonials from './components/Testimonials/testimonials'
import Contact from './components/contact/contact'

const App = () => {
  return ( 
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title subTitle='OUR PROGRAM' title='What we offer'/>
        <Program/>
        <About/>
        <Title subTitle='Gallery' title='Campus Photos'/>
        <Campus/>
        <Title subTitle='Testimonials' title='What Student Says'/>
        <Testimonials/>
        <Title subTitle='Contact Us' title='Get In Touch'/>
        <Contact/>
      </div>
    </div>
  )
}

export default App
