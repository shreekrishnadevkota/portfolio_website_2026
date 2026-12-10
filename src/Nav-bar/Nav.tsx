
import { useEffect, useState } from "react";
import { Link } from "react-router";


const Nav = () => {
  const[isOpen, setMenuOpen]= useState<boolean>(false);
  const[isVisible, setIsVisible]=useState<boolean>(false);
  const navLinks=[
    {name:"Home", path:"/"},
    {name:"About", path:"/about"},
    {name:"Contact", path:"/contact"},
    {name:"Tech Stack", path:"/techStack"},
    {name:"Projects", path:"/projects"},
  ];

  // useEffect(()=>{
  //   const handleClickAnywhere =()=>{
  //     setIsVisible(false);
  //   };
  //   document.addEventListener("click", handleClickAnywhere);

  //   return()=>{
  //     document.removeEventListener("click", handleClickAnywhere)
  //   }
  // }, []);

   
  
  return (
    <>
      <div className=" md:flex md:px-[50px] md:fixed md:top-0 md:inset-x-0 md:bg-bg-main md:z-50 md:py-2">

      <div className="flex justify-between md:hidden">
        <button className="p-1 text-white flex gap-1" onClick={()=>setMenuOpen(!isOpen)}>
          
          <h1 className="font-bold text-2xl text-text-primary ">MEOBIT</h1>
        </button>

        <div className="p-1 text-white ">
          <button className="border-2 p-1 rounded-3xl">GAME🎮</button>
        </div>
      </div>

      {/* mobile nav option */}

      <div className={`${isOpen ? "flex": "hidden"} z-30 fixed md:hidden lg:hidden `}>
        <div className="bg-blue-950/[50%] grid-cols-1 px-3 py-2 rounded-2xl flex justify-between mt-3 ml-6">
          <div className="p-1 text-white flex flex-col w-fit  ">
            {navLinks.map((link)=>(
              <Link
              key={link.name}
              to={link.path}
              className="text-text-primary hover:text-text-secondary"
            >
              {link.name}
            </Link>
            ))}
          </div>
        </div>
      </div>

      {/* desktop website nav  */}

      <div className="md:flex md:justify-between sm:justify-between min-w-full  hidden">
        <div className="w-[10%]">
           <button className="p-1 text-white flex gap-1" onClick={()=>setMenuOpen(!isOpen)}>
          
          <h1 className="font-bold text-2xl text-text-primary ">MEOBIT</h1>
        </button>
        </div>
        <div className=" flex gap-6 items-center ">
          {navLinks.map((link)=>(
            <Link 
              key={link.name}
              to={link.path} 
              className=" hover:scale-105 hover:shadow-lg active:scale-95"> {link.name}
               </Link>
          ))}
        </div>
        
        <div className="p-1 text-white ">
          <button className="border-2 p-1 rounded-3xl">GAME🎮</button>
        </div>
        
        

      </div>
      </div>
    </>
  );
};

export default Nav;
