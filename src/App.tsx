
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home.tsx";
import Contact from "./pages/Contact.tsx";
import About from "./pages/About.tsx";
import TechStack from "./pages/TechStack.tsx";
import Projects from "./pages/Projects.tsx";
import "./index.css"
import Nav from "./Nav-bar/Nav.tsx";
import Footer from "./component/Footer.tsx";


const App = () => {
  return (
    <>
    <div className="bg-bg-main ">
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/techStack" element={<TechStack/>}/>
        <Route path="/projects" element={<Projects/>}/>

      </Routes>
      <Footer/>
      </BrowserRouter>
      
      </div>
    </>
  );
};

export default App;
