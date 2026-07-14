import React from 'react'
import { useUserStore } from '../store/userStore'
import { Navigate, Outlet } from 'react-router'

function ProtectPage() {
    const token =useUserStore(state=>state.token)
    if(!token){
        return <Navigate to='/' replace/>
    }else{
        return <Outlet/>
    }
}

export default ProtectPage