import React from 'react';
import style from './login.module.css';
import { Link } from 'react-router-dom';
import { RxCross2 } from "react-icons/rx";

const Login = () => {
  return (
    <section className={style['container']}>
        <h1 style={{fontSize:'35px', position:'absolute'}}><Link to={"/"}><RxCross2 style={{color:'black'}}/></Link></h1>

        <div className={style['container-1']}></div>
        <form className={style['container-2']}>
          <div className={style['forms']}>
              <h2>LogIn</h2>
              <div className={style['inppp']} id={style['inpt']}>
                <input className={style['inpCn']}   type='username' placeholder='username' required/>
              </div>
              <div id={style['inpt']}>
                <input className={style['inpCn']}  type='password' placeholder='password' required/>
              </div>
                <div className={style['rmbr_frgt']}  id={style['pswrd']} >
                  <div>
                      <input type='checkbox'/>Remember me
                  </div>
                  <div>
                      Forget Password
                  </div>
                </div>
              <div className={style['inpCnnn']} id={style['inptt']}>
                <button className={style['inpCnn']}>LogIn</button>
                <div className={style['sgnup']}><p>Dont't have an account? <span><Link to='/signUp'>SignUp</Link></span></p></div>
              </div>
          </div>
        </form>
    </section>

  )
}

export default Login
