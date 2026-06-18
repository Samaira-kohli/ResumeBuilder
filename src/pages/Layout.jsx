import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useSelector } from 'react-redux'
import Login from './Login'

const Layout = () => {

  const { user, loading } = useSelector(state => state.auth)

  if(loading){
    return <p>wpooohhhhhhhhhhhhhhhhhhh</p>
  }
  
  return (
    <div>
      {user ?
        <div>
          <Navbar />
          <Outlet />
        </div>
        : <Login />}
    </div>
  )
}

export default Layout