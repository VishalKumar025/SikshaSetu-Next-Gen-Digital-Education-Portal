import React from 'react'
import { Outlet, useLocation } from 'react-router-dom';
import style from './HomePage.module.css'


const HomePage = () => {
  const location=useLocation();
  const isHome=location.pathname==="/home";
  return (
    <>

      {isHome ? (<section className={style["sec-container"]}>
        <div className={style["div-container"]}>
          <div className={style["div-design-cont"]}>
            <div className={style["div-anim-1"]}><div className={style["div-anim"]}><h1><span>W</span><span>E</span><span>L</span><span>C</span><span>O</span><span>M</span><span>E</span><span>!</span><span>🤓</span><span>🤓</span></h1></div></div>
            <div className={style["div-img-1"]}>

            </div>
          </div>
          <div className={style["div-img-cnt"]}>
            <div className={style["div-img"]}>

            </div>
          </div>
        </div>
      </section>
      ):(
      <Outlet/>
      )}
    </>
  )
}

export default HomePage
