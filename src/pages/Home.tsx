import React from "react";
import MobileNav from "../Nav-bar/MobileNav";
import logo from '../assets/logo/meologo.png'

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#080B1D] via-[#17143A] to-[#32145C] p-1">
      <MobileNav />
      <div className="grid-cols-2 pt-5">
        <div className="text-white flex flex-col w-2/3">
          <h1>Hi, I`m</h1>
          <h1 className="bg-gradient-to-r from-[#C4B5FD] via-[#9333EA] to-[#E9D5FF] bg-clip-text text-transparent font-bold text-4xl pt-1">
            Shree Krishna Devkota
          </h1>
          <p className="pt-1">Fullstck developer from Nepal</p>
          <p className="pt-1">
            i build creative web experience <br /> and explore new technologys
          </p>
        </div>
        <div> right side</div>
      </div>

      {/* about section  */}

      <div className="bg-[#080B1D] p-2 rounded-2xl border-gray-100">
        <div className="flex justify-between">
          <h1 className="text-white">About Me</h1>
          <button>➡️</button>
        </div>

        <div className="flex gap-2">
          <div>
            <img src={logo} alt="profile" className=" bg-white rounded-2xl  w-[500px]" />
          </div>
          <div>
            <p className="text-purple-600">Developer.MERN Stack</p>
            <p className="text-white pt-2">
              I`m a passionate developer who loves building and learning new
              things.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
