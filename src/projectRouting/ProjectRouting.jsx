import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import HomePage from "../pages/homePage/HomePage";
import AllCourses from "../pages/allCourses/AllCourses";
import OnlineCourses from "../pages/onlineCourses/OnlineCourses";
import HireFromUs from "../pages/hireFromUs/HireFromUs";
import Login from "../pages/loginPage/Login";
import SignUp from "../pages/signupPage/SignUp";
import ContactUs from "../pages/contactUs/ContactUs";
import OurPlacements from "../pages/ourPlacements/OurPlacements";
import CorporateTraining from "../pages/corporateTraining/CorporateTraining";
import LandingPage from "../pages/landingPage.jsx/LandingPage";
import OfflineCenters from "../pages/offlineCenters/OfflineCenters";

export const routing=createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[{
            path:"/",
            element:<LandingPage/>
        },
        {
            path:"/home",
            element:<HomePage />,
            children:[{
                path:"/home/allCourses",
                element:<AllCourses/>
            },
            {
                path:"/home/offlineCenters",
                element:<OfflineCenters/>
            },
            {
                path:"/home/onlineCourses",
                element:<OnlineCourses/>
            },
            {
                path:"/home/corporateTraining",
                element:<CorporateTraining/>
            },
            {
                path:"/home/hireFromUs",
                element:<HireFromUs/>
            },
            {
                path:"/home/ourPlacements",
                element:<OurPlacements/>
            },
            {
                path:"/home/contactUs",
                element:<ContactUs/>
            }]
        },
        {
            path:"/login",
            element:<Login/>
        },
        {
            path:"/signup",
            element:<SignUp/>
        }
    ]}
    
])