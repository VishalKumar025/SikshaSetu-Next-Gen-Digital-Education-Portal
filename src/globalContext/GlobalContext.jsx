import React, { createContext, useState } from 'react'
export const globalVar=createContext();
const GlobalContext = ({children}) => {
    const {Provider}=globalVar;
    const [courses, setCourses]=useState([]);
    const [signUp,setSignUp]=useState({});
    return (
        <Provider value={{courses, setCourses,signUp,setSignUp}}>
            {children}
        </Provider>
    )
}

export default GlobalContext
