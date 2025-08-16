import React from 'react'
import {logo} from "../../assets"
import './logo.css'
const Logo = () => {
  return (
    <div className='flex__center logo_container'>
    <div className='logo'>
      <img src={logo} alt="Logo" />
    </div>
    <h2>Can <span className='text__gradient'>Fix</span> it?</h2>
    </div>
  )
}

export default Logo