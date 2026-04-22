import About from "./components/About";
import SFR from "./components/SFR";
import Missions from "./components/Missions";
import Veille from "./components/Veille";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";

export default function App() {
  return (
    <div>
      <div className="p-5 md:px-[15%]">
        <Navbar />
        <Home />
      </div>

      <About />
      <SFR />
      <Missions />
      <Veille />

      <div className="p-5 md:px-[15%]">
        <Projects />
        <Contact />
      </div>

      <Footer />
    </div>
  )
}