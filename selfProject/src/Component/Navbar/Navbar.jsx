import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
const Navbar=()=>{
  return (
    <>
    <nav className='container'>
        <img className='logo' src={logo} />
        <ul>
            <li><button className='btn'>Home</button></li>
            <li><button className='btn'>About Us</button></li>
            <li><button className='btn'>Program</button></li>
            <li><button className='btn'>Contact Us</button></li>
            <li></li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar
