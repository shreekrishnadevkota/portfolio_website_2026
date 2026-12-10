
import ProjectCard from "../component/ProjectCard";
import TechStack from "../component/TechStack";
import "../index.css";
import { Link } from "react-router";
import heropic from "../assets/logo/heroImg.jpeg";
import ParticleSphere from "../component/ParticleSphere";
import AboutCard from "../component/AboutCard";
import LearningTimeline from "../component/LearningTimeline";
const Home = () => {
  return (
    <div className="min-h-screen  px-3 md:px-5 z-0 md:px-[100px]">
      <div className="grid-row-1 pb-[90px] pt-[150px] px-[50px] md:flex md:gap-10 h-[90%] md:px-[200px]">


        {/* ascii sphear section  */}

        <div className="h-1/2 grid justify-center ">
          <div className=" mb-[10px]">
            <div className="relative h-[200px] w-[200px] md:w-[300px] md:h-[300px]">
              <div
                className="absolute inset-0 rounded-full
                bg-[radial-gradient(circle,rgba(111,145,168,0.13),transparent_70%)]"
              />

              <ParticleSphere />
            </div>
          </div>
        </div>

        {/* content section  */}

        <div className="text-white text-center md:text-left ">
          <h1 className="text-section text-text-secondary">Hi, I`m</h1>
          <h1 className="text-accent hover:text-accent-hover text-name  pt-1">
            Shree Krishna Devkota
          </h1>
          <p className="pt-1 text-para text-text-secondary">
            Fullstck developer from Nepal
          </p>
          <p className="pt-1 text-para text-text-secondary mb-3 ">
            i build creative web experience and explore new technologys
          </p>
          <Link
            to="/projects"
            className="h-50px max-w-fit bg-btn-hero hover:bg-btn-hero-hover text-btn-text text-text-button font-bold px-3 mt-2 py-1 rounded-2xl mt-3 "
          >
            {" "}
            View Projects
          </Link>
        </div>
      </div>

      <div className="grid-row-2 gap-4 md:gap-4 md:grid md:grid-cols-[1fr_1fr]">
        {/* about section  */}
        <AboutCard/>
        {/* test project card */}
        <div className=" rounded-2xl  mt-3 md:mt-0 bg-bg-card border-2 border-border-default hover:border-border-hover px-2 py-3 hover:shadow-[0_0_20px_rgba(147,51,234,0.35)] ">
          <h1 className="font-bold text-text-primary text-card-title pl-1">
            Projects
          </h1>
          <div className="h-[90%] flex flex-row gap-2 mt-2 pb-3">
            <ProjectCard />
            <ProjectCard />
          </div>
        </div>
      </div>

      {/* tech stack section  */}

      {/* <TechStack /> */}

      <LearningTimeline/>
    </div>
  );
};

export default Home;
