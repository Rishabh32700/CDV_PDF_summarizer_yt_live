import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Layout = ({ children }) => {
    const {logout} = useAuth()
  return (
    <div>
      <nav>
        <ul>
          <Link to={"/dashboard"}>
            <li>CDV PDF Summarizer</li>
          </Link>
          <Link to={"/dashboard"}>
            <li>Dashboard</li>
          </Link>
          <Link to={"/documents"}>
            <li>Documents</li>
          </Link>
          <Link to={"/flashcards"}>
            <li>FlasCards</li>
          </Link>
          <Link to={"/quizzes"}>
            <li>Quizzes</li>
          </Link>
        </ul>
        <button 
         onClick={()=>{
            logout()
         }}
         >Logout</button>
      </nav>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
