import { FunctionComponent } from "react";
import { Route, Routes } from "react-router-dom";
import React from "react";
import ProtectedRoute from "./protectedroute";
import Details from "./Details";
import AddUser from "./Add";
import Navbar from "./Navbar";

interface LauncherProps {
    
}

const Home =React.lazy(()=>(import('./Home')))
const About =React.lazy(()=>(import('./About')))
const Contact =React.lazy(()=>(import('./Contact')))
const Dashboard =React.lazy(()=>(import('./Dashboard')))
const Login =React.lazy(()=>(import('./Login')))
 
const Launcher: FunctionComponent<LauncherProps> = () => {
    return ( 
         <>
        <Navbar></Navbar>

           <Routes>
                <Route path="/" element={<Home/>}></Route>
                <Route path="/home" element={<Home/>}></Route>
                <Route path="/about" element={<About/>}></Route>
                <Route path="/contact" element={<Contact/>}></Route>
                <Route path="/db" element={
                    <ProtectedRoute>
                        <Dashboard/>
                    </ProtectedRoute>
                    }>
                        {/* <Route path="details/:id" element={<Details/>}></Route> */}
                </Route>
                <Route path="/login" element={<Login/>}></Route>
                <Route path="/edit/:No" element={<Details/>}></Route>
                <Route path="/add" element={<AddUser/>}></Route>
                <Route path="*" element={ <h1>Not Found</h1>}></Route>
           </Routes>
        </>
     );
}
 
export default Launcher;