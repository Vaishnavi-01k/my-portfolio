import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import LearningJourney from "./components/LearningJourney";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <LearningJourney />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;