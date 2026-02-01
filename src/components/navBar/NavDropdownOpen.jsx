import React from 'react'
import { Link } from 'react-router'

const NavDropdownOpen = ({ setNavDropdownOpen }) => {
  return (
    <div
      className="absolute top-full left-0 bg-white rounded-b-xl py-2 w-48 z-50 flex flex-col"
      style={{ fontFamily: 'Poppins' }}
      onMouseEnter={() => setNavDropdownOpen(true)}
      onMouseLeave={() => setNavDropdownOpen(false)}
    >
      <Link to="/categoria/camperas" className='hover:bg-gray-50 hover:text-[#388da8] px-4 py-2 transition-colors duration-200'>
        Camperas
      </Link>
      <Link to="/categoria/buzos" className='hover:bg-gray-50 hover:text-[#388da8] px-4 py-2 transition-colors duration-200'>
        Buzos
      </Link>
      <Link to="/categoria/remeras" className='hover:bg-gray-50 hover:text-[#388da8] px-4 py-2 transition-colors duration-200'>
        Remeras
      </Link>
      <Link to="/categoria/camisas" className='hover:bg-gray-50 hover:text-[#388da8] px-4 py-2 transition-colors duration-200'>
        Camisas
      </Link>
      <Link to="/categoria/pantalones" className='hover:bg-gray-50 hover:text-[#388da8] px-4 py-2 transition-colors duration-200'>
        Pantalones
      </Link>
      <Link to="/categoria/bermudas" className='hover:bg-gray-50 hover:text-[#388da8] px-4 py-2 transition-colors duration-200'>
        Bermudas
      </Link>
      <Link to="/categoria/zapatillas" className='hover:bg-gray-50 hover:text-[#388da8] px-4 py-2 transition-colors duration-200'>
        Zapatillas
      </Link>
      <Link to="/categoria/accesorios" className='hover:bg-gray-50 hover:text-[#388da8] px-4 py-2 transition-colors duration-200'>
        Accesorios
      </Link>
    </div>
  )
}

export default NavDropdownOpen;