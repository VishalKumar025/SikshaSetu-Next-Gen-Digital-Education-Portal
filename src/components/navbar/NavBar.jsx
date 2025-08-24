import React from 'react'
import { Link } from 'react-router-dom';
import { FaOm } from "react-icons/fa";
import style from "./NavBar.module.css"; 

const NavBar = () => {
  const navList=["All Courses","Offline Centers","Online Courses","Corporate Training","Hire From Us","Placements","Contact Us"];
  const pathList=["/home/allCourses","/home/offlineCenters","/home/onlineCourses","/home/corporateTraining","/home/hireFromUs","/home/ourPlacements","/home/contactUs"];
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

export default NavBar
