
import { useState } from "react";
import { Link } from "react-router";
import logo from '../assets/logo/meologo.png';


const MobileNav = () => {
  const[isOpen, setMenuOpen]= useState<boolean>(false);
  const navLinks=[
    {name:"About", path:"/about"},
    {name:"Contact", path:"/contact"},
    {name:"Tech-Stack", path:"/techStack"},
    {name:"Projects", path:"/projects"},
  ];

  
  return (
    <>
      <div className="flex justify-between">
        <button className="p-1 text-white flex gap-1" onClick={()=>setMenuOpen(!isOpen)}>
          
          <img src={logo} alt="Logo" className="w-15 h-10" />
          <h1 className="font-bold text-2xl ">MEOBIT</h1>
        </button>

        <div className="p-1 text-white">
          <button className="border-2 p-1 rounded-3xl">GAME🎮</button>
        </div>
      </div>

      {/* mobile nav option */}

      <div className={`${isOpen ? "flex": "hidden"} `}>
        <div className="bg-blue-950/[50%] grid-cols-1  w-1/2 border-r-2 flex justify-between relative z-20 -mt-3 ml-6">
          <div className="p-1 text-white flex flex-col  ">
            {navLinks.map((link)=>(
              <Link
              key={link.name}
              to={link.path}
              className="hover:text-purple-400"
            >
              {link.name}
            </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileNav;
