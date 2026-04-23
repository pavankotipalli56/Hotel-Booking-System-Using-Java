import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

const UserLayout = () => {
  return (
    <div className="user-layout">
      <Navbar isUserLayout={true} />
      <div className="content-area fade-in">
        <Outlet />
      </div>
    </div>
  )
}

export default UserLayout
