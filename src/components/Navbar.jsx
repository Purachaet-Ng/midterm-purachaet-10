import React from 'react'
import { NavLink } from 'react-router'

function Navbar() {
  return (
    <nav className='bg-blue-300 flex gap-4 justify-end text-2xl'>
        <NavLink to='/todos'>Todo</NavLink>
        <NavLink to='/'>Login</NavLink>
    </nav>
  )
}

export default Navbar