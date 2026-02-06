import React from 'react'
import './Hero.css'
import arrow from '../../assets/arrow.jpg'
const Hero=()=> {
  return (
    <div className='hero container'>
      <div className='hero-text'>
        <h1>WE Ensure better education for a better world</h1>
      <p>ourskjfdkjfbdjfkbdsfbd  jdffdjwjdskjfbsdfjksbfksjbfksdfsdfewfew fd fwbfdsfwefdsfdsfs</p>
        <button  className='btn-explore'> Explore More <img className='arrow-img' src={arrow} /></button>
        </div>
    </div>
  )
}

export default Hero
