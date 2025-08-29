import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user1 from '../../assets/user-1.png'
import user2 from '../../assets/user-2.png'
import user3 from '../../assets/user-3.png'
import user4 from '../../assets/user-4.png'

const Testimonials = () => {

  const slider= useRef();
  let tx=0;

  const slidefoward = ()=>{
    if(tx > -50){
      tx -= 25;
      slider.current.style.transform = `translatex(${tx}%)`;
    }
  }
  const slidebackword = ()=>{
    if(tx < 0){
      tx += 25;
      slider.current.style.transform = `translatex(${tx}%)`;
    }

  }
  return (
    <div className='testimonials' id='Testimonials'>
        <img src={next_icon} alt="" className='next-btn' onClick={slidefoward}/>
        <img src={back_icon} alt="" className='back-btn' onClick={slidebackword}/>
        <div className="slider">
          <ul ref={slider}>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user1} alt="" />
                  <div>
                    <h3>Joy Agrawal</h3>
                    <span>GL bajaj, Mathura</span>  
                  </div>
                </div>
                <p>Choosing to persue my degree from GL Bajaj was one of the best decisions i've ever made </p>
              </div>
            </li>          
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user2} alt="" />
                  <div>
                    <h3>Paras Agrawal</h3>
                    <span>GL bajaj, Mathura</span>  
                  </div>
                </div>
                <p>Choosing to persue my degree from GL Bajaj was one of the best decisions i've ever made </p>
              </div>
            </li>          
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user3} alt="" />
                  <div>
                    <h3>pushpendra singh</h3>
                    <span>GL bajaj, Mathura</span>  
                  </div>
                </div>
                <p>Choosing to persue my degree from GL Bajaj was one of the best decisions i've ever made </p>
              </div>
            </li>          
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user4} alt="" />
                  <div>
                    <h3>Mayank Gaur</h3>
                    <span>GL bajaj, Mathura</span>  
                  </div>
                </div>
                <p>Choosing to persue my degree from GL Bajaj was one of the best decisions i've ever made </p>
              </div>
            </li>          
          </ul>
        </div>     
    </div>
  )
}

export default Testimonials
