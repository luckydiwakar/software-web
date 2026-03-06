import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Clients from "./components/Clients";
import Technologies from "./components/Technologies";
import Solutions from "./components/Solutions";
import Contact from "./Components/Contact";
import About from "./components/About";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Solutions />
      <Clients />
      <Technologies />
      <Contact />
    </>
  );
}