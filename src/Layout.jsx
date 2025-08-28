import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import NavBar from './components/navbar/NavBar';
import Footer from './components/footer/Footer';
const Layout = () => {
  const location=useLocation();
  const showNav=location.pathname!="/" && location.pathname!="/login" && location.pathname!="/signup";
  return (
    <div>
      {showNav && <NavBar/>}
      <Outlet/>
      {showNav && <Footer/>}
    </div>
  )
}

export default Layout
