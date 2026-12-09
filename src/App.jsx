import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Cloud from "./components/Cloud.jsx";
import Early from "./components/Early.jsx";
import Stack from "./components/Stack.jsx";
import Contact from "./components/Contact.jsx";
import useReveal from "./useReveal.js";

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#proyectos">Saltar al contenido</a>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Cloud />
        <Early />
        <Stack />
      </main>
      <Contact />
    </>
  );
}
