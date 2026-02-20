import React from 'react'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

const Navbar = () => {
  return (
    <nav className='flex items-center justify-between py-5 font-medium h-16' >
      {/* <NavLink to='/' className='px-5 flex flex-col items-center gap-1'>
          <p>😀 Smile Cart</p>
        </NavLink> */}
      <NavLink to='/' className='px-5 text-xl font-bold text-gray-800'>
        😀 SmileCart
      </NavLink>


      <div className="relative w-full max-w-md">
        <input
          className="w-full px-4 py-2 pr-10
                    border border-gray-700 rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-gray-950
                    placeholder-gray-700 text-sm"
          type="text"
          placeholder="Search for product"
        />
        <FontAwesomeIcon
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-700 text-sm"
          icon={faMagnifyingGlass}
        />
      </div>



      <ul className='hidden sm:flex gap-5 text-gray-700 '>
        <NavLink to='/' className='px-5 flex flex-col items-center gap-1'>
          <p>Home</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
        </NavLink>
        <NavLink to='/cart' className='px-5 flex flex-col items-center gap-1'>
          <p>Cart</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
        </NavLink>
        <NavLink to='/checkout' className='px-5 flex flex-col items-center gap-1'>
          <p>Checkout</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
        </NavLink>
        <NavLink to='/about' className='px-5 flex flex-col items-center gap-1'>
          <p>About</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>
        </NavLink>
      </ul>

    </nav>
  )
}

export default Navbar