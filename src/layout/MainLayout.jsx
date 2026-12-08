import React from 'react'
import Header from './header/Header'
import { Outlet } from 'react-router-dom'
import Footer from './footer/Footer'


const MainLayout = ({ cart, setCart }) => {
  return (
    <>
     <Header cart={cart} />
     <Outlet context={{ cart, setCart }} />
     <Footer/>
    </>
  )
}

export default MainLayout