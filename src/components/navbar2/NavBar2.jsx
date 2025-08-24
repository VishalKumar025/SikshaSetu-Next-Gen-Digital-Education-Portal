import React from 'react'
import { Link } from 'react-router-dom';
import { FaOm } from "react-icons/fa";
import style from "./NavBar2.module.css"; 

const NavBar2 = () => {
  const navList=["Login","SignUp"];
  const pathList=["/login","/signup"];
  return (
    <nav className={style["navContainer"]}>
      <div className={style["Container"]}>
        <FaOm />
        <h1 className={style["heading"]}>SikshaSetu</h1>
      </div>
      <div className={style["liContainer"]}>
        {navList.map((item,i)=>{
          return <li key={i}><Link to={pathList[i]}>{item}</Link></li>
        })}
      </div>
    </nav>
  )
}

export default NavBar2
