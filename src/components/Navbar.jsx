import React from 'react'
import { NavLink } from 'react-router'
import { useUserStore } from '../store/userStore'

function Navbar() {
    const token =useUserStore(state=>state.token)
    const logout =useUserStore(state=>state.logout)
    
  return (
    <nav className='bg-blue-300 flex gap-4 justify-end text-2xl'>
        <NavLink to='/todos'>Todo</NavLink>
        <NavLink to='/'>Login</NavLink>
        {token && <button onClick={logout}>Logout</button>}
    </nav>
  )
}

export default Navbar