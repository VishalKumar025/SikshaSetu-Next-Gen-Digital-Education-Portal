import React from 'react'
import { Outlet } from 'react-router-dom';
import style from './HomePage.module.css'
import NavBar from '../../components/NavBar/NavBar';
import Footer from '../../components/footer/Footer';

const HomePage = () => {
  return (
    <section className={style["sec-container"]}>
      <NavBar/>
      <Outlet/>
      hello bro, i'm mr vihaan
      <Footer/>

    </section>
  )
}

export default HomePage
