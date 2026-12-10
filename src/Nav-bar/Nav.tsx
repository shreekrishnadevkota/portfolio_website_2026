import { useEffect, useState } from "react";
import { Link } from "react-router";
import SocialLink from "../component/SocialLink";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Tech Stack", path: "/techStack" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <>
      <div className=" md:flex md:px-[50px] md:fixed md:top-0 md:inset-x-0 md:bg-bg-main md:z-50 md:py-2">
        <div className=" md:hidden">
          <div className="p-1 text-white ">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="group flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-lg transition hover:bg-bg-card"
            >
              <span
                className={`h-[2px] w-6 rounded-full bg-text-primary transition-all duration-300 ${
                  isOpen ? "translate-y-[8px] rotate-45" : ""
                }`}
              />

              <span
                className={`h-[2px] w-6 rounded-full bg-text-primary transition-all duration-300 ${
                  isOpen ? "scale-x-0 opacity-0" : ""
                }`}
              />

              <span
                className={`h-[2px] w-6 rounded-full bg-text-primary transition-all duration-300 ${
                  isOpen ? "-translate-y-[8px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* mobile nav option */}
        <div
          className={`${isOpen ? "flex" : "hidden"} z-30 fixed md:hidden lg:hidden `}
        >
          <div className="bg-blue-950/[50%] grid-cols-1 px-3 py-2 rounded-2xl flex-col  justify-between mt-3 ml-6">
            <div className="p-1 text-white flex flex-col w-fit  ">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-text-primary hover:text-text-secondary"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <SocialLink />
            </div>
          </div>
        </div>

        {/* desktop website nav  */}

        <div className="md:flex md:justify-between sm:justify-between min-w-full  hidden">
          <div className="w-[10%]">
            <Link
              className="p-1 text-white flex gap-1"
              key="logo"
              to="/"
              
            >
              <h1 className="font-bold text-2xl text-text-primary ">MEOBIT</h1>
            </Link>
          </div>
          <div className=" flex gap-6 items-center ">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className=" hover:scale-105 hover:shadow-lg active:scale-95"
              >
                {" "}
                {link.name}
              </Link>
            ))}
          </div>

          <div className="p-1 text-white ">
            <SocialLink />
          </div>
        </div>
      </div>
    </>
  );
};

export default Nav;
