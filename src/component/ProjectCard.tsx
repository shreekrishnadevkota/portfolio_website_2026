import React from "react";
import logo from '../assets/logo/meologo.png';

const ProjectCard = () => {
  return (
    <>
      <div className=" border-b-2 border-border-default hover:border-border-hover  px-2  rounded-2xl h-[100%] w-[100%]  ">
        <figure className="h-[50%] w-[100%] border-2 border-border-default rounded-2xl">
            <img src={logo} alt="project preview" className="h-full w-full object-cover" />
        </figure>
        <div className="h-[50%] w-[100%] text-white">
            <h1 className="text-accent font-bold text-card-title" >project name</h1>
            <p className="text-text-secondary text-para">about the project what it about</p>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
