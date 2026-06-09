import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = 'hidden'
    }
  }, [showMobileMenu])
  return (
    <div className='absolute top-0 left-0 w-full z-10'>
      <div className='container flex justify-between mx-auto items-center
       py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
        <img src={assets.logo} alt="" />
        <ul className='hidden md:flex gap-7 text-white'>
          <a href="#Header" className='cursor-pointer hover:text-gray-500'>Home</a>
          <a href="#About" className='cursor-pointer hover:text-gray-500'>About</a>
          <a href="#Project" className='cursor-pointer hover:text-gray-500'>Projects</a>
          <a href="#Testimonials" className='cursor-pointer hover:text-gray-500'>Testimonials</a>
        </ul>
        <button className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign Up</button>
        <img src={assets.menu_icon} alt="" className='md:hidden w-7' onClick={() => setShowMobileMenu(true)} />
      </div>
      {/*Mobile Menu*/}
      <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'w-0 h-0'} transition-all duration-700 right-0 top-0 bottom-0
      overflow-hidden bg-white ease-in-out`}>
        <div className='flex justify-end p-8 cursor-pointer'>
          <img src={assets.cross_icon} alt="" className='w-6 ' onClick={() => setShowMobileMenu(false)} />
        </div>
        <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
          <a href="#Header" className='px-4 py-2 inline-block rounded-full'>Home</a>
          <a href="#About" className='px-4 py-2 inline-block rounded-full'>About</a>
          <a href="#Project" className='px-4 py-2 inline-block rounded-full'>Projects</a>
          <a href="#Testimonial" className='px-4 py-2 inline-block rounded-full'>Testimonials</a>
          <a href="#Header" className='px-4 py-2 inline-block rounded-full'>Contact</a>
        </ul>
      </div>
    </div>
  )
}

export default Navbar