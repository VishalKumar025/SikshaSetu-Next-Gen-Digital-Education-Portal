import axios from 'axios'
import React, { useContext, useEffect} from 'react';
import style from './allCourses.module.css'; 
import LoadingPage from '../loadingPage/LoadingPage';
import {globalVar} from '../../globalContext/GlobalContext';
const AllCourses = () => {
  // const [courses,setCourses]=useState([]);
  const {courses,setCourses}=useContext(globalVar);
  useEffect(()=>{
    const fetchData=async()=>{
      try{
        const response=await axios.get("https://backend-8b0tk9i1w-deepak-kumars-projects-e6b882e9.vercel.app/api/courses");
        console.log(response.data);
        setCourses(response.data);
      }catch(error){
        console.log("error in fetching data: ",error);
      }
    }
    fetchData();
  },[])
  return (
    <>
          {courses.length>0?(
            <section className={style['sec-container']}>
              {courses.map((product,i)=>(
                      <div className={style['allCoursesContainer']} key={i}>
                        <div className={style['div-img']}>
                          <img src={'/assest/1756115958880.jpg'} alt={product.courseName} width='200px' height='200px' />
                        </div>
                        <h3 className={style['spn_heading']}>{product.courseName}</h3>
                        <p><span className={style['spn_heading']} >Instructor_Name : </span>{product.instructorName}</p>
                        <p><span className={style['spn_heading']}>Course_Fees : </span>{product.courseFees}</p>
                        <p><span className={style['spn_heading']}>Duration : </span>{product.duration}</p>
                        {/* <p>{product.courseDesc}</p> */}
                        <div className={style['btns']}>
                          <button className={style['btn-1']}>View Syllabus</button>
                          <button className={style['btn-1']}>Enroll</button>
                        </div>
                      </div>
              ))}
            </section>
          ):(<LoadingPage/>)}
    </>
  )
}

export default AllCourses
