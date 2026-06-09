import React from 'react'
import Navbar from './Navbar'

const Header = () => {
  return (
    <div className='bg-cover flex min-h-screen bg-center
     items-center w-full overflow-hidden mb-4' 
     style={{backgroundImage: "url('/header_img.png')"}} id='Header'>
    <Navbar/>
    <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
        <h2 className='text-5xl font-Outfit sm:text-6xl font-semibold md:text-[82px] inline-block max-w-3xl pt-20'>Explore homes that fit your dreams</h2>
        <div className='space-x-6 mt-16'>
            <a href="#Project" className='border border-white px-8 py-3 rounded'>Projects</a>
            <a href="#Contact" className='border border-white transition duration-500 ease-in-out bg-blue-500 hover:bg-transparent px-8 py-3 rounded'>Contact Us</a>
        </div>
    </div>
    </div>
  )
}

export default Header