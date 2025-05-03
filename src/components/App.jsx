import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Footer from "./Footer";
import Hero from "./Hero";
import Main from "./Main";
import NavBar from "./Navbar";
import MobileMenu from "./MobileMenu";
import { useState } from "react";

export default function App() {
  const [isToggle, setIsToggle] = useState(false);

  function handleToggle(){
    setIsToggle(!isToggle);
  }

  return (
    <>
      <header className="relative">
        <NavBar handleToggle={handleToggle}/>
       {isToggle ?  <MobileMenu/>: ''}
        <Hero />
      </header>
      <Main/>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </>
  );
}
