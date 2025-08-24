import React from 'react'
import style from './SignUp.module.css';
import { Link } from 'react-router-dom';
import { RxCross2 } from "react-icons/rx";

const SignUp = () => {
  return (
    <section className={style['container']}>
        <h1 style={{fontSize:'35px', position:'absolute'}}><Link to={"/"}><RxCross2 style={{color:'black'}}/></Link></h1>

        <div className={style['container-1']}></div>
        <form className={style['container-2']}>
          <div className={style['forms']}>
              <h2>SignUp</h2>
              <div className={style['inppp']} id={style['inpt']}>
                <input className={style['inpCn']}   type='username' placeholder='username' required/>
              </div>
              <div className={style['inppp']} id={style['inpt']}>
                <input className={style['inpCn']}   type='email' placeholder='email' required/>
              </div>
              <div className={style['inppp']} id={style['inpt']}>
                <input className={style['inpCn']}  type='password' placeholder='password' required/>
              </div>
                
              <div className={style['inpCnnn']} id={style['inptt']}>
                <button className={style['inpCnn']}>SignUp</button>
                <div className={style['sgnup']}><p>Already have account? <span><Link to='/login'>Login</Link></span></p></div>
              </div>
          </div>
        </form>
    </section>
  )
}

export default SignUp


// difference between useEffect vs useMemo vs useCallback,....

// Syntax are same of all
    // useEffect is return anything,..
    // useMemo is returning value,...
    // useCallback is return function,..