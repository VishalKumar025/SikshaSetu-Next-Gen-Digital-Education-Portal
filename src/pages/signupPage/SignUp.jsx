import React, { useContext} from 'react'
import style from './SignUp.module.css';
import { Link } from 'react-router-dom';
import { RxCross2 } from "react-icons/rx";
import {globalVar} from "../../globalContext/GlobalContext";
import axios from 'axios';

const SignUp = () => {
  // const [signUp,setSignUp]=useState({});
  const {signUp,setSignUp}=useContext(globalVar);

  const handleChange=(e)=>{
    const {name,value}=e.target;
    setSignUp({...signUp,[name]:value});
  }
  console.log(signUp);

  const handleSubmit=async (e)=>{
    e.preventDefault();
    const response=await axios.post("https://backend-8b0tk9ilw-deepak-kumars-projects-e6b882e9.vercel.app/api/auth/signup",signUp);
    // const dataa= await response.json()
    console.log(response.data)
  }

  return (
    <section className={style['container']}>
        <h1 style={{fontSize:'35px', position:'absolute'}}><Link to={"/"}><RxCross2 style={{color:'black'}}/></Link></h1>

        <div className={style['container-1']}></div>
        <form className={style['container-2']} onSubmit={handleSubmit}>
          <div className={style['forms']}>
              <h2>SignUp</h2>
              <div className={style['inppp']} id={style['inpt']}>
                <input className={style['inpCn']}   type='username' placeholder='username' name='username' onChange={handleChange} required/>
              </div>
              <div className={style['inppp']} id={style['inpt']}>
                <input className={style['inpCn']}   type='email' placeholder='email' name='email' onChange={handleChange} required/>
              </div>
              <div className={style['inppp']} id={style['inpt']}>
                <input className={style['inpCn']}  type='password' placeholder='password' name='password' onChange={handleChange} required/>
              </div>
                
              <div className={style['inpCnnn']} id={style['inptt']}>
                <button type='submit' className={style['inpCnn']}>SignUp</button>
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