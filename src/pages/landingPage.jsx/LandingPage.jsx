import React from 'react';
import { Link } from 'react-router-dom';
import style from "./LandingPage.module.css";
import Marquee from 'react-fast-marquee';
import NavBar2 from '../../components/navbar2/NavBar2';

const LandingPage = () => {
  return (
    <section>
      <NavBar2/>
      <section className={style["sec-container"]} id={style["ccontainer"]}>
          <div className={style.slide}></div>
          <div className={style.slide}></div>
          <div className={style.slide}></div>
          <div className={style.slide}></div>
          <div className={style.slide}></div>
          <h1>✨ Welcome to SikshaSetu ✨</h1>
          <h1><button className={style["buttons"]}><Link to={'/home'} className={style["buttonss"]}>Get Started</Link></button></h1>
          
          <div  className='marque'>
            <Marquee gradient={true} speed={60}>
            <p>
                  Welcome Anonymous 🎓 Your gateway to learning • Courses • Tutorials • Career Growth 🚀
            </p>
            </Marquee>
          </div>
    </section>
    </section>
  )
}

export default LandingPage
