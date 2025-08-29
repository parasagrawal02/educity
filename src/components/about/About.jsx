import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'


const About = () => {
  return (
    <div className='about' id='About'>
      <div className='about-left'>
        <img src={about_img} alt="" className='about-img'/>
        <img src={play_icon} alt="" className='play-icon'/>
      </div>
      <div className='about-right'>
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nuturing Tommorows Leader Today</h2>
        <p>Welcome to our university's course website, designed to guide you through an enriching academic journey.
          Explore a diverse range of disciplines offered by our esteemed faculty, tailored to nurture your intellectual curiosity and career aspirations. 
          Whether you're embarking on your undergraduate adventure or seeking advanced studies through our graduate programs</p>
        <p>Discover a vibrant learning environment that fosters innovation and critical thinking. 
          From foundational courses that build strong academic foundations to specialized electives that delve deep into cutting-edge research areas,
          our curriculum prepares you to excel in a rapidly evolving global landscape.</p>
        <p>Navigate seamlessly through our user-friendly interface to find detailed course descriptions, schedules, and prerequisites. Stay connected with campus events,
          student organizations</p>
      </div>
      
    </div>
  )
}

export default About
